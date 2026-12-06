import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../components/AdminHome.css";

const emptyDraft = {
  name: "",
  location: "",
  area: "",
  price: "",
  availableLots: "",
  totalLots: "",
  image: "",
};

function getDraft(carPark) {
  return {
    name: carPark.name,
    location: carPark.location,
    area: carPark.area,
    price: String(carPark.price),
    availableLots: String(carPark.availableLots),
    totalLots: String(carPark.totalLots),
    image: carPark.image,
  };
}

function AdminHome({ role, setRole, carParksList, setCarParks }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [formError, setFormError] = useState("");

  const totalCapacity = carParksList.reduce(
    (total, carPark) => total + carPark.totalLots,
    0
  );

  function startCreate() {
    setEditingId(null);
    setDraft({ ...emptyDraft });
    setFormError("");
    setIsFormOpen(true);
  }

  function startEditing(carPark) {
    setEditingId(carPark.id);
    setDraft(getDraft(carPark));
    setFormError("");
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setFormError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const price = Number(draft.price);
    const availableLots = Number(draft.availableLots);
    const totalLots = Number(draft.totalLots);

    if (
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(availableLots) ||
      !Number.isInteger(totalLots) ||
      availableLots < 0 ||
      totalLots < 1
    ) {
      setFormError("Enter a valid rate and whole-number lot counts.");
      return;
    }

    if (availableLots > totalLots) {
      setFormError("Available lots cannot exceed total lots.");
      return;
    }

    const carParkData = {
      name: draft.name.trim(),
      location: draft.location.trim(),
      area: draft.area.trim(),
      price,
      availableLots,
      totalLots,
      image: draft.image.trim(),
    };

    if (!carParkData.name || !carParkData.location || !carParkData.area || !carParkData.image) {
      setFormError("Complete all fields before saving.");
      return;
    }

    setCarParks((currentCarParks) => {
      if (editingId !== null) {
        return currentCarParks.map((carPark) =>
          carPark.id === editingId ? { ...carPark, ...carParkData } : carPark
        );
      }

      const nextId = currentCarParks.reduce(
        (largestId, carPark) => Math.max(largestId, carPark.id),
        0
      ) + 1;

      return [...currentCarParks, { id: nextId, ...carParkData }];
    });

    closeForm();
  }

  function handleDelete(carPark) {
    const confirmed = window.confirm(
      `Delete ${carPark.name}? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setCarParks((currentCarParks) =>
      currentCarParks.filter((item) => item.id !== carPark.id)
    );

    if (editingId === carPark.id) {
      closeForm();
    }
  }

  return (
    <div className="homepage admin-view">
      <Header role={role} setRole={setRole} />

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <span className="admin-eyebrow">PARKING OPERATIONS</span>
            <h1>Admin Control Panel</h1>
            <p>Create, view, update, and remove car park listings.</p>
          </div>
          <button className="admin-primary-button" type="button" onClick={startCreate}>
            Add car park
          </button>
        </div>

        <div className="admin-metrics-grid">
          <div className="metric-card">
            <h3>Total sites</h3>
            <p className="metric-value blue">{carParksList.length}</p>
          </div>
          <div className="metric-card">
            <h3>Total parking capacity</h3>
            <p className="metric-value green">{totalCapacity.toLocaleString()}</p>
          </div>
        </div>

        {isFormOpen && (
          <section className="admin-form-section">
            <div className="admin-form-heading">
              <div>
                <h2>{editingId === null ? "Add a car park" : "Edit car park"}</h2>
                <p>Update the listing details shown to drivers.</p>
              </div>
              <button className="admin-secondary-button" type="button" onClick={closeForm}>
                Cancel
              </button>
            </div>

            <form className="admin-carpark-form" onSubmit={handleSubmit}>
              <label>
                Car park name
                <input
                  type="text"
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  required
                />
              </label>
              <label>
                Area
                <input
                  type="text"
                  value={draft.area}
                  onChange={(event) => setDraft({ ...draft, area: event.target.value })}
                  required
                />
              </label>
              <label className="admin-form-wide">
                Address
                <input
                  type="text"
                  value={draft.location}
                  onChange={(event) => setDraft({ ...draft, location: event.target.value })}
                  required
                />
              </label>
              <label>
                Rate per hour ($)
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={draft.price}
                  onChange={(event) => setDraft({ ...draft, price: event.target.value })}
                  required
                />
              </label>
              <label>
                Available lots
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={draft.availableLots}
                  onChange={(event) => setDraft({ ...draft, availableLots: event.target.value })}
                  required
                />
              </label>
              <label>
                Total lots
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={draft.totalLots}
                  onChange={(event) => setDraft({ ...draft, totalLots: event.target.value })}
                  required
                />
              </label>
              <label className="admin-form-wide">
                Image URL
                <input
                  type="url"
                  value={draft.image}
                  onChange={(event) => setDraft({ ...draft, image: event.target.value })}
                  required
                />
              </label>

              {formError && <p className="admin-form-error" role="alert">{formError}</p>}

              <div className="admin-form-actions admin-form-wide">
                <button className="admin-primary-button" type="submit">
                  {editingId === null ? "Create car park" : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="admin-table-section">
          <div className="admin-table-heading">
            <div>
              <h2>Manage car parks</h2>
              <p>{carParksList.length} {carParksList.length === 1 ? "listing" : "listings"}</p>
            </div>
          </div>

          {carParksList.length > 0 ? (
            <div className="admin-table-scroll">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Car park</th>
                    <th>Area</th>
                    <th>Rate / hr</th>
                    <th>Available lots</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {carParksList.map((carPark) => (
                    <tr key={carPark.id}>
                      <td>
                        <span className="admin-carpark-name">{carPark.name}</span>
                        <span className="admin-carpark-location">{carPark.location}</span>
                      </td>
                      <td>{carPark.area}</td>
                      <td>${carPark.price.toFixed(2)}</td>
                      <td>{carPark.availableLots} / {carPark.totalLots}</td>
                      <td>
                        <div className="admin-row-actions">
                          <button
                            className="admin-edit-button"
                            type="button"
                            onClick={() => startEditing(carPark)}
                            aria-label={`Edit ${carPark.name}`}
                          >
                            Edit
                          </button>
                          <button
                            className="admin-delete-button"
                            type="button"
                            onClick={() => handleDelete(carPark)}
                            aria-label={`Delete ${carPark.name}`}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="admin-empty-state">
              <h3>No car parks yet</h3>
              <p>Add a listing to make it available in the app.</p>
              <button className="admin-primary-button" type="button" onClick={startCreate}>
                Add your first car park
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AdminHome;
