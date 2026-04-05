const features = [
  { icon: "verified_user", title: "Verified Listings", desc: "Every room is physically verified by our team to ensure safety and authenticity." },
  { icon: "school", title: "Student-Only", desc: "Find flatmates from your college or similar background." },
  { icon: "savings", title: "No Brokerage", desc: "Connect directly with owners. 100% free for students." },
  { icon: "near_me", title: "Near Colleges", desc: "Locations within walking distance of campuses." },
];

export default function WhyChoose() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-900 mb-3 animate-fade-in-up">
          Why Students Choose GharNear
        </h2>

        <p className="text-center text-gray-500 mb-14 animate-fade-in">
          We understand student needs better than anyone else.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i}
              className="feature-box p-8 rounded-2xl bg-gradient-to-b from-white to-gray-50
              border border-gray-200
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]
              transition-all duration-300 hover:-translate-y-2">

              <div className="w-12 h-12 rounded-xl bg-[#6C63FF]/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <span className="material-icons-round text-[#6C63FF] text-2xl animate-bounce-soft">{f.icon}</span>
              </div>

              <h3 className="font-bold text-lg mb-3 transition-colors duration-300">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
