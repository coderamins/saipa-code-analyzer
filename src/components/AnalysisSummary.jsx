export default function AnalysisSummary({ score, totalIssues }) {
  return (
    <div className="bg-white p-3 md:p-7 rounded-xl shadow-md w-100 md:w-100 flex flex-col justify-between items-start">
      <div>
        <h2 className="text-lg font-semibold mb-1 text-saipaOrange">خلاصه تحلیل</h2>
        <p className="text-lg">تعداد تخلفات: {totalIssues}</p>
        <p className="text-md">امتیاز کیفیت کد: {score}%</p>
      </div>
      <div className="text-right mt-2 self-end">
        <p className={`text-2xl font-bold ${score > 80 ? "text-green-500" : "text-red-500"}`}>
          {score}
        </p>
        <p className="text-xs text-gray-500">Code Score</p>
      </div>
    </div>

  );
}
