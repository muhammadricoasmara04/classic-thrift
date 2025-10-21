import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-[#FFF5E1] via-[#FFD9C0] to-[#FFC3A6] w-full px-4 fixed top-0 left-0 z-50">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center space-x-2 rtl:space-x-reverse min-w-0"
        >
          <div className="w-12 h-12 flex items-center justify-center bg-blue-700 rounded-full flex-shrink-0">
            <i className="fa-solid fa-graduation-cap text-white text-lg"></i>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xl font-semibold text-white whitespace-nowrap truncate">
              Classic Thrift
            </span>
          </div>
        </a>

        {/* Menu */}
        <div
          id="navbar-default"
          className="hidden absolute top-full left-0 w-full md:static md:block md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none z-50 transition-all duration-300 ease-in-out"
        >
          <ul className="font-medium flex flex-col space-y-2 md:flex-row md:space-x-6 md:space-y-0 p-4 md:p-0 mt-4 md:mt-0 border border-gray-100 rounded-lg md:border-0 bg-gray-50 md:bg-transparent">
            <li>
              <a
                href="#beranda"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Beranda
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Brands
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#education"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Pakaian
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#tools"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Celana
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#galery"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Jaket
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link group relative block py-2 px-3 text-[#5D4037] rounded-sm hover:text-yellow-500 transition-colors duration-300"
              >
                Diskon/Sale
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
            <li>
              <a
                href="#"
                className="block py-2 px-3 bg-blue-700 text-[#5D4037] rounded-sm hover:bg-blue-200 transition-colors duration-300 relative"
              >
                Login
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
