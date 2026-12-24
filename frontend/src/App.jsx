import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";
import RegistrationForm from "./components/RegistrationForm";

function NotFound() {
  return <main className="page not-found"><p className="eyebrow">404 · NOT FOUND</p><h1>This page wandered off.</h1><a className="text-link" href="/">Back to dashboard ↗</a></main>;
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/events" element={<Events />} />
        <Route path="/register" element={<main className="page"><div className="page-heading"><div><p className="eyebrow">SAVE YOUR SPOT</p><h1>Join the fun<span className="heading-period">.</span></h1></div></div><RegistrationForm /></main>} />
        <Route path="/registrations" element={<Registrations />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer">
        <span>Made for campus, with <span className="footer-heart">♥</span></span>
        <span>Name: <strong>Ashwani</strong><span className="footer-divider">·</span> Roll Number: <strong>&lt;YOUR_ROLL_NUMBER&gt;</strong></span>
      </footer>
    </div>
  );
}
