import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import rooms from "../data/rooms";
import AppNavbar from "../components/AppNavbar";

export default function RoomDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms.find((r) => r.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  if (!room) {
    return (
      <div className="min-h-screen bg-gray-50 page-enter">
        <AppNavbar />
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Room Not Found</h1>
          <p className="text-gray-600 mb-6">The room you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/search")}
            className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-6 py-2 rounded-lg font-medium transition-all duration-300"
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  // Generate multiple images for gallery
  const images = [
    room.image,
    `https://picsum.photos/800/600?${room.id * 10 + 1}`,
    `https://picsum.photos/800/600?${room.id * 10 + 2}`,
    `https://picsum.photos/800/600?${room.id * 10 + 3}`,
  ];

  const similarRooms = rooms.filter((r) => r.id !== room.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <AppNavbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6 animate-fade-in-up">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.title}</h1>
          <p className="text-gray-600 flex items-center gap-1">
            📍 {room.location}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Images & Info */}
          <div className="lg:col-span-2 animate-slide-in-left">
            {/* Main Image */}
            <div className="mb-6 card-hover">
              <img
                src={images[selectedImage]}
                alt="Room"
                className="w-full h-96 object-cover rounded-lg shadow-lg transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-4 gap-3 mb-8">
              {images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`View ${idx + 1}`}
                  onClick={() => setSelectedImage(idx)}
                  className={`h-24 w-full object-cover rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedImage === idx
                      ? "ring-2 ring-[#6C63FF] shadow-lg"
                      : "opacity-70 hover:opacity-100"
                  }`}
                />
              ))}
            </div>

            {/* Room Details */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">🛏️</span>
                  <div>
                    <p className="text-xs text-gray-600">Beds</p>
                    <p className="font-bold text-gray-900">2 Beds</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">🚿</span>
                  <div>
                    <p className="text-xs text-gray-600">Bathrooms</p>
                    <p className="font-bold text-gray-900">2 Bath</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">📐</span>
                  <div>
                    <p className="text-xs text-gray-600">Size</p>
                    <p className="font-bold text-gray-900">450 sqft</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">👥</span>
                  <div>
                    <p className="text-xs text-gray-600">Type</p>
                    <p className="font-bold text-gray-900">{room.type}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Place</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Beautiful and spacious room perfect for students. Located near {room.college}, this accommodation offers comfortable living with modern amenities. Ideal for {room.gender === "Girls" ? "female" : room.gender === "Boys" ? "male" : "all"} students studying in the area.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The room is well-furnished with essential furniture and has good natural lighting. Access to common areas and a secure neighborhood ensures safety and comfort.
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What This Place Offers</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "📶 WiFi",
                  "🧺 Laundry",
                  "🍽️ Meals",
                  "❄️ AC",
                  "🛏️ Furnished",
                  "🔒 Security",
                  "📺 TV",
                  "🧊 Fridge",
                  "💧 Hot Water"
                ].map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg feature-box">
                    <span className="text-lg">{amenity.split(" ")[0]}</span>
                    <span className="text-gray-700 font-medium text-sm">{amenity.split(" ").slice(1).join(" ")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">House Rules & Instructions</h2>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Check-in: 2:00 PM | Check-out: 11:00 AM</li>
                <li>✓ No loud music after 10:00 PM</li>
                <li>✓ Guests allowed on weekends with prior notice</li>
                <li>✓ Keep common areas clean</li>
                <li>✓ Smoking is prohibited inside the room</li>
              </ul>
            </div>

            {/* Location Map */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Where we are</h2>
              <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600">
                <span>📍 {room.location}</span>
              </div>
            </div>

            {/* Similar Homes */}
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Homes in this area</h2>
              <div className="grid grid-cols-4 gap-4">
                {similarRooms.map((r) => (
                  <div
                    key={r.id}
                    className="stagger-item card-hover bg-white rounded-lg overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition-all duration-300"
                    onClick={() => window.location.href = `/room/${r.id}`}
                  >
                    <img
                      src={r.image}
                      alt={r.title}
                      className="w-full h-32 object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="p-3">
                      <p className="font-bold text-sm text-gray-900 line-clamp-2">{r.title}</p>
                      <p className="text-sm text-gray-600">📍 {r.location}</p>
                      <p className="font-bold text-green-600 mt-2">₹{r.price}</p>
                      <p className="text-xs text-yellow-500">★ 4.8</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Booking Card */}
          <div className="animate-slide-in-right">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20 card-hover">
              {/* Price Section */}
              <div className="mb-6 pb-6 border-b">
                <p className="text-3xl font-bold text-gray-900">₹{room.price.toLocaleString()}</p>
                <p className="text-gray-600 text-sm">/month</p>
              </div>

              {/* Quick Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">College</span>
                  <span className="font-medium text-gray-900">{room.college}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-medium text-gray-900">{room.distance} km away</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Type</span>
                  <span className="font-medium text-gray-900">{room.type}</span>
                </div>
              </div>

              {/* Owner Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700">
                    RK
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Rajesh Kumar</p>
                    <p className="text-xs text-yellow-500">★★★★★ 4.8 (124 reviews)</p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <button
                onClick={() => setShowContactForm(!showContactForm)}
                className="w-full btn-primary bg-[#6C63FF] hover:bg-[#5a52d5] text-white py-3 rounded-lg font-bold transition-all duration-300 mb-3 hover:shadow-lg active:scale-95"
              >
                Express Interest
              </button>

              <button className="w-full border-2 border-[#6C63FF] text-[#6C63FF] py-3 rounded-lg font-bold hover:bg-[#6C63FF] hover:text-white transition-all duration-300">
                Schedule a Tour
              </button>

              {/* Additional Actions */}
              <div className="mt-4 space-y-2 text-center">
                <button className="w-full text-[#6C63FF] py-2 text-sm hover:underline transition-colors duration-300">
                  👁️ Mark as viewed
                </button>
                <button className="w-full text-[#6C63FF] py-2 text-sm hover:underline transition-colors duration-300">
                  ❓ Report listing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
