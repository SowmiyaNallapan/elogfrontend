import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => (
  <div style={{ display: "flex", minHeight: "100vh", background: "#f6f7fa" }}>
    <Sidebar />
    <div style={{ flex: 1, padding: "0 32px" }}>
      {children}
    </div>
  </div>
);

export default Layout;