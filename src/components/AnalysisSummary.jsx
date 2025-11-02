    export default function AnalysisSummary({ score, totalIssues }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold mb-2 text-saipaOrange">خلاصه تحلیل</h2>
        <p>تعداد تخلفات: {totalIssues}</p>
        <p>امتیاز کیفیت کد: {score}%</p>
      </div>
      <div className="text-right">
        <p className={`text-4xl font-bold ${score > 80 ? "text-green-500" : "text-red-500"}`}>
          {score}
        </p>
        <p className="text-gray-500">Code Score</p>
      </div>
    </div>
  );
}
