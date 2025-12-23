import React from "react";
import { Table } from "antd";

/* products */
import iphone from "../img/iphone.svg";
import tshirt from "../img/tshirt.svg";
import perfume from "../img/perfume.svg";
import samsung from "../img/samsung.svg";
import lipstick from "../img/lipstick.svg";

/* channels */
import ebay from "../img/ebay.svg";
import walmart from "../img/walmart.svg";
import facebook from "../img/facebook.svg";
import amazon from "../img/amazon.svg";
import etsy from "../img/etsy.svg";

/* users */
import user1 from "../img/user3.svg";
import user2 from "../img/user4.svg";
import user3 from "../img/user5.svg";
import user4 from "../img/user6.svg";
import user5 from "../img/user7.svg";

const columns = [
  {
    title: "ORDER ID",
    dataIndex: "id",
    render: (v) => (
      <span className="text-[#8fa2c0] text-sm">{v}</span>
    ),
  },
  {
    title: "PRODUCTS",
    dataIndex: "product",
    render: (p) => (
      <div className="flex items-center gap-3">
        {/* PRODUCT ICON BG */}
        <div
          className="
            w-9 h-9
            rounded-md
            flex items-center justify-center
            bg-gradient-to-b from-[#112a4f] to-[#091a33]
            border border-[#1c3a63]
          "
        >
          <img
            src={p.img}
            alt={p.name}
            className="w-6 h-6"
          />
        </div>

        <div>
          <p className="text-white text-sm truncate max-w-[170px]">
            {p.name}
          </p>
          <span className="text-xs text-[#7f93b8]">
            x{p.qty}
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "CHANNEL",
    dataIndex: "channel",
    render: (icon) => (
      <div
        className="
          px-3 py-1 rounded-full inline-flex
          bg-gradient-to-b from-[#112a4f] to-[#091a33]
          border border-[#1c3a63]
        "
      >
        <img src={icon} className="h-4" />
      </div>
    ),
  },
  {
    title: "CUSTOMER",
    dataIndex: "customer",
    render: (c) => (
      <div className="flex items-center gap-2">
        {/* AVATAR BG */}
        <div
          className="
             rounded-full
            bg-gradient-to-b from-[#112a4f] to-[#091a33]
            border border-[#1c3a63]
            flex items-center justify-center
          "
        >
          <img
            src={c.avatar}
            alt={c.name}
            className="rounded-full"
          />
        </div>

        <span className="text-[#c3d1ea] text-sm truncate max-w-[110px]">
          {c.name}
        </span>
      </div>
    ),
  },
  {
    title: "TOTAL",
    dataIndex: "total",
    render: (t) => (
      <span className="text-[#e6eeff] font-medium">
        ${t}
      </span>
    ),
  },
];

const data = [
  {
    key: 1,
    id: "275936",
    product: { name: "iPhone 15 pro max", qty: 1, img: iphone },
    channel: ebay,
    customer: { name: "Gabriella", avatar: user1 },
    total: "400.00",
  },
  {
    key: 2,
    id: "415368",
    product: { name: "White Denim Tshirt", qty: 4, img: tshirt },
    channel: walmart,
    customer: { name: "Harris Sam", avatar: user2 },
    total: "151.00",
  },
  {
    key: 3,
    id: "275063",
    product: { name: "David Beckham class", qty: 2, img: perfume },
    channel: facebook,
    customer: { name: "Lilia Ponce", avatar: user3 },
    total: "167.00",
  },
  {
    key: 4,
    id: "274778",
    product: { name: "Samsung i-20 series", qty: 3, img: samsung },
    channel: amazon,
    customer: { name: "Rehan Ch", avatar: user4 },
    total: "262.00",
  },
  {
    key: 5,
    id: "638032",
    product: { name: "Nykaa Red lipstick", qty: 5, img: lipstick },
    channel: etsy,
    customer: { name: "Maxim Bro", avatar: user5 },
    total: "319.00",
  },
];

export default function RecentOrders() {
  return (
    <section
      data-aos="fade-up"
      className="bg-[#020b1a] py-10"
    >
      <div className="max-w-[1440px] mx-auto px-4">
        <div
          className="
            bg-gradient-to-b from-[#0b1a33] to-[#071326]
            rounded-2xl p-6
            border border-[#132347]
          "
        >
          {/* HEADER */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-white text-lg font-semibold">
              Recent Orders
            </h2>
          </div>

          {/* TABLE */}
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            scroll={{ x: 900 }}
            className="custom-dark-table"
          />

          {/* FOOTER */}
          <div className="text-center mt-4">
            <button className="text-blue-400 text-sm hover:underline">
              View 256 more orders →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
