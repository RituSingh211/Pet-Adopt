/* eslint-disable react-hooks/set-state-in-effect */
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [isAuth, setIsAuth] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuth(!!token);
  }, []);

  const onLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
    setMenuOpen(false);
    navigate("/");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.body.style.backgroundColor = "#111827";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "#f9fafb";
      document.body.style.color = "black";
    }
  };

  return (
    <nav
      className={`px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50 relative ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-800"
      }`}
    >
      {/* Logo */}
      <Link to="/" onClick={() => setMenuOpen(false)}>
        <h1 className="text-2xl md:text-3xl font-extrabold text-orange-500 tracking-wide">
          PetAdopt 🐾
        </h1>
      </Link>

      {/* Desktop Nav Links */}
      <div className="hidden md:flex gap-8 font-medium text-lg items-center">
        <Link
          to="/"
          className="hover:text-orange-500 transition duration-300"
        >
          {language === "EN" ? "Home" : "होम"}
        </Link>

        <Link
          to="/pets"
          className="hover:text-orange-500 transition duration-300"
        >
          {language === "EN" ? "Pets" : "पेट्स"}
        </Link>

        <Link
          to="/addpet"
          className="hover:text-orange-500 transition duration-300"
        >
          {language === "EN" ? "Add Pet" : "पेट जोड़ें"}
        </Link>

        <Link
          to="/adoptionform"
          className="hover:text-orange-500 transition duration-300"
        >
          {language === "EN" ? "Adoption" : "एडॉप्ट पेट"}
        </Link>

        {isAuth ? (
          <button
            onClick={onLogout}
            className="hover:text-orange-500 transition duration-300"
          >
            {language === "EN" ? "Logout" : "लॉगआउट"}
          </button>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:text-orange-500 transition duration-300"
            >
              {language === "EN" ? "Login" : "लॉगिन"}
            </Link>

            <Link
              to="/register"
              className="hover:text-orange-500 transition duration-300"
            >
              {language === "EN" ? "Register" : "रजिस्टर"}
            </Link>
          </>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Language Toggle */}
        <button
          onClick={() =>
            setLanguage(language === "EN" ? "HI" : "EN")
          }
          className="border border-orange-500 text-orange-500 px-2 md:px-4 py-2 rounded-lg text-sm md:text-base hover:bg-orange-500 hover:text-white transition duration-300"
        >
          {language === "EN" ? "हिंदी" : "English"}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="bg-orange-500 hover:bg-orange-600 text-white px-2 md:px-4 py-2 rounded-lg text-sm md:text-base transition duration-300"
        >
          {darkMode ? "☀" : "🌙"}
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`absolute top-full left-0 w-full ${
            darkMode
              ? "bg-gray-900 text-white"
              : "bg-white text-gray-800"
          } shadow-md md:hidden flex flex-col items-center gap-5 py-6`}
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>
            {language === "EN" ? "Home" : "होम"}
          </Link>

          <Link to="/pets" onClick={() => setMenuOpen(false)}>
            {language === "EN" ? "Pets" : "पेट्स"}
          </Link>

          <Link to="/addpet" onClick={() => setMenuOpen(false)}>
            {language === "EN" ? "Add Pet" : "पेट जोड़ें"}
          </Link>

          <Link
            to="/adoptionform"
            onClick={() => setMenuOpen(false)}
          >
            {language === "EN" ? "Adoption" : "एडॉप्ट पेट"}
          </Link>

          {isAuth ? (
            <button onClick={onLogout}>
              {language === "EN" ? "Logout" : "लॉगआउट"}
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                {language === "EN" ? "Login" : "लॉगिन"}
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
              >
                {language === "EN" ? "Register" : "रजिस्टर"}
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;