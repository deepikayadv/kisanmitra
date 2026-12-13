import { useState } from "react";
import { cropData } from "../data/farmData.js";
export default function Recommendations() {
  const [soil, setSoil] = useState("Alluvial");
  const [season, setSeason] = useState("Rabi");
  const [water, setWater] = useState("Available");
  const [submitted, setSubmitted] = useState(false);
  const suggested = cropData.filter((crop) => crop.season === season && (soil !== "Black" || crop.name === "Cotton" || crop.name === "Soybean"));
  return <section className="page-width feature-page"><p className="eyebrow dark">FARMING GUIDE</p><h1>Crop Advisory</h1><p className="feature-description">Select your conditions to see a simple educational crop shortlist. Confirm decisions with local agricultural experts.</p><form className="form-card form-grid" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}><label>Soil type<select value={soil} onChange={(e) => setSoil(e.target.value)}><option>Alluvial</option><option>Black</option><option>Red</option><option>Loamy</option><option>Sandy</option></select></label><label>Season<select value={season} onChange={(e) => setSeason(e.target.value)}><option>Rabi</option><option>Kharif</option><option>Zaid</option></select></label><label>Water availability<select value={water} onChange={(e) => setWater(e.target.value)}><option>Available</option><option>Limited</option><option>Rainfed</option></select></label><button className="primary-button full-span">Find suitable crops</button></form>{submitted && <div className="form-card"><h2>Suggested crops for your selection</h2><div className="tag-list">{suggested.length ? suggested.map((crop) => <span className="tag" key={crop.name}>{crop.name}</span>) : <p>No sample crop matches this combination. Try another season.</p>}</div><p className="small-note">Water availability selected: {water}. This is a basic rule-based demonstration, not professional agronomic advice.</p></div>}</section>;
}
