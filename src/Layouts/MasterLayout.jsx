import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../Components/Footer/footer";
import Header from "../Components/Navbar/header";
import SideNav from "../Components/Navbar/sideNavbar";
import { useAuth } from "../context/AuthContext";
import { PageHeaderLayout } from "../Layouts/pageHeaderLayout";

import "./layout.css";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { loggedIn } = useAuth();
  const location = useLocation();
  const hideHeaderOnRoutes = ["/dashboard"];
  const showPageHeader = !hideHeaderOnRoutes.includes(location.pathname);
  const { moduleName, pageTitle, headerVisible } = location.state || {};

  if (!loggedIn) {
    return <main>{children}</main>;
  }

  return (
    <div className="layout-wrapper">
      <Header onToggle={() => setOpen(!open)} open={open} />

      <div className="layout-body">
        <SideNav open={open} />

        <div className={`content-area ${open ? "shift" : ""}`}>
          <main className="main-page">
            <div className="container">
              {showPageHeader && (
                <PageHeaderLayout
                  title={pageTitle}
                  pageName={moduleName}
                  visible={headerVisible}
                />
              )}
              <Outlet />
            </div>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
