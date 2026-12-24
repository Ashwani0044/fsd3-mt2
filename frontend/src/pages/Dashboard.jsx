import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

export default function Dashboard() {
  const [counts, setCounts] = useState({ events: null, registrations: null });
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getEvents(), getRegistrations()])
      .then(([events, registrations]) => {
        if (active) setCounts({ events: events.length, registrations: registrations.length });
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => { active = false; };
  }, []);

  return (
    <main className="page dashboard-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">YOUR CAMPUS, IN MOTION</p>
          <h1>Make room for<br /><span>what’s next.</span></h1>
          <p className="hero-description">Discover what’s happening on campus. Find your people, learn something new, and make it count.</p>
          <Link className="button primary-button" to="/events">Explore events <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="hero-spark">✳</div>
          <div className="hero-note">GOOD<br />THINGS<br /><em>HAPPEN</em><br />HERE.</div>
          <span className="art-dot dot-one"></span><span className="art-dot dot-two"></span>
        </div>
      </section>

      {error && <p className="feedback error" role="alert">Could not load dashboard totals: {error}</p>}
      <section className="stats-grid" aria-label="Campus event totals">
        <article className="panel stat-card">
          <div className="stat-label"><span className="stat-icon violet">✳</span> Total events</div>
          <p className="stat-number">{counts.events ?? "—"}</p>
          <Link to="/events" className="text-link">Manage your events <span aria-hidden="true">↗</span></Link>
        </article>
        <article className="panel stat-card">
          <div className="stat-label"><span className="stat-icon lime">♧</span> Registrations</div>
          <p className="stat-number">{counts.registrations ?? "—"}</p>
          <Link to="/registrations" className="text-link">Meet the attendees <span aria-hidden="true">↗</span></Link>
        </article>
        <article className="panel stat-card stat-cta">
          <div>
            <p className="eyebrow">READY WHEN YOU ARE</p>
            <h2>Find your next<br />favourite thing.</h2>
          </div>
          <Link className="round-link" to="/register" aria-label="Register for an event">↗</Link>
        </article>
      </section>
    </main>
  );
}
