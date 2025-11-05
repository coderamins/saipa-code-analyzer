import { useState, useEffect } from "react";

export default function CodeAnalyzer() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("waiting");

  const handleFileUpload = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatus("analyzing");
      setProgress(0);

      // شبیه‌سازی فرآیند تحلیل
      let percent = 0;
      const interval = setInterval(() => {
        percent += 10;
        setProgress(percent);
        if (percent >= 100) {
          clearInterval(interval);
          setTimeout(() => setStatus("done"), 500);
        }
      }, 300);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow text-center mt-6">
      <h2 className="text-xl font-bold text-saipaOrange mb-4">
        تحلیل ساختار و استاندارد کد
      </h2>

      {status === "waiting" && (
        <label className="cursor-pointer bg-saipa-orange text-white px-6 py-3 rounded-xl shadow hover:bg-orange-600 transition">
          انتخاب فایل برای تحلیل
          <input
            type="file"
            accept=".zip,.rar,.7z"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>
      )}

      {status === "analyzing" && (
        <div>
          <p className="mb-3 text-gray-700 font-medium">
            در حال بررسی استانداردهای کدنویسی...
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-saipaOrange h-4 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-500">{progress}%</p>
        </div>
      )}

      {status === "done" && (
        <div>
          <p className="text-green-600 font-bold mb-3">
            ✅ تحلیل با موفقیت انجام شد!
          </p>
          <button
            onClick={() => {
              setFile(null);
              setStatus("waiting");
            }}
            className="bg-saipaOrange text-white px-6 py-2 rounded-xl hover:bg-orange-600 transition"
          >
            تحلیل فایل جدید
          </button>
        </div>
      )}
    </div>
  );
}
