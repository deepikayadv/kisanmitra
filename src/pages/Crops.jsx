import { useState } from "react";
import { cropData } from "../data/farmData.js";
export default function Crops() {
  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("All");
  const filtered = cropData.filter((crop) => crop.name.toLowerCase().includes(search.toLowerCase()) && (season === "All" || crop.season === season));
  return <section className="page-width feature-page"><p className="eyebrow dark">FARMING GUIDE</p><h1>Crop Calendar</h1><p className="feature-description">Explore sample sowing and harvesting seasons. Actual dates vary by region and local conditions.</p><div className="filter-row"><input placeholder="Search crop..." value={search} onChange={(e) => setSearch(e.target.value)} /><select value={season} onChange={(e) => setSeason(e.target.value)}><option>All</option><option>Rabi</option><option>Kharif</option><option>Zaid</option></select></div><div className="cards-grid">{filtered.map((crop) => <article className="data-card vertical" key={crop.name}><span className="tag">{crop.season}</span><h2>{crop.name}</h2><p><strong>Sowing:</strong> {crop.sowing}</p><p><strong>Harvest:</strong> {crop.harvest}</p><p><strong>Duration:</strong> {crop.duration}</p><p><strong>Soil:</strong> {crop.soil}</p></article>)}</div>{filtered.length === 0 && <p className="empty-state">No crops match your search.</p>}</section>;
}
