import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>🌱 KisanMitra</strong>
          <p>Helpful farming information in one place.</p>
        </div>
        <div className="footer-links">
          <Link to="/schemes">Government Schemes</Link>
          <Link to="/crops">Crop Calendar</Link>
          <Link to="/help">Help & Support</Link>
        </div>
      </div>
      <p className="copyright">KisanMitra – Student project demonstration</p>
    </footer>
  );
}
