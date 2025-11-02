export default function IssueTable({ issues }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-saipaOrange">لیست هشدارها</h2>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-saipaOrange text-white text-right">
            <th className="p-2">فایل</th>
            <th className="p-2">خط</th>
            <th className="p-2">قانون</th>
            <th className="p-2">توضیح</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((i, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-100">
              <td className="p-2">{i.file}</td>
              <td className="p-2">{i.line}</td>
              <td className="p-2 font-mono text-saipaOrange">{i.rule}</td>
              <td className="p-2">{i.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
