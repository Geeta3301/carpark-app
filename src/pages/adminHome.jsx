import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../components/AdminHome.css";

function AdminHome({ role, setRole, carParksList, onUpdateCarParks, onDeleteCarPark }) {
  // Track which car park ID is currently being modified
  const [editingId, setEditingId] = useState(null);
  
  // Local temporary form state holding modified row data
  const [editFormData, setEditFormData] = useState({
    price: 0,
    availableLots: 0,
    totalLots: 0
  });

  // Switch a specific row into editing mode and clone its current values
  const handleEditClick = (carPark) => {
    setEditingId(carPark.id);
    setEditFormData({
      price: carPark.price,
      availableLots: carPark.availableLots,
      totalLots: carPark.totalLots
    });
  };

  // Commit the changes back up to the parent array state wrapper
  const handleSaveClick = (id) => {
    onUpdateCarParks(id, {
      price: parseFloat(editFormData.price),
      availableLots: parseInt(editFormData.availableLots, 10),
      totalLots: parseInt(editFormData.totalLots, 10)
    });
    setEditingId(null); // Exit editing mode
  };

  const handleCancelClick = () => {
    setEditingId(null);
  };

  return (
    <div className="homepage admin-view">
      <Header role={role} setRole={setRole} />
      
      <main className="main-content" style={{ padding: "40px 20px" }}>
        <div className="admin-header">
          <h1>Admin Control Panel</h1>
          <p>Monitor system logs, manage parking rates, and override total capacities.</p>
        </div>

        <div className="admin-metrics-grid">
          <div className="metric-card">
            <h3>Total Sites</h3>
            <p className="metric-value blue">{carParksList.length}</p>
          </div>
          <div className="metric-card">
            <h3>Live Booked Slots</h3>
            <p className="metric-value green">142</p>
          </div>
        </div>

        <section className="admin-table-section">
          <h2>Manage Fleet Capacities</h2>
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Car Park Name</th>
                <th>Area</th>
                <th>Rate / Hr</th>
                <th>Available Lots</th>
                <th>Total Lots</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {carParksList.map((carPark) => {
                const isEditing = editingId === carPark.id;
                
                return (
                  <tr key={carPark.id} className={isEditing ? "row-editing" : ""}>
                    <td className="admin-carpark-name">{carPark.name}</td>
                    <td>{carPark.area}</td>
                    
                    {/* Rate / Hour Input Row cell handling */}
                    <td>
                      {isEditing ? (
                        <div className="admin-input-wrapper">
                          <span>$</span>
                          <input 
                            type="number" 
                            step="0.10"
                            value={editFormData.price}
                            onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })}
                          />
                        </div>
                      ) : (
                        `$${carPark.price.toFixed(2)}`
                      )}
                    </td>

                    {/* Available Lots Input cell handling */}
                    <td>
                      {isEditing ? (
                        <input 
                          type="number" 
                          className="admin-inline-input"
                          value={editFormData.availableLots}
                          onChange={(e) => setEditFormData({ ...editFormData, availableLots: e.target.value })}
                        />
                      ) : (
                        carPark.availableLots
                      )}
                    </td>

                    {/* Total Lots Input cell handling */}
                    <td>
                      {isEditing ? (
                        <input 
                          type="number" 
                          className="admin-inline-input"
                          value={editFormData.totalLots}
                          onChange={(e) => setEditFormData({ ...editFormData, totalLots: e.target.value })}
                        />
                      ) : (
                        carPark.totalLots
                      )}
                    </td>

                    {/* Dynamic Action Buttons Swapping configuration block */}
                    <td>
                      {isEditing ? (
                        <div className="admin-action-group">
                          <button className="admin-btn admin-btn-save" onClick={() => handleSaveClick(carPark.id)}>Save</button>
                          <button className="admin-btn admin-btn-cancel" onClick={handleCancelClick}>Cancel</button>
                        </div>
                      ) : (
                        <div className="admin-action-group">
                        <button className="admin-edit-button" onClick={() => handleEditClick(carPark)}>
                            Edit
                        </button>
                        <button className="admin-delete-button" onClick={() => onDeleteCarPark(carPark.id)}>
                            Delete
                        </button>
                        </div>
                        )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default AdminHome;
