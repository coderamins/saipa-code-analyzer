import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function DashboardCards() {
  const data = [
    { name: "کدهای سالم", value: 70 },
    { name: "دارای خطا", value: 30 },
  ];
  const COLORS = ["#f47b20", "#ccc"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-4 rounded-xl shadow text-center">
        <h3 className="font-bold mb-2 text-saipaOrange">تعداد پروژه‌ها</h3>
        <p className="text-3xl font-bold">24</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow text-center">
        <h3 className="font-bold mb-2 text-saipaOrange">میانگین کیفیت کد</h3>
        <p className="text-3xl font-bold">87%</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow text-center">
        <h3 className="font-bold mb-4 text-saipaOrange">وضعیت کدها</h3>
        <div className="w-full h-40 ">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" outerRadius={70} label>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
