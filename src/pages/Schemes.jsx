import { useFarmer } from "../context/FarmerContext.jsx";
import { schemeData } from "../data/farmData.js";
export default function Schemes() {
  const { currentFarmer, savedSchemes, toggleSavedScheme } = useFarmer();
  const savedIds = savedSchemes.filter((item) => item.farmerId === currentFarmer?.id).map((item) => item.schemeId);
  return <section className="page-width feature-page"><p className="eyebrow dark">GOVERNMENT SUPPORT</p><h1>Government Schemes</h1><p className="feature-description">Explore selected central government agriculture schemes. Check official portals for current eligibility and application details.</p><div className="cards-grid">{schemeData.map((scheme) => <article className="data-card vertical" key={scheme.id}><span className="tag">{scheme.category}</span><h2>{scheme.name}</h2><p>{scheme.benefit}</p><div className="button-row"><button className="secondary-button" onClick={() => currentFarmer ? toggleSavedScheme(scheme.id) : window.location.assign("/login")}>{savedIds.includes(scheme.id) ? "Remove saved" : "Save scheme"}</button><a className="text-link" href={scheme.link} target="_blank" rel="noreferrer">Official website ↗</a></div></article>)}</div><p className="small-note">{currentFarmer ? `You have saved ${savedIds.length} scheme(s).` : "Log in to save schemes to your farmer account."}</p></section>;
}
