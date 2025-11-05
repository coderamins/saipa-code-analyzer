import { HiViewGrid, HiMail, HiCalendar, HiCheckCircle, HiBookOpen, HiUserGroup, HiAcademicCap, HiCurrencyDollar } from "react-icons/hi";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col p-6 shadow-sm">
      <h1 className="text-2xl font-bold mb-10 text-gray-800 text-center">سایپا کد آنالیزر</h1>

      <nav className="flex flex-col space-y-2">
        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiViewGrid className="text-lg" />
          <span>داشبورد</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiMail className="text-lg" />
          <span>پیام‌ها</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiCalendar className="text-lg" />
          <span>تقویم</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiCheckCircle className="text-lg" />
          <span>تحلیل کدها</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiBookOpen className="text-lg" />
          <span>گزارش‌ها</span>
        </a>

        <a href="#" className="flex items-center gap-3 text-saipaOrange bg-orange-50 rounded-lg p-2 transition font-semibold">
          <HiUserGroup className="text-lg" />
          <span>کارشناسان</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiAcademicCap className="text-lg" />
          <span>کاربران</span>
        </a>

        <a href="#" className="flex items-center gap-3 --sidebar-color hover:text-saipaOrange hover:bg-gray-100 rounded-lg p-2 transition">
          <HiCurrencyDollar className="text-lg" />
          <span>مالی</span>
        </a>
      </nav>

      <div className="mt-auto text-center text-sm text-gray-500 pt-6">
        © ۱۴۰۴ سایپا
      </div>
    </aside>
  );
}
