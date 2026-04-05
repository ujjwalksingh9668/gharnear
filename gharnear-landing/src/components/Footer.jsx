export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-4 text-sm text-gray-500">

        <div>
          <div className="font-bold text-[#6C63FF] text-lg mb-3">GharNear</div>
          Helping students find their home away from home.
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Company</h4>
          <p>About</p><p>Careers</p><p>Blog</p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Support</h4>
          <p>Help Center</p><p>Terms</p><p>Privacy</p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
          <p>hello@gharnear.com</p>
          <p>+91 98765 43210</p>
        </div>

      </div>

      <p className="text-center text-xs text-gray-400 mt-12">
        © 2024 GharNear. All rights reserved.
      </p>
    </footer>
  );
}
