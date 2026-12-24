import { useEffect, useState } from "react";
import { getRegistrations } from "../services/registration.service";

function formatDate(value) {
  if (!value) return "Event unavailable";
  return new Date(value).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Registrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getRegistrations()
      .then((data) => {
        if (active) setRegistrations(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return (
    <main className="page">
      <div className="page-heading">
        <div><p className="eyebrow">THE PEOPLE BEHIND IT</p><h1>Registrations<span className="heading-period">.</span></h1></div>
        <p className="page-intro">Everyone signed up, all in one place.</p>
      </div>
      {error && <p className="feedback error" role="alert">Could not load registrations: {error}</p>}
      <section className="panel registrations-panel">
        <div className="section-heading">
          <div><p className="eyebrow">ATTENDEE DIRECTORY</p><h2>Registered students <span className="count-pill">{registrations.length}</span></h2></div>
        </div>
        {loading ? <div className="empty-state">Loading registrations…</div> : registrations.length === 0 && !error ? (
          <div className="empty-state"><span className="empty-icon" aria-hidden="true">♧</span><h3>No registrations yet</h3><p>When students sign up, they’ll show up here.</p></div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead><tr><th>Student</th><th>Roll number</th><th>Department</th><th>Event</th><th>Category</th><th>Venue</th><th>Event date</th></tr></thead>
              <tbody>
                {registrations.map((registration) => {
                  const event = registration.eventId;
                  return (
                    <tr key={registration._id}>
                      <td><strong>{registration.studentName}</strong><span className="table-secondary">{registration.email}</span></td>
                      <td>{registration.rollNumber}</td>
                      <td>{registration.department}</td>
                      <td>{event?.title || "Event deleted"}</td>
                      <td>{event ? <span className="category-tag">{event.category}</span> : "—"}</td>
                      <td>{event?.venue || "—"}</td>
                      <td>{formatDate(event?.eventDate)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
