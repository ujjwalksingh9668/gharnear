import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/useAuthHook";

export default function Help() {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStartExploring = () => {
    if (user) {
      navigate("/search");
    } else {
      navigate("/login");
    }
  };

  const faqs = [
    {
      id: 1,
      question: "How do I create an account?",
      answer: "Click on the Login/Signup button in the top right corner. Enter your phone number or email, verify with OTP, and create your profile. Then you can start searching for rooms.",
    },
    {
      id: 2,
      question: "How can I contact a room owner?",
      answer: "Once you find a room you're interested in, click on it to see the owner's details and contact information. You can call, message, or email them directly to schedule a visit.",
    },
    {
      id: 3,
      question: "What documents do I need to secure a room?",
      answer: "Most owners ask for ID proof, address proof, and sometimes a security deposit. Contact the owner directly to know their specific requirements.",
    },
    {
      id: 4,
      question: "Is there a security deposit required?",
      answer: "Security deposit requirements vary by owner. Check the room listing for deposit information, or contact the owner directly to discuss terms.",
    },
    {
      id: 5,
      question: "Can I get a receipt for my payment?",
      answer: "Yes! Always ask for an official receipt from the owner. We recommend keeping all payment receipts for your records.",
    },
    {
      id: 6,
      question: "What if I face any issues with the owner after booking?",
      answer: "You can report any issues through the GharNear support system. Our team will investigate and help resolve disputes fairly.",
    },
    {
      id: 7,
      question: "How do I report a fraudulent listing?",
      answer: "Click the 'Report' button on the room listing. Provide details about why you believe the listing is fraudulent. Our team will review it within 24 hours.",
    },
    {
      id: 8,
      question: "Can I edit my profile after signup?",
      answer: "Yes! Go to your profile page and click 'Edit Profile' to update your information, preferences, and contact details anytime.",
    },
  ];

  const toggleFAQ = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 page-enter">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Help & Support</h1>
          <p className="text-xl text-blue-100">We're here to help. Find answers to common questions below.</p>
        </div>
      </div>

      {/* Quick Contact Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Email Support */}
          <div className="bg-white rounded-lg shadow p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-3">Email Support</h3>
            <p className="text-gray-600 mb-4">
              Send us an email and we'll respond within 24 hours
            </p>
            <a
              href="mailto:support@gharnear.com"
              className="text-[#6C63FF] font-semibold hover:underline"
            >
              support@gharnear.com
            </a>
          </div>

          {/* Phone Support */}
          <div className="bg-white rounded-lg shadow p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-bold mb-3">Phone Support</h3>
            <p className="text-gray-600 mb-4">
              Available Monday to Friday, 10 AM - 6 PM IST
            </p>
            <a
              href="tel:+919876543210"
              className="text-[#6C63FF] font-semibold hover:underline"
            >
              +91 98765 43210
            </a>
          </div>

          {/* Live Chat */}
          <div className="bg-white rounded-lg shadow p-8 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-3">Live Chat</h3>
            <p className="text-gray-600 mb-4">
              Chat with our support team in real-time
            </p>
            <button className="text-[#6C63FF] font-semibold hover:underline">
              Start Chat
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-16 border-t border-b">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-[#6C63FF] transition"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-gray-100 transition"
                >
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {faq.question}
                  </h3>
                  <span className="text-2xl text-[#6C63FF]">
                    {expandedFAQ === faq.id ? "−" : "+"}
                  </span>
                </button>

                {expandedFAQ === faq.id && (
                  <div className="px-6 py-4 bg-white border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Safety Tips Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-12 text-center">Safety Tips for Room Hunting</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 p-8 rounded-lg border border-blue-200">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">✓ Do's</h3>
            <ul className="space-y-3 text-blue-900">
              <li>✓ Always verify owner's ID and property documents</li>
              <li>✓ Take photos/videos of the room condition</li>
              <li>✓ Get written agreement signed by both parties</li>
              <li>✓ Keep payment receipts and transaction records</li>
              <li>✓ Visit the room in person before committing</li>
              <li>✓ Check owner reviews and ratings on GharNear</li>
            </ul>
          </div>

          <div className="bg-red-50 p-8 rounded-lg border border-red-200">
            <h3 className="text-2xl font-bold mb-4 text-red-900">✗ Don'ts</h3>
            <ul className="space-y-3 text-red-900">
              <li>✗ Don't pay in advance without documentation</li>
              <li>✗ Don't share passwords or sensitive documents</li>
              <li>✗ Don't meet owners in isolated places</li>
              <li>✗ Don't ignore red flags or suspicious behavior</li>
              <li>✗ Don't sign agreements you don't understand</li>
              <li>✗ Don't make cash-only transactions without receipts</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Additional Help Section */}
      <div className="bg-gray-100 py-16 border-t">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">Still need help?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/owner-benefits"
              className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition text-center"
            >
              <h3 className="text-2xl font-bold mb-2">📖 How It Works</h3>
              <p className="text-gray-600">
                Learn how GharNear works and get started with your room search
              </p>
            </Link>

            <a
              href="mailto:support@gharnear.com"
              className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition text-center"
            >
              <h3 className="text-2xl font-bold mb-2">📬 Contact Support</h3>
              <p className="text-gray-600">
                Send us an email or call our support team for personalized help
              </p>
            </a>
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-gradient-to-r from-[#6C63FF] to-[#5a52d5] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to find a room?</h2>
          <button
            onClick={handleStartExploring}
            className="bg-white text-[#6C63FF] hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold inline-block transition"
          >
            Start Exploring Now
          </button>
        </div>
      </div>
    </div>
  );
}
