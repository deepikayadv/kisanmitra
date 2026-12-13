import { useMemo, useState } from "react";
import { mandiData } from "../data/farmData.js";
export default function Market() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("high");
  const records = useMemo(() => mandiData.filter((item) => (item.crop + " " + item.mandi + " " + item.state).toLowerCase().includes(search.toLowerCase())).sort((a, b) => sort === "high" ? b.price - a.price : a.price - b.price), [search, sort]);
  return <section className="page-width feature-page"><p className="eyebrow dark">AGRICULTURAL MARKET</p><h1>Mandi Price Comparison</h1><p className="feature-description">Compare sample crop prices across mandis. These are demonstration values, not live market quotations.</p><div className="filter-row"><input placeholder="Search crop, mandi or state..." value={search} onChange={(e) => setSearch(e.target.value)} /><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="high">Highest price first</option><option value="low">Lowest price first</option></select></div><div className="table-wrap"><table className="data-table"><thead><tr><th>Crop</th><th>Mandi</th><th>State</th><th>Price</th></tr></thead><tbody>{records.map((item) => <tr key={item.crop + item.mandi}><td>{item.crop}</td><td>{item.mandi}</td><td>{item.state}</td><td>₹{item.price.toLocaleString("en-IN")}/{"quintal"}</td></tr>)}</tbody></table></div>{records.length === 0 && <p className="empty-state">No matching mandi records.</p>}</section>;
}
