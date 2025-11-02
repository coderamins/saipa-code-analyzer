import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";
import { FaBell, FaSearch } from "react-icons/fa";
import { useState } from "react";

export default function Header() {
  const { dark, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      
      {/* نام پروژه سمت چپ */}
      <h2 className="text-lg font-bold text-saipaOrange dark:text-orange-400 whitespace-nowrap">
        Code Mentor AI
      </h2>

      {/* نوار جستجو وسط */}
      <div className="relative flex-1 max-w-lg mx-6">
        <input
          type="text"
          placeholder="جستجو ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 dark:border-gray-700 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-saipaOrange dark:bg-gray-800 dark:text-gray-100"
        />
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
      </div>

      {/* دکمه تغییر تم، اعلان و پروفایل */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="تغییر حالت تم"
        >
          {dark ? (
            <Sun className="text-yellow-400 w-5 h-5" />
          ) : (
            <Moon className="text-gray-600 w-5 h-5" />
          )}
        </button>

        <button
          className="relative text-gray-600 dark:text-gray-300 hover:text-saipaOrange transition"
          title="اعلان‌ها"
        >
          <FaBell size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <span className="font-medium dark:text-gray-200 whitespace-nowrap">رامین</span>
          <img
            src="https://ui-avatars.com/api/?name=RA&background=f47b20&color=fff"
            alt="User Avatar"
            className="w-9 h-9 rounded-full"
          />
        </div>
      </div>
    </header>
  );
}
