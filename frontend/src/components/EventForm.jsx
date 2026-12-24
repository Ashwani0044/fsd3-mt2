import { useState } from "react";

const initialForm = {
  title: "",
  description: "",
  category: "",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const categories = ["Workshop", "Seminar", "Hackathon", "Competition"];

export default function EventForm({ onCreate }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onCreate({
        ...form,
        eventDate: new Date(form.eventDate).toISOString(),
        maxParticipants: Number(form.maxParticipants),
      });
      setForm(initialForm);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="eyebrow">EVENT MANAGEMENT</p>
          <h2>Create an event</h2>
        </div>
        <span className="heading-icon" aria-hidden="true">＋</span>
      </div>
      <div className="form-grid">
        <label className="field full-width">
          <span>Event title</span>
          <input name="title" value={form.title} onChange={updateField} placeholder="e.g. Build your first robot" required />
        </label>
        <label className="field full-width">
          <span>Description</span>
          <textarea name="description" value={form.description} onChange={updateField} placeholder="What should attendees know?" rows="3" required />
        </label>
        <label className="field">
          <span>Category</span>
          <select name="category" value={form.category} onChange={updateField} required>
            <option value="" disabled>Select category</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Venue</span>
          <input name="venue" value={form.venue} onChange={updateField} placeholder="Building or room" required />
        </label>
        <label className="field">
          <span>Date and time</span>
          <input type="datetime-local" name="eventDate" value={form.eventDate} onChange={updateField} required />
        </label>
        <label className="field">
          <span>Participant limit</span>
          <input type="number" name="maxParticipants" value={form.maxParticipants} onChange={updateField} min="1" step="1" placeholder="e.g. 40" required />
        </label>
      </div>
      {error && <p className="feedback error" role="alert">{error}</p>}
      <button className="button primary-button" type="submit" disabled={saving}>
        {saving ? "Creating…" : "Create event"} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
