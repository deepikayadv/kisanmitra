import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFarmer } from "../context/FarmerContext.jsx";

export default function Profile() {
  const { currentFarmer, updateProfile, logout, plans } = useFarmer();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...currentFarmer });
  const navigate = useNavigate();
  const myPlans = plans.filter((plan) => plan.farmerId === currentFarmer.id);
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  function save(event) { event.preventDefault(); updateProfile(form); setEditing(false); }
  function signOut() { logout(); navigate("/"); }

  return <section className="page-width feature-page">
    <p className="eyebrow dark">FARMER DASHBOARD</p><h1>Welcome, {currentFarmer.name}</h1>
    <p className="feature-description">Your saved farmer information and crop plans.</p>
    <div className="dashboard-grid">
      <div className="stat-card"><span>Land area</span><strong>{currentFarmer.landSize || "Not added"} acres</strong></div>
      <div className="stat-card"><span>Main crop</span><strong>{currentFarmer.mainCrop || "Not added"}</strong></div>
      <div className="stat-card"><span>Crop plans</span><strong>{myPlans.length}</strong></div>
    </div>
    <div className="form-card profile-card">
      <div className="section-heading"><h2>Farmer details</h2><button className="secondary-button" onClick={() => setEditing(!editing)}>{editing ? "Cancel" : "Edit profile"}</button></div>
      {editing ? <form className="form-grid" onSubmit={save}>{["name", "email", "village", "district", "state", "landSize", "soilType", "waterAvailability", "mainCrop"].map((field) => <label key={field}>{field.replace(/([A-Z])/g, " $1")}<input name={field} value={form[field] || ""} onChange={change} /></label>)}<button className="primary-button full-span">Save changes</button></form> : <div className="details-grid">{["phone", "email", "village", "district", "state", "landSize", "soilType", "waterAvailability", "mainCrop"].map((field) => <p key={field}><span>{field.replace(/([A-Z])/g, " $1")}</span><strong>{currentFarmer[field] || "—"}</strong></p>)}</div>}
    </div>
    <div className="button-row"><Link className="primary-button link-button" to="/planner">Plan a crop</Link><button className="secondary-button" onClick={signOut}>Logout</button></div>
  </section>;
}
