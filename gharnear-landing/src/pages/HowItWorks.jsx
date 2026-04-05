import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/useAuthHook";

export default function HowItWorks() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStartSearching = () => {
    if (user) {
      navigate("/search");
    } else {
      navigate("/login");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">How GharNear Works</h1>
          <p className="text-xl text-blue-100">Find your perfect room in 3 simple steps</p>
        </div>
      </div>

      {/* For Students Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-4 text-center">For Students</h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Finding a room has never been easier. Follow these simple steps to find your perfect home away from home.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Step 1 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-[#6C63FF] text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold mb-6">
              1
            </div>
            <h3 className="text-2xl font-bold mb-3">Search & Browse</h3>
            <p className="text-gray-600 mb-4">
              Enter your location, budget, and preferences to find rooms that match your needs. Filter by amenities like WiFi, AC, and kitchen access.
            </p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>✓ Search by city or university</li>
              <li>✓ Filter by price range</li>
              <li>✓ View room details & photos</li>
            </ul>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-[#6C63FF] text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold mb-6">
              2
            </div>
            <h3 className="text-2xl font-bold mb-3">Save & Compare</h3>
            <p className="text-gray-600 mb-4">
              Save your favorite rooms to compare later. Add notes and keep track of rooms you're interested in.
            </p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>✓ Save rooms to favorites</li>
              <li>✓ Compare features & prices</li>
              <li>✓ Get notifications on new rooms</li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="bg-[#6C63FF] text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold mb-6">
              3
            </div>
            <h3 className="text-2xl font-bold mb-3">Connect & Move In</h3>
            <p className="text-gray-600 mb-4">
              Contact verified owners directly through our platform. Schedule visits and complete your move-in process easily.
            </p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li>✓ Direct owner contact</li>
              <li>✓ Schedule property visits</li>
              <li>✓ Safe transaction process</li>
            </ul>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={handleStartSearching}
            className="bg-[#6C63FF] hover:bg-[#5a52d5] text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
          >
            Start Searching Now
          </button>
        </div>
      </div>

      {/* Why Choose GharNear */}
      <div className="bg-white py-20 border-t">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">Why Choose GharNear?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-xl font-bold mb-2">Verified Owners</h3>
              <p className="text-gray-600">100% verified owner identities for your safety and peace of mind.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">No Brokerage</h3>
              <p className="text-gray-600">Save money by dealing directly with room owners. Zero hidden charges.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">Real Information</h3>
              <p className="text-gray-600">Authentic reviews and photos from actual students living in rooms.</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Safe Transactions</h3>
              <p className="text-gray-600">Secure process with verified payments and documentation support.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Is it safe to use GharNear?</h3>
            <p className="text-gray-600">
              Yes! All owners on GharNear are verified. We conduct background checks and verify ownership documents to ensure your safety.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">How do I book a room?</h3>
            <p className="text-gray-600">
              Search for rooms, save your favorites, and contact the owner directly. You can schedule visits and discuss terms directly with the owner.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Are there any hidden fees?</h3>
            <p className="text-gray-600">
              No! GharNear charges zero commission. All prices shown are final. There are no broker fees or hidden charges.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-3">Can I save my search preferences?</h3>
            <p className="text-gray-600">
              Yes! Create an account to save your search preferences and favorite rooms. You'll get notifications when new matching rooms are listed.
            </p>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find your perfect room?</h2>
          <p className="text-blue-100 mb-8">Join thousands of students finding their ideal housing on GharNear</p>
          <button
            onClick={handleStartSearching}
            className="bg-white text-[#6C63FF] hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold inline-block transition"
          >
            Browse Rooms Now
          </button>
        </div>
      </div>
    </div>
  );
}
