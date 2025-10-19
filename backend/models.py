from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

# User Models
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    email: EmailStr
    phone: Optional[str] = None
    role: str = "user"
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Destination Models
class DestinationCreate(BaseModel):
    name: str
    country: str
    tagline: str
    image: str
    price: float
    rating: float = 0.0
    reviews: int = 0
    description: str

class Destination(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    country: str
    tagline: str
    image: str
    price: float
    rating: float
    reviews: int
    description: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Tour Models
class TourCreate(BaseModel):
    name: str
    destination: str
    duration: int
    price: float
    image: str
    rating: float = 0.0
    reviews: int = 0
    maxGroupSize: int
    difficulty: str
    highlights: List[str]
    included: List[str]
    description: str
    available: bool = True

class Tour(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    destination: str
    duration: int
    price: float
    image: str
    rating: float
    reviews: int
    maxGroupSize: int
    difficulty: str
    highlights: List[str]
    included: List[str]
    description: str
    available: bool
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Booking Models
class BookingCreate(BaseModel):
    tourId: str
    name: str
    email: EmailStr
    phone: str
    travelers: int
    date: str
    message: Optional[str] = None
    totalPrice: float

class Booking(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    userId: Optional[str] = None
    tourId: str
    tourName: Optional[str] = None
    name: str
    email: EmailStr
    phone: str
    travelers: int
    date: str
    message: Optional[str] = None
    totalPrice: float
    status: str = "pending"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Testimonial Models
class TestimonialCreate(BaseModel):
    tourId: str
    name: str
    role: str
    image: str
    rating: int
    comment: str
    tour: str

class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    userId: Optional[str] = None
    tourId: str
    name: str
    role: str
    image: str
    rating: int
    comment: str
    tour: str
    date: datetime = Field(default_factory=datetime.utcnow)
    approved: bool = False

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Contact Models
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str
    status: str = "new"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Newsletter Models
class NewsletterCreate(BaseModel):
    email: EmailStr

class Newsletter(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    email: EmailStr
    subscribedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}

# Blog Models
class BlogCreate(BaseModel):
    title: str
    excerpt: str
    image: str
    author: str
    category: str
    readTime: int
    content: str

class Blog(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    title: str
    excerpt: str
    image: str
    author: str
    date: datetime = Field(default_factory=datetime.utcnow)
    category: str
    readTime: int
    content: str

    class Config:
        populate_by_name = True
        json_encoders = {ObjectId: str}