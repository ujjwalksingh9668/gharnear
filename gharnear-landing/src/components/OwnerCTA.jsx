import { Link } from "react-router-dom";

export default function OwnerCTA() {
  return (
    <section className="py-28">
      <div className="max-w-7xl mx-auto px-6">

        <div className="relative bg-[#6C63FF] rounded-[28px] p-16
          shadow-[0_30px_80px_rgba(108,99,255,0.35)]
          overflow-hidden text-white">

          <div className="absolute inset-0 opacity-10
            bg-[linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px),
            linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px)]
            bg-[size:40px_40px]" />

          <div className="relative flex flex-col md:flex-row justify-between items-center gap-10">
            <div>
              <h2 className="text-3xl font-extrabold mb-3">
                Are you a Property Owner?
              </h2>
              <p className="text-indigo-100">
                List your property for free and reach thousands of verified students.
              </p>
            </div>

            <Link to="/owner-benefits" className="bg-white text-[#6C63FF] font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300 inline-block button-hover-pulse">
              List Your Property
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
