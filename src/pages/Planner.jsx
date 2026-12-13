
import { useState, useEffect } from "react";
import { useFarmer } from "../context/FarmerContext.jsx";
import Toast from "../components/Toast.jsx";
import Modal from "../components/Modal.jsx";

const blankPlan = {
  crop: "Wheat",
  season: "Rabi",
  areaAcres: "",
  sowingDate: "",
  expectedHarvestDate: "",
  notes: ""
};

export default function Planner() {
  const {
    currentFarmer,
    plans,
    addPlan,
    updatePlan,
    deletePlan
  } = useFarmer();

  // Form states
  const [form, setForm] = useState(blankPlan);
  const [message, setMessage] = useState("");
  const [editingPlanId, setEditingPlanId] = useState(null);

  // Toast notification state
  const [toast, setToast] = useState({
    message: "",
    type: "success"
  });

  // Delete confirmation modal state
  const [deletePlanId, setDeletePlanId] = useState(null);

  // Automatically hide Toast after 3 seconds
  useEffect(() => {
    if (!toast.message) return;

    const timer = setTimeout(() => {
      setToast({
        message: "",
        type: "success"
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  // Show Toast notification
  function showToast(message, type = "success") {
    setToast({
      message,
      type
    });
  }

  // Search, filter and sort states
  const [searchText, setSearchText] = useState("");
  const [debouncedSearchText, setDebouncedSearchText] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Debounced search: wait 500 milliseconds after typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Get plans belonging to the logged-in farmer
  const myPlans = plans.filter(
    (plan) => plan.farmerId === currentFarmer?.id
  );

  // Search and filter crop plans
  let displayedPlans = myPlans.filter((plan) => {
    const matchesSearch = plan.crop
      .toLowerCase()
      .includes(debouncedSearchText.toLowerCase());

    const matchesSeason =
      selectedSeason === "All" ||
      plan.season === selectedSeason;

    return matchesSearch && matchesSeason;
  });

  // Sort crop plans
  displayedPlans = [...displayedPlans].sort((a, b) => {
    if (sortBy === "crop") {
      return a.crop.localeCompare(b.crop);
    }

    if (sortBy === "area") {
      return Number(b.areaAcres) - Number(a.areaAcres);
    }

    if (sortBy === "oldest") {
      return a.id - b.id;
    }

    return b.id - a.id;
  });

  // Handle form input changes
  function change(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  // Load selected plan into the form
  function editPlan(plan) {
    setForm({
      crop: plan.crop,
      season: plan.season,
      areaAcres: plan.areaAcres,
      sowingDate: plan.sowingDate,
      expectedHarvestDate: plan.expectedHarvestDate || "",
      notes: plan.notes || ""
    });

    setEditingPlanId(plan.id);
    setMessage("You are editing an existing crop plan.");
  }

  // Cancel editing
  function cancelEdit() {
    setForm(blankPlan);
    setEditingPlanId(null);
    setMessage("");
  }

  // Add or update crop plan
  function submit(event) {
    event.preventDefault();

    if (Number(form.areaAcres) <= 0 || !form.sowingDate) {
      setMessage("Enter a valid area and sowing date.");
      showToast("Please enter valid crop details.", "error");
      return;
    }

    const planDetails = {
      ...form,
      areaAcres: Number(form.areaAcres)
    };

    if (editingPlanId !== null) {
      updatePlan(editingPlanId, planDetails);
      setMessage("Crop plan updated successfully.");
      showToast("Crop plan updated successfully.");
      setEditingPlanId(null);
    } else {
      addPlan(planDetails);
      setMessage("Crop plan saved successfully.");
      showToast("Crop plan saved successfully.");
    }

    setForm(blankPlan);
  }

  // Open delete confirmation modal
  function handleDelete(planId) {
    setDeletePlanId(planId);
  }

  // Confirm deletion
  function confirmDelete() {
    if (deletePlanId === null) return;

    deletePlan(deletePlanId);
    setDeletePlanId(null);
    showToast("Crop plan deleted successfully.");
  }

  // Cancel deletion
  function cancelDelete() {
    setDeletePlanId(null);
  }

  return (
    <section className="page-width feature-page">

      {/* Toast notification */}
      <Toast
        message={toast.message}
        type={toast.type}
      />

      {/* Delete confirmation modal */}
      <Modal
        isOpen={deletePlanId !== null}
        title="Delete Crop Plan?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      >
        Are you sure you want to delete this crop plan?
        This action cannot be undone.
      </Modal>

      <p className="eyebrow dark">FARM MANAGEMENT</p>

      <h1>Crop Planner</h1>

      <p className="feature-description">
        Add a crop plan and keep track of your sowing and expected harvest dates.
      </p>

      {/* Crop Plan Form */}
      <form className="form-card form-grid" onSubmit={submit}>

        <label>
          Crop
          <select
            name="crop"
            value={form.crop}
            onChange={change}
          >
            <option>Wheat</option>
            <option>Rice</option>
            <option>Mustard</option>
            <option>Maize</option>
            <option>Cotton</option>
            <option>Soybean</option>
            <option>Gram</option>
            <option>Potato</option>
          </select>
        </label>

        <label>
          Season
          <select
            name="season"
            value={form.season}
            onChange={change}
          >
            <option>Rabi</option>
            <option>Kharif</option>
            <option>Zaid</option>
          </select>
        </label>

        <label>
          Area (acres)
          <input
            type="number"
            min="0.1"
            step="0.1"
            name="areaAcres"
            value={form.areaAcres}
            onChange={change}
            required
          />
        </label>

        <label>
          Sowing date
          <input
            type="date"
            name="sowingDate"
            value={form.sowingDate}
            onChange={change}
            required
          />
        </label>

        <label>
          Expected harvest date
          <input
            type="date"
            name="expectedHarvestDate"
            value={form.expectedHarvestDate}
            onChange={change}
          />
        </label>

        <label className="full-span">
          Notes
          <textarea
            name="notes"
            rows="3"
            value={form.notes}
            onChange={change}
          />
        </label>

        <button className="primary-button full-span">
          {editingPlanId !== null
            ? "Update crop plan"
            : "Save crop plan"}
        </button>

        {editingPlanId !== null && (
          <button
            type="button"
            className="danger-button full-span"
            onClick={cancelEdit}
          >
            Cancel Editing
          </button>
        )}

        {message && (
          <p className="form-message full-span" role="status">
            {message}
          </p>
        )}

      </form>

      {/* Crop Plan List */}
      <h2 className="list-title">
        Your crop plans ({myPlans.length})
      </h2>

      {/* Search, Filter and Sort */}
      <div className="form-card form-grid">

        <label>
          Search crop
          <input
            type="text"
            placeholder="Search Wheat, Rice..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>

        <label>
          Filter by season
          <select
            value={selectedSeason}
            onChange={(event) => setSelectedSeason(event.target.value)}
          >
            <option value="All">All Seasons</option>
            <option value="Rabi">Rabi</option>
            <option value="Kharif">Kharif</option>
            <option value="Zaid">Zaid</option>
          </select>
        </label>

        <label>
          Sort plans
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="crop">Crop Name (A-Z)</option>
            <option value="area">Land Area (Largest First)</option>
          </select>
        </label>

      </div>

      {/* Display filtered crop plans */}
      {displayedPlans.length === 0 ? (
        <p className="empty-state">
          No matching crop plans found.
        </p>
      ) : (
        <div className="data-list">

          {displayedPlans.map((plan) => (
            <article className="data-card" key={plan.id}>

              <div>
                <h3>
                  {plan.crop} · {plan.season}
                </h3>

                <p>
                  {plan.areaAcres} acres · Sowing: {plan.sowingDate}
                  · Harvest: {plan.expectedHarvestDate || "Not set"}
                </p>

                {plan.notes && <p>{plan.notes}</p>}
              </div>

              <div>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => editPlan(plan)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="danger-button"
                  onClick={() => handleDelete(plan.id)}
                >
                  Delete
                </button>
              </div>

            </article>
          ))}

        </div>
      )}

    </section>
  );
}
