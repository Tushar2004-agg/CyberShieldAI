import { useEffect, useState } from "react";

export default function Navbar() {

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add(
        "dark"
      );
      localStorage.setItem(
        "theme",
        "dark"
      );
    } else {
      document.documentElement.classList.remove(
        "dark"
      );
      localStorage.setItem(
        "theme",
        "light"
      );
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow rounded-2xl p-4 mb-6 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-blue-600">
        CyberShield AI
      </h1>

      <div className="flex gap-3">

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
          {darkMode
            ? "☀️ Light"
            : "🌙 Dark"}
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}