import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { createRegistration } from "../services/registration.service";

const initialForm = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: "",
};

export default function RegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [eventError, setEventError] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    getEvents()
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch((error) => {
        if (active) setEventError(error.message);
      })
      .finally(() => {
        if (active) setLoadingEvents(false);
      });
    return () => { active = false; };
  }, []);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      await createRegistration(form);
      setForm(initialForm);
      setFeedback({ type: "success", text: "You’re registered! Your place at the event is confirmed." });
    } catch (error) {
      setFeedback({ type: "error", text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel registration-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">YOUR NEXT CAMPUS MOMENT</p>
          <h2>Student registration</h2>
          <p className="muted">Fill in your details and choose an event to join.</p>
        </div>
        <span className="heading-icon" aria-hidden="true">↗</span>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>Full name</span>
          <input name="studentName" value={form.studentName} onChange={updateField} autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="field">
          <span>Roll number</span>
          <input name="rollNumber" value={form.rollNumber} onChange={updateField} placeholder="e.g. CSE14001" required />
        </label>
        <label className="field">
          <span>Email address</span>
          <input type="email" name="email" value={form.email} onChange={updateField} autoComplete="email" placeholder="you@college.edu" required />
        </label>
        <label className="field">
          <span>Department</span>
          <input name="department" value={form.department} onChange={updateField} placeholder="e.g. Computer Science" required />
        </label>
        <label className="field full-width">
          <span>Choose an event</span>
          <select name="eventId" value={form.eventId} onChange={updateField} required disabled={loadingEvents || !!eventError || events.length === 0}>
            <option value="" disabled>
              {loadingEvents ? "Loading available events…" : eventError ? "Events could not be loaded" : events.length ? "Select an event" : "No events available"}
            </option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>
                {event.title} · {new Date(event.eventDate).toLocaleDateString()} · {event.venue}
              </option>
            ))}
          </select>
        </label>
      </div>
      {eventError && <p className="feedback error" role="alert">Could not load events: {eventError}</p>}
      {!loadingEvents && !eventError && events.length === 0 && <p className="feedback">There are no events to register for right now.</p>}
      {feedback && <p className={`feedback ${feedback.type}`} role={feedback.type === "error" ? "alert" : "status"}>{feedback.text}</p>}
      <button className="button primary-button" type="submit" disabled={saving || loadingEvents || events.length === 0 || !!eventError}>
        {saving ? "Submitting…" : "Confirm registration"} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
