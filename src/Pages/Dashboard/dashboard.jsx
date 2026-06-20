import React from "react";
import "./dashboard.css";

const Dashboard = () => {
  return (
    <>
      {/* // <div className="dashboard-wrapper"> */}
      <h4 className="page-title">Dashboard</h4>

      <div className="card-row">
        <div className="stat-card tc">
          <h1>TC</h1>
          <p>Applied : 0</p>
          <p>Approval Pending : 12</p>
          <span className="card-icon">
            <i class="fa fa-user-times"></i>
          </span>
        </div>

        <div className="stat-card query">
          <h1>Query</h1>
          <span className="card-icon">
            <i class="fa fa-question"></i>
          </span>
        </div>
        <div className="stat-card login">
          <div className="login-header">
            <i class="fa-sharp-duotone fa-solid fa-chart-bar rotate-icon"></i>
            <h2>LOGIN STATUS</h2>
          </div>

          <div className="login-chart">{/* <LoginStatusChart /> */}</div>
        </div>

        <div className="stat-card link">
          <h1>Link</h1>
          <a href="#">Get in Touch with IYCWorld</a>
          <br></br>
          <a href="#">Get in Touch with EEE Consortium</a>
          <span className="card-icon">
            <i class="fa fa-external-link"></i>
          </span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="main-grid">
        <div className="panel">
          <div className="panel-title">
            <i className="fa fa-bar-chart rotate-i"></i>
            <h4>STUDENT STRENGTH</h4>
          </div>
          <div className="chart-large">Chart</div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <i className="fa fa-bar-chart rotate-i"></i>
            <h4>ATTENDANCE</h4>
          </div>
          <div className="chart-large">Chart</div>
        </div>

        <div className="side-panel">
          <div className="accordion">
            <i className="fas fa-th-large"></i>
            <h1>QUICK LINKS</h1>
            <span className="acc-icon">
              <i className="fa fa-minus"></i>
            </span>
          </div>

          <div className="accordion">
            <i className="fa fa-birthday-cake left-icon"></i>
            <h1>TODAY'S BIRTHDAY</h1>
            <span className="acc-icon">
              <i className="fa fa-minus"></i>
            </span>
          </div>
        </div>
      </div>
      {/* </div> */}
    </>
  );
};

export default Dashboard;
