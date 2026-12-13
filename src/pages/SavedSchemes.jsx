import { Link } from "react-router-dom";
import { useFarmer } from "../context/FarmerContext.jsx";
import { schemeData } from "../data/farmData.js";
export default function SavedSchemes() {
  const { currentFarmer, savedSchemes, toggleSavedScheme } = useFarmer();
  const mine = savedSchemes.filter((item) => item.farmerId === currentFarmer.id);
  const schemes = schemeData.filter((scheme) => mine.some((item) => item.schemeId === scheme.id));
  return <section className="page-width feature-page"><p className="eyebrow dark">YOUR FARMER DASHBOARD</p><h1>Saved Schemes</h1><p className="feature-description">Government schemes you have bookmarked for later reference.</p>{schemes.length ? <div className="cards-grid">{schemes.map((scheme) => <article className="data-card vertical" key={scheme.id}><span className="tag">{scheme.category}</span><h2>{scheme.name}</h2><p>{scheme.benefit}</p><div className="button-row"><a className="text-link" href={scheme.link} target="_blank" rel="noreferrer">Official website ↗</a><button className="danger-button" onClick={() => toggleSavedScheme(scheme.id)}>Remove</button></div></article>)}</div> : <div className="empty-state">You have not saved any schemes yet. <Link to="/schemes">Browse government schemes</Link>.</div>}</section>;
}
