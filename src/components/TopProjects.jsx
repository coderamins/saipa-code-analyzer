import React from "react";

const projects = [
  {
    id: 1,
    name: "سیستم مدیریت فروش",
    leader: "مهدی احمدی",
    leaderImg: "https://i.pravatar.cc/100?img=1",
    score: 95,
  },
  {
    id: 2,
    name: "داشبورد تحلیل کد",
    leader: "زهرا حسینی",
    leaderImg: "https://i.pravatar.cc/100?img=2",
    score: 88,
  },
  {
    id: 3,
    name: "مدیریت تیکت‌های مشتریان",
    leader: "علی رضایی",
    leaderImg: "https://i.pravatar.cc/100?img=3",
    score: 82,
  },
];



export default function TopProjects() {
  return (
    <div className="bg-white rounded-2xl shadow p-5 md:p-6 w-full max-w-xl">
      <h2 className="text-lg font-semibold text-saipaOrange mb-4 text-right">
        برترین پروژه‌ها
      </h2>

      <div className="space-y-4">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
          >
            {/* تصویر لیدر */}
            <div className="flex items-center gap-3">
              <img
                src={proj.leaderImg}
                alt={proj.leader}
                className="w-12 h-12 rounded-full border-2 border-saipaOrange object-cover"
              />
              <div className="text-right">
                <p className="font-medium text-gray-800">{proj.name}</p>
                <p className="text-sm text-gray-500">{proj.leader}</p>
              </div>
            </div>

            {/* امتیاز */}
            <div className="text-left">
              <p
                className={`font-bold ${
                  proj.score > 85 ? "text-green-500" : "text-yellow-500"
                }`}
              >
                {proj.score}%
              </p>
              <p className="text-xs text-gray-400">Code Score</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
