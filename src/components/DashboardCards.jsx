import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import CountUp from 'react-countup';
import 'react-circular-progressbar/dist/styles.css';
import 'react-circular-progressbar/dist/styles.css';

const data = [
  { name: 'کدهای سالم', value: 70 },
  { name: 'دارای باگ', value: 20 },
  { name: 'در حال بررسی', value: 10 },
];

const COLORS = ['#00C49F', '#FF8042', '#0088FE'];

export default function StatsGrid() {
  const [projects, setProjects] = useState(0);
  const [quality, setQuality] = useState(0);

  useEffect(() => {
    // انیمیشن تدریجی از 0 تا مقدار واقعی
    const timer1 = setTimeout(() => setProjects(24), 200);
    const timer2 = setTimeout(() => setQuality(87), 400);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* کارت تعداد پروژه‌ها */}
      <div className="bg-white p-4 pt-7 rounded-xl shadow text-center relative">
        <h3 className="font-bold mb-4 text-saipaOrange">تعداد پروژه‌ها</h3>
        <div className="w-32 h-32 mx-auto relative">
          <CircularProgressbar
            value={projects}
            maxValue={100}
            styles={buildStyles({
              pathColor: '#ff6600',
              trailColor: '#eee',
              pathTransitionDuration: 1.5,
            })}
          />
          {/* متن روی دایره */}
          <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-gray-700">
            <CountUp end={projects} duration={1.5} />
          </div>
        </div>
      </div>

      {/* کارت میانگین کیفیت کد */}
      <div className="bg-white p-4 pt-7 rounded-xl shadow text-center relative">
        <h3 className="font-bold mb-4 text-saipaOrange">میانگین کیفیت کد</h3>
        <div className="w-32 h-32 mx-auto relative">
          <CircularProgressbar
            value={quality}
            styles={buildStyles({
              pathColor: '#ff6600',
              trailColor: '#eee',
              pathTransitionDuration: 1.5,
            })}
          />
          <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-gray-700">
            <CountUp end={quality} duration={1.5} suffix="%" />
          </div>
        </div>
      </div>

      {/* کارت وضعیت کدها */}
      <div className="bg-white p-4 pt-7 rounded-xl shadow text-center">
        <h3 className="font-bold mb-4 text-saipaOrange">وضعیت کدها</h3>
        <div className="w-full h-44">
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