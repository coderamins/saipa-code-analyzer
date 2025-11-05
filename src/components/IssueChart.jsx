import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";

export default function IssueChart({ data }) {
  // رنگ‌های سفارشی نارنجی سایپا و رنگ‌های مکمل
  const COLORS = ["#f47b20", "#f9c74f", "#90be6d", "#577590"];

  return (
    <div className="bg-white rounded-2xl shadow p-5 md:p-6 w-full max-w-xl">
      <h2 className="text-xl font-semibold mb-4 text-saipaOrange">
        توزیع خطاها بر اساس نوع قانون
      </h2>

      <div className="h-64 ">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              labelLine={false}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
