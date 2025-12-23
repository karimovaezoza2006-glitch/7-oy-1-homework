import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ShoppingCartOutlined,
  DollarOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

// SVG importlar
import ordersIcon from "../img/orders.svg";
import takenIcon from "../img/taken.svg";
import revenueIcon from "../img/revenue.svg";
import pendingOrdersIcon from "../img/pending-orders.svg";
import pendingReturnsIcon from "../img/pending-returns.svg";

export default function Showcase() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const cards = [
    {
      title: "Total Orders",
      value: "123",
      percent: "+28%",
      positive: true,
      icon: <ShoppingCartOutlined />,
    },
    {
      title: "Total Taken",
      value: "123",
      percent: "-15%",
      positive: false,
      img: takenIcon,
    },
    {
      title: "Total Revenue",
      value: "123",
      percent: "+28%",
      positive: true,
      icon: <DollarOutlined />,
    },
    {
      title: "Pending Orders",
      value: "$1234.99",
      percent: "-28%",
      positive: false,
      img: pendingOrdersIcon,
    },
    {
      title: "Pending Returns",
      value: "$1234.99",
      percent: "-28%",
      positive: false,
      icon: <ReloadOutlined />,
    },
  ];

  return (
    <section className="w-full bg-[#020B1A] py-6">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">

        {/* Tabs */}
        <div className="flex gap-6 text-sm text-gray-400 border-b border-white/10 pb-3 mb-6">
          {[
            "Dashboard",
            "Orders",
            "Address",
            "Notes",
            "Tasks",
            "Contacts",
            "Credit History",
          ].map((tab, i) => (
            <button
              key={i}
              className={`hover:text-white ${
                tab === "Dashboard" && "text-blue-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#050F24] rounded-xl p-5 border border-white/10 hover:border-blue-500 transition"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white text-xl mb-4">
                {card.icon ? (
                  card.icon
                ) : (
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-6 h-6"
                  />
                )}
              </div>

              <h4 className="text-gray-400 text-sm mb-1">
                {card.title}
              </h4>

              <p className="text-white text-xl font-semibold mb-3">
                {card.value}
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span
                  className={`font-medium ${
                    card.positive ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {card.percent}
                </span>
                <span className="text-gray-500">
                  From The Last Month
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
