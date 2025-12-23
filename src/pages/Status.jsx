import { Select } from "antd";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// icons
import allIcon from "../img/all.svg";
import newIcon from "../img/new.svg";
import pendingIcon from "../img/pending.svg";
import dispatchedIcon from "../img/dispatched.svg";
import deliveredIcon from "../img/delivered.svg";
import cancelledIcon from "../img/cancelled.svg";
import google from "../img/google.png";

export default function OrderStatus() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const stats = [
    { title: "All", value: 50, icon: allIcon },
    { title: "New", value: 50, icon: newIcon },
    { title: "Pending", value: 50, icon: pendingIcon },
    { title: "Dispatched", value: 50, icon: dispatchedIcon },
    { title: "Delivered", value: 123, icon: deliveredIcon },
    { title: "Cancelled", value: 50, icon: cancelledIcon },
  ];

  return (
    /* 🔥 1440px CONTAINER */
    <section className="w-full bg-[#020B1A] py-6">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">

        <div
          className="bg-[#050F24] rounded-xl p-6 border border-white/10 h-full"
          data-aos="fade-right"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Order Status</h3>
            <Select
              defaultValue="All Categories"
              options={[
                { value: "All Categories", label: "All Categories" },
              ]}
              className="w-40"
            />
          </div>

          {/* MAIN CONTENT */}
          <div className="grid grid-cols-2 gap-6 h-[260px]">

            {/* LEFT – status grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 rounded-lg bg-[#020B1A] border border-white/5"
                >
                  <img src={item.icon} className="w-5 h-5" alt={item.title} />
                  <div>
                    <p className="text-gray-400 text-xs">{item.title}</p>
                    <p className="text-white font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT – donut / image */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <img
                  src={google}
                  alt="Chart"
                  className="object-contain"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
