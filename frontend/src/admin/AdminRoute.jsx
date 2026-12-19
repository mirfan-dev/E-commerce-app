
import React from "react";
import { Routes, Route } from "react-router-dom";

import Coupon from "../admin/pages/Coupon/Coupon";
import CouponForm from "../admin/pages/Coupon/CreateCouponForm";

import GridTable from "../admin/pages/Home Page/GridTable";
import ElectronicsTable from "../admin/pages/Home Page/ElectronicsTable";
import ShopByCategoryTable from "../admin/pages/Home Page/ShopByCategoryTable";
import Deal from "../admin/pages/Home Page/Deal";

const AdminRoute = () => {
  return (
    <Routes>

      <Route path="/coupon" element={<Coupon />} />
      <Route path="/add-coupon" element={<CouponForm />} />

      <Route path="/home-grid" element={<GridTable />} />
      <Route
        path="/electronics-category"
        element={<ElectronicsTable />}
      />
      <Route
        path="/shop-by-category"
        element={<ShopByCategoryTable />}
      />
      <Route path="/deals" element={<Deal />} />
    </Routes>
  );
};

export default AdminRoute;
