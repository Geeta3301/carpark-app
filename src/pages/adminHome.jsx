import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../components/AdminHome.css"

function AdminHome({ role, setRole, carParksList }) {
  return (
    <div className="homepage admin-view">
      <Header role={role} setRole={setRole} />
      
      <main className="main-content" style={{ padding: "40px 20px" }}>
        <div className="admin-header" style={{ marginBottom: "30px" }}>
          <h1>Admin Control Panel</h1>
          <p>Monitor system logs, manage parking rates, and override total capacities.</p>
        </div>

        {/* KPI Dashboard Metrics Cards */}
        <div className="admin-metrics-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
          <div className="metric-card" style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
            <h3>Total Sites</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold", color: "#007bff", margin: "10px 0 0 0" }}>{carParksList.length}</p>
          </div>
          <div className="metric-card" style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
            <h3>Live Booked Slots</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold", color: "#28a745", margin: "10px 0 0 0" }}>142</p>
          </div>
        </div>

        {/* Admin Management Table */}
        <section className="admin-table-section" style={{ background: "#fff", padding: "25px", borderRadius: "8px", boxShadow: "0 2px 15 rgba(0,0,0,0.05)" }}>
          <h2 style={{ marginBottom: "20px" }}>Manage Fleet Capacities</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #eee", paddingBottom: "10px" }}>
                <th style={{ padding: "12px" }}>Car Park Name</th>
                <th>Area</th>
                <th>Rate / Hr</th>
                <th>Available Lots</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {carParksList.map((carPark) => (
                <tr key={carPark.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "16px 12px", fontWeight: "500" }}>{carPark.name}</td>
                  <td>{carPark.area}</td>
                  <td>${carPark.price.toFixed(2)}</td>
                  <td>{carPark.availableLots} / {carPark.totalLots}</td>
                  <td>
                    <button 
                      style={{ background: "#f5f7fb", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                      onClick={() => alert(`Modify capacity workflow for ${carPark.name}`)}
                    >
                      Edit ⚙️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default AdminHome;
