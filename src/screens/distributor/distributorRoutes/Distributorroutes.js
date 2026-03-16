import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// ── Distributor Screens ──────────────────────────
import DistributorDashboard      from "./screens/distributor/distributorDashboard/DistributorDashboard";
import DistributorMySuppliers    from "./screens/distributor/distributorMySuppliers/DistributorMySuppliers";
import DistributorMilkDiary      from "./screens/distributor/distributorMilkDiary/DistributorMilkDiary";
import DistributorDisputeSupport from "./screens/distributor/distributorDisputeSupport/DistributorDisputeSupport";
import DistributorPayments       from "./screens/distributor/distributorPayments/DistributorPayments";
import DistributorSubscription   from "./screens/distributor/distributorSubscription/DistributorSubscription";
import DistributorAreaManagement from "./screens/distributor/distributorAreaManagement/DistributorAreaManagement";
import DistributorNotifications  from "./screens/distributor/distributorNotifications/DistributorNotifications";
import DistributorAnalytics      from "./screens/distributor/distributorAnalytics/DistributorAnalytics";
import DistributorSettings       from "./screens/distributor/distributorSettings/DistributorSettings";

const DistributorRoutes = () => {
  return (
    <Routes>
      {/* Default redirect: /distributor → /distributor/dashboard */}
      <Route index element={<Navigate to="dashboard" replace />} />

      <Route path="dashboard"        element={<DistributorDashboard />} />
      <Route path="my-suppliers"     element={<DistributorMySuppliers />} />
      <Route path="milk-diary"       element={<DistributorMilkDiary />} />
      <Route path="disputes-support" element={<DistributorDisputeSupport />} />
      <Route path="payments"         element={<DistributorPayments />} />
      <Route path="subscription"     element={<DistributorSubscription />} />
      <Route path="area-management"  element={<DistributorAreaManagement />} />
      <Route path="notifications"    element={<DistributorNotifications />} />
      <Route path="analytics"        element={<DistributorAnalytics />} />
      <Route path="settings"         element={<DistributorSettings />} />

      {/* Catch-all: unknown distributor paths → dashboard */}
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
};

export default DistributorRoutes;