import React, { useEffect, useState } from "react";
import { Select, DatePicker } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import AOS from "aos";
import "aos/dist/aos.css";

const data = [
  { name: "Jan", value: 589.12 },
  { name: "Feb", value: 840.2 },
  { name: "Mar", value: 698.0 },
  { name: "Apr", value: 203.0 },
  { name: "May", value: 400.01 },
  { name: "Jun", value: 920.12 },
  { name: "Jul", value: 398.0 },
  { name: "Aug", value: 882.0 },
  { name: "Sep", value: 390.0 },
  { name: "Oct", value: 910.0 },
  { name: "Nov", value: 410.12 },
  { name: "Dec", value: 840.2 },
];

export default function RevenueCard() {
  const [active, setActive] = useState("Revenue");
  const tabs = ["Revenue", "Orders", "Customers"];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="w-full bg-[#050B14] py-8">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Card */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-gradient-to-b from-[#0B1220] to-[#050B14] border border-white/10 p-6"
        >
          {/* Header */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Tabs */}
              <div className="flex bg-[#070D18] rounded-xl p-1 w-fit">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActive(tab)}
                    className={`px-4 py-2 text-sm rounded-lg transition
                      ${
                        active === tab
                          ? "bg-[#6C63FF] text-white"
                          : "text-gray-400 hover:text-white"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3">
                <Select
                  defaultValue="All Categories"
                  style={{ width: 170 }}
                  className="dark-select"
                  options={[
                    { value: "All Categories", label: "All Categories" },
                    { value: "Design", label: "Design" },
                    { value: "Development", label: "Development" },
                  ]}
                />
                <DatePicker
                  picker="month"
                  className="dark-picker"
                  style={{ width: 140 }}
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-lg font-semibold text-white">
                {active}
              </h2>
              <p className="text-sm text-gray-400">
                Total Revenue:{" "}
                <span className="text-white font-semibold">
                  $89,235.89
                </span>
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="mt-6 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis
                  dataKey="name"
                  stroke="#6B7280"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  stroke="#6B7280"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "#070D18",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#7C6CFF"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
