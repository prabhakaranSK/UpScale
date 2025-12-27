export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-700">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-blue-700">
            UpScale <span className="text-gray-800">EduGov</span>
          </h2>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            A dynamic complaint escalation and accountability monitoring
            platform designed for educational institutions using data-driven
            governance.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-blue-700 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-700 transition">
                About
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-blue-700 transition">
                Features
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-700 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* LEGAL / SUPPORT */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase mb-4">
            Support & Legal
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-700 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-700 transition">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-700 transition">
                Help & Support
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        © 2025 UpScale EduGov. All rights reserved.
      </div>
    </footer>
  );
}
