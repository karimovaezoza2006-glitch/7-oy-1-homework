import React, { useEffect } from "react";
import { Table, DatePicker } from "antd";
import AOS from "aos";

import iphone from "../img/iphone.svg";
import tshirt from "../img/tshirt.svg";
import perfume from "../img/perfume.svg";
import samsung from "../img/samsung.svg";
import lipstick from "../img/lipstick.svg";

export default function TopSoldProducts() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const dataSource = [
    {
      key: "1",
      product: "iPhone 15 pro max",
      img: iphone,
      sells: 156,
      date: "27 May, 2024",
      price: "$ 40.00",
      revenue: "$ 6,240.00",
    },
    {
      key: "2",
      product: "White Denim Tshit M Size",
      img: tshirt,
      sells: 139,
      date: "27 May, 2024",
      price: "$ 15.00",
      revenue: "$ 2,085.00",
    },
    {
      key: "3",
      product: "David Beckham classic Blue Perfume",
      img: perfume,
      sells: 125,
      date: "27 May, 2024",
      price: "$ 16.00",
      revenue: "$ 1,167.00",
    },
    {
      key: "4",
      product: "Samsung i-20 series smart watch",
      img: samsung,
      sells: 167,
      date: "27 May, 2024",
      price: "$ 26.00",
      revenue: "$ 2,262.00",
    },
    {
      key: "5",
      product: "Nykaa Red lipstick",
      img: lipstick,
      sells: 110,
      date: "27 May, 2024",
      price: "$ 31.00",
      revenue: "$ 3,319.00",
    },
  ];

  const columns = [
    {
      title: "PRODUCTS",
      dataIndex: "product",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <img src={record.img} alt="" className="w-8 h-8 object-contain" />
          <span className="text-white">{record.product}</span>
        </div>
      ),
    },
    {
      title: "SELLS",
      dataIndex: "sells",
      render: (v) => <span className="text-white">{v}</span>,
    },
    {
      title: "DATE",
      dataIndex: "date",
      render: (v) => <span className="text-gray-300">{v}</span>,
    },
    {
      title: "PRICE",
      dataIndex: "price",
      render: (v) => <span className="text-white">{v}</span>,
    },
    {
      title: "TOTAL REVENUE",
      dataIndex: "revenue",
      render: (v) => <span className="text-white">{v}</span>,
    },
  ];

  return (
    <div className="w-full bg-[#020b17] py-6">
      <div
        className="max-w-[1440px] mx-auto px-4"
        data-aos="fade-up"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
          <h2 className="text-white text-lg font-semibold">
            Top Sold Products
          </h2>

          <DatePicker
            picker="month"
            placeholder="Jun 2023"
            className="bg-[#020b17] text-white border border-[#1e293b]"
          />
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden border border-[#1e293b]">
          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={false}
            className="custom-dark-table"
          />
        </div>
      </div>
    </div>
  );
}
