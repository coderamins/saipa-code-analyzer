export default function IssueTable({ issues }) {
  return (

    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-4 text-saipaOrange">لیست هشدارها</h2>


      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-right rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">فایل</th>
              <th scope="col" className="px-6 py-3">خط</th>
              <th scope="col" className="px-6 py-3">قانون</th>
              <th scope="col" className="px-6 py-3">توضیح</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((i, idx) => (
              <tr key={idx} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4">{i.file}</td>
                <td className="px-6 py-4">{i.line}</td>
                <td className="px-6 py-4 font-mono text-saipaOrange">{i.rule}</td>
                <td className="px-6 py-4">{i.message}</td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
    </div>
  );
}
