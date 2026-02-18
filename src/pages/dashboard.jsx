import React, { Fragment } from "react";
import { user, systemMetrics, alerts } from "../data/dashboardData";
import "../index.css";

// Map metric types to emoji icons
const metricIcons = {
  soil: "💧",
  temperature: "🌡️",
  humidity: "💨",
  irrigation: "🚿",
  light: "☀️",
  fertilizer: "🌱"
};

function Dashboard() {
  return (
    <Fragment>
      {/* Header */}
      <div className="index">AgriSense Dashboard</div>

      {/* Users / Farmers Section */}
      <div className="section">
        <h2>Farmers / Users</h2>
        <ul>
          {Array.isArray(user) && user.length > 0
            ? user.map((u, i) => <li key={i}>{u.name}</li>)
            : <li>No users found</li>}
        </ul>
      </div>

      {/* System Metrics Section */}
      <div className="section">
        <h2>System Metrics</h2>
        <div className="metrics-grid">
          {Array.isArray(systemMetrics) && systemMetrics.length > 0
            ? systemMetrics.map((metric, i) => (
                <div key={i} className="metric-card">
                  <span style={{ fontSize: "20px", marginRight: "8px" }}>
                    {metricIcons[metric.type] || "📊"}
                  </span>
                  {metric.value}
                </div>
              ))
            : <div>No metrics found</div>}
        </div>
      </div>

      {/* Alerts Section */}
      <div className="section">
        <h2>Alerts / Notifications</h2>
        {Array.isArray(alerts) && alerts.length > 0
          ? alerts.map((alert, i) => (
              <div key={i} className="alert-box">
                ⚠️ {alert}
              </div>
            ))
          : <div>No alerts</div>}
      </div>
    </Fragment>
  );
}

export default Dashboard;
