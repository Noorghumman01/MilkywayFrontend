import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell, Tooltip,
  XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Legend,
} from "recharts";
import { IndianRupee, Droplets, Users, TrendingUp } from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorAnalytics.css";

/* =============================================
   DATA
   ============================================= */
const REVENUE_MONTHLY = [
  { month: "Jan", revenue: 46000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 50000 },
  { month: "Apr", revenue: 63000 },
  { month: "May", revenue: 57000 },
  { month: "Jun", revenue: 68000 },
];

const DAILY_DELIVERIES = [
  { day: "Mon", liters: 120 },
  { day: "Tue", liters: 130 },
  { day: "Wed", liters: 125 },
  { day: "Thu", liters: 140 },
  { day: "Fri", liters: 128 },
  { day: "Sat", liters: 118 },
  { day: "Sun", liters: 95  },
];

const CUSTOMER_GROWTH = [
  { month: "Jan", customers: 30 },
  { month: "Feb", customers: 32 },
  { month: "Mar", customers: 34 },
  { month: "Apr", customers: 38 },
  { month: "May", customers: 44 },
  { month: "Jun", customers: 47 },
];

const CUSTOMERS_BY_AREA = [
  { name: "DHA",        value: 12, color: "#4caf50"  },
  { name: "Gulberg",    value: 8,  color: "#3e96e7"  },
  { name: "Model Town", value: 15, color: "#8b5cf6"  },
  { name: "Johar Town", value: 7,  color: "#f97316"  },
  { name: "Others",     value: 5,  color: "#d0d9e8"  },
];

/* =============================================
   CUSTOM TOOLTIPS
   ============================================= */
const RevenueTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="distAnalytics-tooltip">
        <div className="distAnalytics-tooltip-label">{label}</div>
        <div className="distAnalytics-tooltip-value">PKR {payload[0].value.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

const DeliveryTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="distAnalytics-tooltip">
        <div className="distAnalytics-tooltip-label">{label}</div>
        <div className="distAnalytics-tooltip-value">{payload[0].value}L delivered</div>
      </div>
    );
  }
  return null;
};

const GrowthTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="distAnalytics-tooltip">
        <div className="distAnalytics-tooltip-label">{label}</div>
        <div className="distAnalytics-tooltip-value">customers : {payload[0].value}</div>
      </div>
    );
  }
  return null;
};

/* Custom label for pie slices */
const renderPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, value }) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 28;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x} y={y}
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      style={{ fontSize: "11px", fill: "#344256", opacity: 0.75, fontFamily: "Poppins, sans-serif" }}
    >
      {name}: {value}
    </text>
  );
};

/* =============================================
   MAIN CONTENT
   ============================================= */
const AnalyticsContent = () => {
  const [period, setPeriod] = useState("Monthly");

  return (
    <div className="distAnalytics-page">

      {/* Header */}
      <div className="distAnalytics-header-row">
        <div className="distAnalytics-title">
          <h2>Analytics</h2>
          <p>Track your business performance</p>
        </div>
        <select
          className="distAnalytics-period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Stats */}
      <div className="distAnalytics-stats-row">
        <div className="distAnalytics-stat-item">
          <div className="distAnalytics-stat-icon green"><IndianRupee size={20}/></div>
          <div className="distAnalytics-stat-text">
            <span>Total Revenue</span>
            <h4>PKR 3,28,000</h4>
          </div>
        </div>
        <div className="distAnalytics-stat-item">
          <div className="distAnalytics-stat-icon blue"><Droplets size={20}/></div>
          <div className="distAnalytics-stat-text">
            <span>Total Deliveries</span>
            <h4>5,640L</h4>
          </div>
        </div>
        <div className="distAnalytics-stat-item">
          <div className="distAnalytics-stat-icon purple"><Users size={20}/></div>
          <div className="distAnalytics-stat-text">
            <span>Customer Growth</span>
            <h4>+17</h4>
          </div>
        </div>
        <div className="distAnalytics-stat-item">
          <div className="distAnalytics-stat-icon teal"><TrendingUp size={20}/></div>
          <div className="distAnalytics-stat-text">
            <span>Avg Daily Revenue</span>
            <h4>PKR 2,230</h4>
          </div>
        </div>
      </div>

      {/* Charts 2×2 grid */}
      <div className="distAnalytics-charts-grid">

        {/* Revenue Trend — green line */}
        <div className="distAnalytics-chart-card">
          <div className="distAnalytics-chart-title">Revenue Trend</div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={REVENUE_MONTHLY} margin={{ top: 4, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#344256", opacity: 0.6 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: "#344256", opacity: 0.5 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v/1000}k`}/>
              <Tooltip content={<RevenueTooltip/>}/>
              <Line
                type="monotone" dataKey="revenue"
                stroke="#4caf50" strokeWidth={2.5}
                dot={{ r: 4, fill: "#fff", stroke: "#4caf50", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#4caf50" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Deliveries — blue bars */}
        <div className="distAnalytics-chart-card">
          <div className="distAnalytics-chart-title">Daily Deliveries</div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={DAILY_DELIVERIES} margin={{ top: 4, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#344256", opacity: 0.6 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: "#344256", opacity: 0.5 }} axisLine={false} tickLine={false}/>
              <Tooltip content={<DeliveryTooltip/>} cursor={{ fill: "rgba(62,150,231,0.06)" }}/>
              <Bar dataKey="liters" fill="#3e96e7" radius={[5,5,0,0]} maxBarSize={40}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Growth — purple/lavender line */}
        <div className="distAnalytics-chart-card">
          <div className="distAnalytics-chart-title">Customer Growth</div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={CUSTOMER_GROWTH} margin={{ top: 4, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#344256", opacity: 0.6 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 11, fill: "#344256", opacity: 0.5 }} axisLine={false} tickLine={false}/>
              <Tooltip content={<GrowthTooltip/>}/>
              <Line
                type="monotone" dataKey="customers"
                stroke="#8b5cf6" strokeWidth={2.5}
                dot={{ r: 4, fill: "#fff", stroke: "#8b5cf6", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#8b5cf6" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Customers by Area — Pie chart */}
        <div className="distAnalytics-chart-card">
          <div className="distAnalytics-chart-title">Customers by Area</div>
          <div className="distAnalytics-pie-wrap">
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={CUSTOMERS_BY_AREA}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  labelLine={true}
                  label={renderPieLabel}
                >
                  {CUSTOMERS_BY_AREA.map((entry, index) => (
                    <Cell key={index} fill={entry.color}/>
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [value + " customers", name]}
                  contentStyle={{
                    fontFamily: "var(--font-primary)",
                    borderRadius: "10px",
                    border: "1.5px solid #eef2f8",
                    fontSize: "0.8rem",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

const DistributorAnalytics = () => (
  <DistributorMasterLayout>
    <AnalyticsContent />
  </DistributorMasterLayout>
);

export default DistributorAnalytics;