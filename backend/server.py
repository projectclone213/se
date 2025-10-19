from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from bson import ObjectId

from models import (
    UserCreate, UserLogin, User,
    DestinationCreate, Destination,
    TourCreate, Tour,
    BookingCreate, Booking,
    TestimonialCreate, Testimonial,
    ContactCreate, Contact,
    NewsletterCreate, Newsletter,
    BlogCreate, Blog
)
from auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user, get_optional_user
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== AUTH ROUTES ====================

@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_dict = user_data.dict()
    user_dict["password"] = get_password_hash(user_data.password)
    user_dict["role"] = "user"
    
    result = await db.users.insert_one(user_dict)
    user_dict["_id"] = str(result.inserted_id)
    
    # Create token
    access_token = create_access_token(data={"sub": str(result.inserted_id)})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user_dict["_id"],
            "name": user_dict["name"],
            "email": user_dict["email"],
            "role": user_dict["role"]
        }
    }

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    access_token = create_access_token(data={"sub": str(user["_id"])})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user.get("role", "user")
        }
    }

@api_router.get("/auth/me")
async def get_me(user_id: str = Depends(get_current_user)):
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "phone": user.get("phone"),
        "role": user.get("role", "user")
    }

# ==================== DESTINATION ROUTES ====================

@api_router.get("/destinations")
async def get_destinations(limit: Optional[int] = None, skip: int = 0):
    query = db.destinations.find().skip(skip)
    if limit:
        query = query.limit(limit)
    
    destinations = await query.to_list(1000)
    return [{"id": str(d["_id"]), **{k: v for k, v in d.items() if k != "_id"}} for d in destinations]

@api_router.get("/destinations/{destination_id}")
async def get_destination(destination_id: str):
    destination = await db.destinations.find_one({"_id": ObjectId(destination_id)})
    if not destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    return {"id": str(destination["_id"]), **{k: v for k, v in destination.items() if k != "_id"}}

@api_router.post("/destinations")
async def create_destination(destination: DestinationCreate, user_id: str = Depends(get_current_user)):
    result = await db.destinations.insert_one(destination.dict())
    return {"id": str(result.inserted_id), **destination.dict()}

# ==================== TOUR ROUTES ====================

@api_router.get("/tours")
async def get_tours(limit: Optional[int] = None, skip: int = 0, difficulty: Optional[str] = None):
    query_filter = {}
    if difficulty:
        query_filter["difficulty"] = difficulty
    
    query = db.tours.find(query_filter).skip(skip)
    if limit:
        query = query.limit(limit)
    
    tours = await query.to_list(1000)
    return [{"id": str(t["_id"]), **{k: v for k, v in t.items() if k != "_id"}} for t in tours]

@api_router.get("/tours/{tour_id}")
async def get_tour(tour_id: str):
    tour = await db.tours.find_one({"_id": ObjectId(tour_id)})
    if not tour:
        raise HTTPException(status_code=404, detail="Tour not found")
    
    return {"id": str(tour["_id"]), **{k: v for k, v in tour.items() if k != "_id"}}

@api_router.post("/tours")
async def create_tour(tour: TourCreate, user_id: str = Depends(get_current_user)):
    result = await db.tours.insert_one(tour.dict())
    return {"id": str(result.inserted_id), **tour.dict()}

# ==================== BOOKING ROUTES ====================

@api_router.post("/bookings")
async def create_booking(booking: BookingCreate, user_id: Optional[str] = Depends(get_optional_user)):
    # Get tour details
    tour = await db.tours.find_one({"_id": ObjectId(booking.tourId)})
    if not tour:
        raise HTTPException(status_code=404, detail="Tour not found")
    
    booking_dict = booking.dict()
    booking_dict["tourName"] = tour["name"]
    if user_id:
        booking_dict["userId"] = user_id
    booking_dict["status"] = "pending"
    
    result = await db.bookings.insert_one(booking_dict)
    return {"id": str(result.inserted_id), **booking_dict}

@api_router.get("/bookings/user")
async def get_user_bookings(user_id: str = Depends(get_current_user)):
    bookings = await db.bookings.find({"userId": user_id}).to_list(1000)
    return [{"id": str(b["_id"]), **{k: v for k, v in b.items() if k != "_id"}} for b in bookings]

@api_router.get("/bookings")
async def get_all_bookings(user_id: str = Depends(get_current_user)):
    # Admin only - simplified for MVP
    bookings = await db.bookings.find().to_list(1000)
    return [{"id": str(b["_id"]), **{k: v for k, v in b.items() if k != "_id"}} for b in bookings]

# ==================== TESTIMONIAL ROUTES ====================

@api_router.get("/testimonials")
async def get_testimonials(limit: Optional[int] = None):
    query = db.testimonials.find({"approved": True})
    if limit:
        query = query.limit(limit)
    
    testimonials = await query.to_list(1000)
    return [{"id": str(t["_id"]), **{k: v for k, v in t.items() if k != "_id"}} for t in testimonials]

@api_router.post("/testimonials")
async def create_testimonial(testimonial: TestimonialCreate, user_id: str = Depends(get_current_user)):
    testimonial_dict = testimonial.dict()
    testimonial_dict["userId"] = user_id
    testimonial_dict["approved"] = False
    
    result = await db.testimonials.insert_one(testimonial_dict)
    return {"id": str(result.inserted_id), **testimonial_dict}

# ==================== CONTACT ROUTES ====================

@api_router.post("/contact")
async def submit_contact(contact: ContactCreate):
    result = await db.contacts.insert_one(contact.dict())
    return {"id": str(result.inserted_id), **contact.dict(), "status": "new"}

@api_router.get("/contact")
async def get_contacts(user_id: str = Depends(get_current_user)):
    # Admin only - simplified for MVP
    contacts = await db.contacts.find().to_list(1000)
    return [{"id": str(c["_id"]), **{k: v for k, v in c.items() if k != "_id"}} for c in contacts]

# ==================== NEWSLETTER ROUTES ====================

@api_router.post("/newsletter/subscribe")
async def subscribe_newsletter(newsletter: NewsletterCreate):
    # Check if already subscribed
    existing = await db.newsletter.find_one({"email": newsletter.email})
    if existing:
        return {"message": "Already subscribed", "email": newsletter.email}
    
    result = await db.newsletter.insert_one(newsletter.dict())
    return {"id": str(result.inserted_id), **newsletter.dict()}

# ==================== BLOG ROUTES ====================

@api_router.get("/blog")
async def get_blogs(limit: Optional[int] = None, skip: int = 0):
    query = db.blogs.find().skip(skip)
    if limit:
        query = query.limit(limit)
    
    blogs = await query.to_list(1000)
    return [{"id": str(b["_id"]), **{k: v for k, v in b.items() if k != "_id"}} for b in blogs]

@api_router.get("/blog/{blog_id}")
async def get_blog(blog_id: str):
    blog = await db.blogs.find_one({"_id": ObjectId(blog_id)})
    if not blog:
        raise HTTPException(status_code=404, detail="Blog not found")
    
    return {"id": str(blog["_id"]), **{k: v for k, v in blog.items() if k != "_id"}}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()