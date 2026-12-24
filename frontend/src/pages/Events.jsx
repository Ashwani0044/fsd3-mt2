import { useCallback, useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import { createEvent, deleteEvent, getEvents } from "../services/event.service";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadEvents = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(search, { signal });
      setEvents(data);
    } catch (requestError) {
      if (requestError.name !== "AbortError") setError(requestError.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    loadEvents(controller.signal);
    return () => controller.abort();
  }, [loadEvents]);

  async function handleCreate(eventData) {
    await createEvent(eventData);
    setNotice("Event created successfully.");
    await loadEvents();
  }

  async function handleDelete(event) {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    setNotice("");
    try {
      await deleteEvent(event._id);
      setNotice("Event deleted successfully.");
      await loadEvents();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <main className="page">
      <div className="page-heading">
        <div><p className="eyebrow">THE CAMPUS CALENDAR</p><h1>Manage events<span className="heading-period">.</span></h1></div>
        <p className="page-intro">Create something worth showing up for.</p>
      </div>
      <EventForm onCreate={handleCreate} />
      {notice && <p className="feedback success" role="status">{notice}</p>}
      <section className="events-section">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT’S HAPPENING</p><h2>All events <span className="count-pill">{events.length}</span></h2></div>
          <label className="search-field">
            <span className="visually-hidden">Search events by title</span>
            <span aria-hidden="true">⌕</span>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title…" />
          </label>
        </div>
        <EventList events={events} loading={loading} error={error} onDelete={handleDelete} />
      </section>
    </main>
  );
}
