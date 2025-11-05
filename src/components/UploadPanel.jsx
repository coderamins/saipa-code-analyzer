export default function UploadPanel() {
  return (
<div className="bg-white rounded-2xl shadow p-5 md:p-6 w-full max-w-xl">
      <h2 className="text-xl font-semibold mb-4 text-saipaOrange">انتخاب پروژه</h2>
      <div className="flex items-center gap-4">
        <input
          type="file"
          className="border border-gray-300 rounded px-3 py-2"
        />
        <button className="bg-saipa-orange text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition">
          شروع تحلیل
        </button>        
      </div>
    </div>
  );
}
