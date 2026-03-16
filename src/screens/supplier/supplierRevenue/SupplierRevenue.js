import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  TrendingUp, Droplets, BarChart2, Users,
  Download, ChevronDown, ArrowUpRight,
} from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierRevenue.css";

const monthlyRevenue = [
  { month: "Jan", revenue: 125000 },
  { month: "Feb", revenue: 148000 },
  { month: "Mar", revenue: 138000 },
  { month: "Apr", revenue: 160000 },
  { month: "May", revenue: 152000 },
  { month: "Jun", revenue: 175000 },
];

const supplyTrend = [
  { month: "Jan", liters: 1520 },
  { month: "Feb", liters: 1640 },
  { month: "Mar", liters: 1580 },
  { month: "Apr", liters: 1820 },
  { month: "May", liters: 1750 },
  { month: "Jun", liters: 2010 },
];

const distributorShare = [
  { name: "M. Distributor", value: 35 },
  { name: "Ali Dairy Hub",  value: 25 },
  { name: "City Fresh",     value: 20 },
  { name: "Others",         value: 20 },
];

/* Purple palette matching reference screenshots */
const PURPLE       = "#8B5CF6";
const PURPLE_LIGHT = "#A78BFA";
const PIE_COLORS   = [PURPLE, "#38BDF8", "#34D399", "#94A3B8"];

const STAT_CARDS = [
  { label: "Total Revenue",       value: "PKR 830,000", change: "+15% vs prev period", icon: TrendingUp,  positive: true },
  { label: "Total Supplied",      value: "10,330L",     change: "+12% vs prev period", icon: Droplets,    positive: true },
  { label: "Avg Revenue/Day",     value: "PKR 4,611",   change: "+8% vs prev period",  icon: BarChart2,   positive: true },
  { label: "Active Distributors", value: "4",           change: "+1 vs prev period",   icon: Users,       positive: true },
];

const PERIODS  = ["Last 6 Months", "Last 3 Months", "This Month", "This Year"];
const axisTick = { fill: "#9CA3AF", fontSize: 11 };

const BarTooltip = ({ active, payload, label }) =>
  active && payload?.length ? (
    <div className="supplier-rev-tooltip">
      <p className="supplier-rev-tooltip__label">{label}</p>
      <p className="supplier-rev-tooltip__value">PKR {payload[0].value.toLocaleString()}</p>
    </div>
  ) : null;

const LineTooltip = ({ active, payload, label }) =>
  active && payload?.length ? (
    <div className="supplier-rev-tooltip">
      <p className="supplier-rev-tooltip__label">{label}</p>
      <p className="supplier-rev-tooltip__value">{payload[0].value} L</p>
    </div>
  ) : null;

const SupplierRevenue = () => {
  const [period, setPeriod]             = useState("Last 6 Months");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [visible, setVisible]           = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <SupplierMasterLayout>
      <div className={`supplier-rev-wrapper ${visible ? "supplier-rev-wrapper--loaded" : ""}`}>
        <Container fluid className="supplier-rev-container">

          {/* Header */}
          <Row className="supplier-rev-header align-items-center mb-4">
            <Col>
              <h1 className="supplier-rev-header__title">Revenue &amp; Analytics</h1>
              <p className="supplier-rev-header__sub">Track your earnings and supply performance</p>
            </Col>
            <Col xs="auto" className="d-flex align-items-center gap-3 flex-wrap">
              <div className="supplier-rev-dropdown">
                <button
                  className="supplier-rev-dropdown__trigger"
                  onClick={() => setDropdownOpen(o => !o)}
                >
                  {period}
                  <ChevronDown size={14} className={`supplier-rev-dropdown__icon ${dropdownOpen ? "supplier-rev-dropdown__icon--open" : ""}`} />
                </button>
                {dropdownOpen && (
                  <div className="supplier-rev-dropdown__menu">
                    {PERIODS.map(p => (
                      <button
                        key={p}
                        className={`supplier-rev-dropdown__item ${period === p ? "supplier-rev-dropdown__item--active" : ""}`}
                        onClick={() => { setPeriod(p); setDropdownOpen(false); }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="supplier-rev-export-btn">
                <Download size={14} /> Export
              </button>
            </Col>
          </Row>

          {/* Stat Cards */}
          <Row className="g-3 mb-3">
            {STAT_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <Col xs={12} sm={6} xl={3} key={i}>
                  <div className="supplier-rev-stat-card" style={{ animationDelay: `${i * 0.07}s` }}>
                    <div className="supplier-rev-stat-card__top">
                      <div>
                        <p className="supplier-rev-stat-card__label">{card.label}</p>
                        <p className="supplier-rev-stat-card__value">{card.value}</p>
                      </div>
                      <div className="supplier-rev-stat-card__icon">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                    </div>
                    <span className={`supplier-rev-stat-card__badge ${card.positive ? "supplier-rev-stat-card__badge--pos" : "supplier-rev-stat-card__badge--neg"}`}>
                      <ArrowUpRight size={12} /> {card.change}
                    </span>
                  </div>
                </Col>
              );
            })}
          </Row>

          {/* Bar + Line */}
          <Row className="g-3 mb-3">
            <Col xs={12} lg={6}>
              <div className="supplier-rev-chart-card supplier-rev-anim" style={{ animationDelay: "0.28s" }}>
                <h2 className="supplier-rev-chart-card__title">Monthly Revenue (PKR)</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={monthlyRevenue} barSize={30} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef1f6" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={axisTick} />
                    <YAxis axisLine={false} tickLine={false} tick={axisTick} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<BarTooltip />} cursor={{ fill: "rgba(139,92,246,0.06)" }} />
                    <Bar dataKey="revenue" fill={PURPLE} radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Col>

            <Col xs={12} lg={6}>
              <div className="supplier-rev-chart-card supplier-rev-anim" style={{ animationDelay: "0.36s" }}>
                <h2 className="supplier-rev-chart-card__title">Supply Trend (Liters)</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={supplyTrend} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef1f6" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={axisTick} />
                    <YAxis axisLine={false} tickLine={false} tick={axisTick} />
                    <Tooltip content={<LineTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="liters"
                      stroke={PURPLE}
                      strokeWidth={4}
                      dot={{ fill: "#fff", stroke: PURPLE, strokeWidth: 3, r: 5 }}
                      activeDot={{ r: 7, fill: PURPLE, strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Col>
          </Row>

          {/* Pie */}
          <Row className="g-3 mb-4">
            <Col xs={12}>
              <div className="supplier-rev-chart-card supplier-rev-anim" style={{ animationDelay: "0.44s" }}>
                <h2 className="supplier-rev-chart-card__title">Revenue by Distributor</h2>
                <Row className="align-items-center mt-2">
                  <Col xs={12} md={4} className="d-flex justify-content-center mb-3 mb-md-0">
                    <ResponsiveContainer width={230} height={230}>
                      <PieChart>
                        <Pie
                          data={distributorShare}
                          cx="50%" cy="50%"
                          innerRadius={62} outerRadius={105}
                          paddingAngle={3}
                          dataKey="value"
                          startAngle={90} endAngle={-270}
                        >
                          {distributorShare.map((_, idx) => (
                            <Cell key={idx} fill={PIE_COLORS[idx]} stroke="none" />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(v, n) => [`${v}%`, n]}
                          contentStyle={{
                            background: "#fff",
                            border: "1px solid #eef1f6",
                            borderRadius: "10px",
                            boxShadow: "0 4px 16px rgba(139,92,246,0.12)",
                            fontSize: "12px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Col>
                  <Col xs={12} md={8}>
                    <div className="supplier-rev-pie-legend">
                      {distributorShare.map((item, i) => (
                        <div key={i} className="supplier-rev-pie-legend__row supplier-rev-anim" style={{ animationDelay: `${0.5 + i * 0.07}s` }}>
                          <div className="supplier-rev-pie-legend__left">
                            <span className="supplier-rev-pie-legend__dot" style={{ background: PIE_COLORS[i] }} />
                            <span className="supplier-rev-pie-legend__name">{item.name}</span>
                          </div>
                          <div className="supplier-rev-pie-legend__right">
                            <div className="supplier-rev-pie-legend__track">
                              <div
                                className="supplier-rev-pie-legend__fill"
                                style={{ width: visible ? `${item.value}%` : "0%", background: PIE_COLORS[i], transitionDelay: `${0.6 + i * 0.1}s` }}
                              />
                            </div>
                            <span className="supplier-rev-pie-legend__pct">{item.value}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>

        </Container>
      </div>
    </SupplierMasterLayout>
  );
};

export default SupplierRevenue;