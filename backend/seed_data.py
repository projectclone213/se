import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def seed_database():
    # Connect to MongoDB
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]
    
    print("Seeding database...")
    
    # Clear existing data
    await db.destinations.delete_many({})
    await db.tours.delete_many({})
    await db.testimonials.delete_many({})
    await db.blogs.delete_many({})
    
    # Seed Destinations
    destinations = [
        {
            "name": "Maldives",
            "country": "Maldives",
            "tagline": "Heaven on Earth",
            "image": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200",
            "price": 2999,
            "rating": 4.9,
            "reviews": 523,
            "description": "Experience paradise in the crystal-clear waters and white sandy beaches of the Maldives."
        },
        {
            "name": "Thailand",
            "country": "Thailand",
            "tagline": "Land of Smiles",
            "image": "https://images.unsplash.com/photo-1528543606781-2f6e6857f318?q=80&w=1200",
            "price": 1499,
            "rating": 4.8,
            "reviews": 892,
            "description": "Discover ancient temples, bustling markets, and pristine beaches in beautiful Thailand."
        },
        {
            "name": "Indonesia",
            "country": "Indonesia",
            "tagline": "Exotic Beauty",
            "image": "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1200",
            "price": 1799,
            "rating": 4.7,
            "reviews": 645,
            "description": "Explore volcanic landscapes, lush jungles, and vibrant culture in Indonesia."
        },
        {
            "name": "Malaysia",
            "country": "Malaysia",
            "tagline": "Truly Asia",
            "image": "https://images.unsplash.com/photo-1542359649-31e03cd4d909?q=80&w=1200",
            "price": 1299,
            "rating": 4.6,
            "reviews": 423,
            "description": "Experience the perfect blend of modern cities and natural wonders in Malaysia."
        },
        {
            "name": "Nepal",
            "country": "Nepal",
            "tagline": "Roof of the World",
            "image": "https://images.pexels.com/photos/1955134/pexels-photo-1955134.jpeg?auto=compress&cs=tinysrgb&w=1200",
            "price": 1199,
            "rating": 4.8,
            "reviews": 756,
            "description": "Trek through the Himalayas and discover ancient temples in mystical Nepal."
        },
        {
            "name": "Turkey",
            "country": "Turkey",
            "tagline": "Where East Meets West",
            "image": "https://images.unsplash.com/photo-1710915322745-cd5912851417?q=80&w=1200",
            "price": 1699,
            "rating": 4.7,
            "reviews": 534,
            "description": "Experience the magic of hot air balloons and ancient history in Turkey."
        }
    ]
    
    await db.destinations.insert_many(destinations)
    print(f"✓ Seeded {len(destinations)} destinations")
    
    # Seed Tours
    tours = [
        {
            "name": "Himalayan Adventure Trek",
            "destination": "Nepal",
            "duration": 12,
            "price": 2499,
            "image": "https://images.unsplash.com/photo-1707343848552-893e05dba6ac?q=80&w=1200",
            "rating": 4.9,
            "reviews": 234,
            "maxGroupSize": 15,
            "difficulty": "Challenging",
            "highlights": [
                "Everest Base Camp Trek",
                "Sherpa Village Visit",
                "Mountain Wildlife Spotting",
                "Buddhist Monastery Tour"
            ],
            "included": ["Accommodation", "Meals", "Guide", "Permits", "Transport"],
            "description": "Embark on an unforgettable journey through the Himalayas. This 12-day trek takes you to the base of the world's highest peaks.",
            "available": True
        },
        {
            "name": "Tropical Island Paradise",
            "destination": "Maldives",
            "duration": 7,
            "price": 3499,
            "image": "https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=1200",
            "rating": 5.0,
            "reviews": 445,
            "maxGroupSize": 10,
            "difficulty": "Easy",
            "highlights": [
                "Private Island Resort",
                "Scuba Diving & Snorkeling",
                "Sunset Cruise",
                "Water Sports Activities"
            ],
            "included": ["5-Star Resort", "All Meals", "Water Sports", "Spa Treatment", "Airport Transfer"],
            "description": "Relax and unwind in the stunning Maldives. Enjoy crystal-clear waters, white sandy beaches, and world-class diving.",
            "available": True
        },
        {
            "name": "Southeast Asia Cultural Tour",
            "destination": "Thailand",
            "duration": 10,
            "price": 1899,
            "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200",
            "rating": 4.8,
            "reviews": 567,
            "maxGroupSize": 20,
            "difficulty": "Moderate",
            "highlights": [
                "Bangkok Grand Palace",
                "Chiang Mai Temples",
                "Floating Markets",
                "Thai Cooking Class"
            ],
            "included": ["Hotels", "Breakfast", "Tour Guide", "Entrance Fees", "Domestic Flights"],
            "description": "Discover the rich culture and stunning beauty of Thailand. Visit ancient temples, bustling markets, and pristine beaches.",
            "available": True
        },
        {
            "name": "Bali Island Explorer",
            "destination": "Indonesia",
            "duration": 8,
            "price": 1699,
            "image": "https://images.unsplash.com/photo-1594661745200-810105bcf054?q=80&w=1200",
            "rating": 4.7,
            "reviews": 389,
            "maxGroupSize": 12,
            "difficulty": "Easy",
            "highlights": [
                "Ubud Rice Terraces",
                "Temple Tours",
                "Beach Relaxation",
                "Balinese Spa Experience"
            ],
            "included": ["Accommodation", "Daily Breakfast", "Private Driver", "Temple Entrance", "Airport Pickup"],
            "description": "Experience the magic of Bali with its lush landscapes, ancient temples, and warm hospitality.",
            "available": True
        },
        {
            "name": "Cappadocia Hot Air Balloon",
            "destination": "Turkey",
            "duration": 5,
            "price": 1299,
            "image": "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg?auto=compress&cs=tinysrgb&w=1200",
            "rating": 4.9,
            "reviews": 678,
            "maxGroupSize": 8,
            "difficulty": "Easy",
            "highlights": [
                "Hot Air Balloon Ride",
                "Underground Cities",
                "Fairy Chimneys",
                "Cave Hotel Stay"
            ],
            "included": ["Cave Hotel", "All Meals", "Balloon Ride", "Tours", "Airport Transfer"],
            "description": "Float above the magical landscape of Cappadocia and explore its unique rock formations and underground cities.",
            "available": True
        },
        {
            "name": "Malaysian Highlands & Islands",
            "destination": "Malaysia",
            "duration": 9,
            "price": 1599,
            "image": "https://images.pexels.com/photos/1374064/pexels-photo-1374064.jpeg?auto=compress&cs=tinysrgb&w=1200",
            "rating": 4.6,
            "reviews": 312,
            "maxGroupSize": 15,
            "difficulty": "Moderate",
            "highlights": [
                "Petronas Towers Visit",
                "Cameron Highlands",
                "Langkawi Beaches",
                "Street Food Tour"
            ],
            "included": ["Hotels", "Breakfast & Dinner", "Local Guide", "Ferry Tickets", "City Tours"],
            "description": "From bustling Kuala Lumpur to serene islands, experience the diversity of Malaysia.",
            "available": True
        }
    ]
    
    await db.tours.insert_many(tours)
    print(f"✓ Seeded {len(tours)} tours")
    
    # Seed Testimonials
    testimonials = [
        {
            "name": "Sarah Johnson",
            "role": "Travel Enthusiast",
            "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
            "rating": 5,
            "comment": "Amazing experience! The tour was well organized and our guide was incredibly knowledgeable. Would definitely book again.",
            "tour": "Himalayan Adventure Trek",
            "tourId": "mock",
            "approved": True
        },
        {
            "name": "Michael Chen",
            "role": "Adventure Seeker",
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
            "rating": 5,
            "comment": "A good traveler has no fixed plans and is not intent on arriving. This tour perfectly captured that spirit!",
            "tour": "Southeast Asia Cultural Tour",
            "tourId": "mock",
            "approved": True
        },
        {
            "name": "Emily Rodriguez",
            "role": "Photography Blogger",
            "image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
            "rating": 5,
            "comment": "Absolutely stunning locations and perfectly timed for the best photo opportunities. The memories will last forever!",
            "tour": "Tropical Island Paradise",
            "tourId": "mock",
            "approved": True
        }
    ]
    
    await db.testimonials.insert_many(testimonials)
    print(f"✓ Seeded {len(testimonials)} testimonials")
    
    # Seed Blog Posts
    blogs = [
        {
            "title": "Top 10 Hidden Gems in Southeast Asia",
            "excerpt": "Discover the lesser-known destinations that will take your breath away.",
            "image": "https://images.pexels.com/photos/2245436/pexels-photo-2245436.png?auto=compress&cs=tinysrgb&w=800",
            "author": "John Doe",
            "category": "Travel Tips",
            "readTime": 8,
            "content": "Southeast Asia is full of incredible hidden destinations..."
        },
        {
            "title": "Ultimate Guide to Trekking in Nepal",
            "excerpt": "Everything you need to know before embarking on your Himalayan adventure.",
            "image": "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800",
            "author": "Jane Smith",
            "category": "Adventure",
            "readTime": 12,
            "content": "Trekking in Nepal is a bucket list experience..."
        },
        {
            "title": "Best Beach Destinations for 2024",
            "excerpt": "From Maldives to Bali, explore the world's most beautiful beaches.",
            "image": "https://images.pexels.com/photos/34343117/pexels-photo-34343117.jpeg?auto=compress&cs=tinysrgb&w=800",
            "author": "Mike Wilson",
            "category": "Beach",
            "readTime": 6,
            "content": "Looking for the perfect beach getaway? Here are our top picks..."
        }
    ]
    
    await db.blogs.insert_many(blogs)
    print(f"✓ Seeded {len(blogs)} blog posts")
    
    print("\n✅ Database seeding completed successfully!")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
