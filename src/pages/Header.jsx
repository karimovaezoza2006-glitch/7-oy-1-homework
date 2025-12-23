import { useEffect } from "react";
import { Input, Avatar, Button, Segmented } from "antd";
import {
  BellOutlined,
  SearchOutlined,
  UserOutlined,
} from "@ant-design/icons";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Header() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <header
      className="w-full bg-[#020B1A] border-b border-white/10"
      data-aos="fade-down"
    >
      {/* Container */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-[72px]">

          {/* Left side */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                Q
              </div>
              <span className="text-white font-semibold text-lg">
                Quotient
              </span>
            </div>

            {/* Breadcrumb */}
            <span className="hidden md:block text-sm text-gray-400">
              CRM / Account / <span className="text-white">Account Details</span>
            </span>
          </div>

          {/* Center */}
          <div className="hidden md:block w-[360px]">
            <Input
              size="middle"
              placeholder="Search"
              prefix={<SearchOutlined className="text-gray-400" />}
              className="rounded-lg bg-[#0B1629] text-white border-none"
            />
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Segmented */}
            <Segmented
              options={["Day", "Week", "Year"]}
              defaultValue="Day"
              className="hidden sm:flex bg-[#0B1629] text-white"
            />

            {/* Notification */}
            <Button
              type="text"
              icon={<BellOutlined />}
              className="text-white"
            />

            {/* User */}
            <div className="flex items-center gap-2 cursor-pointer">
              <Avatar
                size="small"
                icon={<UserOutlined />}
                className="bg-purple-600"
              />
              <div className="hidden sm:block leading-tight">
                <p className="text-white text-sm">Manoj Sharma</p>
                <p className="text-gray-400 text-xs">Super Admin</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
