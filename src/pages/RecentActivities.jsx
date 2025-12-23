import { useEffect } from "react";
import { Button } from "antd";
import AOS from "aos";
import "aos/dist/aos.css";

// avatars & icons
import user1 from "../img/user1.svg";
import user2 from "../img/user2.svg";
import replyIcon from "../img/reply.svg";

export default function RecentActivities() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const activities = [
    {
      user: "Christian Wood",
      action: "Sent Message to",
      target: "Nikita Houston",
      time: "1 min ago",
      avatar: user1,
    },
    {
      user: "Nikita Houston",
      action: "Reply your message",
      target: "Hello",
      time: "1 min ago",
      avatar: user2,
      reply: true,
    },
    {
      user: "Christian Wood",
      action: "Accept Order from",
      target: "Ebay",
      time: "1 min ago",
      avatar: user1,
    },
  ];

  return (
    /* 🔥 1440px CONTAINER */
    <section className="w-full bg-[#020B1A] py-6">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">

        <div
          className="bg-[#050F24] rounded-xl p-6 border border-white/10"
          data-aos="fade-left"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white font-semibold">Recent Activities</h3>
            <div className="flex gap-2">
              <Button type="primary">Message</Button>
              <Button>Email</Button>
            </div>
          </div>

          {/* List */}
          <div className="space-y-4">
            {activities.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 text-sm"
              >
                <img
                  src={item.avatar}
                  className="w-8 h-8"
                  alt={item.user}
                />

                <div className="flex-1 text-gray-300">
                  <span className="text-white">{item.user}</span>{" "}
                  {item.action}{" "}
                  <span className="text-blue-400">{item.target}</span>
                  <div className="text-xs text-gray-500">
                    {item.time}
                  </div>
                </div>

                {item.reply && (
                  <img
                    src={replyIcon}
                    className="w-4 h-4 opacity-60"
                    alt="reply"
                  />
                )}
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
