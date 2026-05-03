import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Maktab №16 Logo" className="h-8 w-8 opacity-80" />
              <span className="text-xl font-serif font-bold text-white">Maktab №16</span>
            </div>
            <p className="text-sm text-gray-400 mb-6 max-w-sm">
              A community-rooted public school in Navoi Kolkhoz, dedicated to providing quality education, fostering character, and preparing students for a bright future.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="/#news" className="hover:text-white transition-colors">News & Announcements</a>
              </li>
              <li>
                <a href="/#gallery" className="hover:text-white transition-colors">Photo Gallery</a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-white transition-colors">Contact Information</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="mt-1">📍</span>
                <span>Navoi Kolkhoz<br />Jizzakh Region<br />Uzbekistan</span>
              </li>
              <li className="flex items-center gap-3">
                <span>📞</span>
                <a href="tel:+998933058246" className="hover:text-white transition-colors">
                  +998 93 305 82 46
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span>✉️</span>
                <a href="mailto:info@maktab16.uz" className="hover:text-white transition-colors">
                  info@maktab16.uz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Maktab №16. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/sign-in" className="hover:text-white transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}