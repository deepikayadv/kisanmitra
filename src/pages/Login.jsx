import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFarmer } from "../context/FarmerContext.jsx";

const emptyForm = { name: "", phone: "", password: "", email: "", village: "", district: "", state: "", landSize: "", soilType: "", waterAvailability: "", mainCrop: "" };

export default function Login() {
  const [mode, setMode] = useState("login");
  const [phone, setPhone] = useState("9876543210");
  const [password, setPassword] = useState("farmer123");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { login, register } = useFarmer();
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();
    setError("");
    if (login(phone.trim(), password)) navigate("/profile");
    else setError("Mobile number or password is incorrect.");
  }

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleRegister(event) {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !/^[6-9][0-9]{9}$/.test(form.phone) || form.password.length < 6 || !form.village.trim() || !form.state.trim()) {
      setError("Enter your name, valid 10-digit mobile number, password (at least 6 characters), village and state.");
      return;
    }
    if (register(form)) navigate("/profile");
    else setError("This mobile number is already registered. Please log in.");
  }

  return <section className="page-width feature-page">
    <p className="eyebrow dark">KISANMITRA ACCOUNT</p><h1>Farmer Login & Registration</h1>
    <p className="feature-description">Sign in to view your farmer dashboard, or create a new farmer profile.</p>
    <div className="auth-tabs"><button className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Login</button><button className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }}>Register</button></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    {mode === "login" ? <form className="form-card" onSubmit={handleLogin}>
      <label>Mobile number<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="numeric" maxLength="10" required /></label>
      <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      <button className="primary-button" type="submit">Login to KisanMitra</button>
      <div className="demo-box"><strong>Demo accounts for evaluation</strong><p>Farmer: 9876543210 / farmer123</p><p>Admin: 9999999999 / admin123</p><button type="button" className="text-button" onClick={() => { setPhone("9876543210"); setPassword("farmer123"); }}>Fill farmer demo login</button></div>
    </form> : <form className="form-card form-grid" onSubmit={handleRegister}>
      <label>Full name<input name="name" value={form.name} onChange={handleChange} required /></label>
      <label>Mobile number<input name="phone" value={form.phone} onChange={handleChange} maxLength="10" inputMode="numeric" required /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} minLength="6" required /></label>
      <label>Email (optional)<input name="email" type="email" value={form.email} onChange={handleChange} /></label>
      <label>Village<input name="village" value={form.village} onChange={handleChange} required /></label>
      <label>District<input name="district" value={form.district} onChange={handleChange} /></label>
      <label>State<input name="state" value={form.state} onChange={handleChange} required /></label>
      <label>Land area (acres)<input name="landSize" type="number" min="0" step="0.1" value={form.landSize} onChange={handleChange} /></label>
      <label>Soil type<select name="soilType" value={form.soilType} onChange={handleChange}><option value="">Select soil</option><option>Alluvial</option><option>Black</option><option>Red</option><option>Loamy</option><option>Sandy</option></select></label>
      <label>Water source<select name="waterAvailability" value={form.waterAvailability} onChange={handleChange}><option value="">Select source</option><option>Canal</option><option>Borewell</option><option>Rainfed</option><option>Drip irrigation</option></select></label>
      <label>Main crop<input name="mainCrop" value={form.mainCrop} onChange={handleChange} /></label>
      <button className="primary-button full-span" type="submit">Create farmer account</button>
    </form>}
    <p className="small-note">This is a learning/demo login. Account details are stored in this browser using LocalStorage; it is not secure production authentication.</p>
    <Link className="text-link" to="/">← Back to Home</Link>
  </section>;
}
