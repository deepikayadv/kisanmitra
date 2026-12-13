import { Link } from "react-router-dom";

const services = [
  { icon: "🌾", title: "Crop Calendar", text: "Check crop seasons, sowing time and harvest information.", to: "/crops" },
  { icon: "🗓️", title: "Crop Planner", text: "Organise your crop plan for the farming season.", to: "/planner" },
  { icon: "🧑‍🌾", title: "Crop Advisor", text: "Explore crop options using basic farm information.", to: "/recommendations" },
  { icon: "🏛️", title: "Government Schemes", text: "Read about schemes and their eligibility requirements.", to: "/schemes" },
  { icon: "₹", title: "Mandi Prices", text: "Compare sample crop prices across markets.", to: "/market" },
  { icon: "🌦️", title: "Weather", text: "Check weather information and farming advisories.", to: "/weather" },
  { icon: "📊", title: "Expenses & Profit", text: "Record farming costs and sales to estimate profit.", to: "/expenses" },
  { icon: "👨‍🌾", title: "Farmer Profile", text: "Keep your farmer and farm details in one place.", to: "/profile" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-content page-width">
          <p className="eyebrow">KISANMITRA · FARMER SUPPORT PORTAL</p>
          <h1>Farming decisions,<br />made simple.</h1>
          <p className="hero-description">
            Government schemes, crop calendar, mandi prices, weather information
            and farming guidance – all together in one place.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" to="/schemes">Explore Schemes</Link>
            <Link className="button button-outline" to="/market">Check Mandi Prices</Link>
          </div>
        </div>
      </section>

      <section className="section page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">OUR SERVICES</p>
            <h2>What you can do with KisanMitra</h2>
          </div>
          <p>Useful tools and information for everyday farming decisions.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <Link className="service-card" to={service.to} key={service.title}>
              <span className="service-icon" aria-hidden="true">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="card-link">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="info-band">
        <div className="page-width info-band-inner">
          <div>
            <p className="eyebrow dark">GET STARTED</p>
            <h2>Your farm information, organised in one place.</h2>
            <p>Create or open a demo farmer profile to explore the dashboard features.</p>
          </div>
          <Link className="button button-primary" to="/login">Open Farmer Login</Link>
        </div>
      </section>
    </>
  );
}
