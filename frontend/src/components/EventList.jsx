function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventList({ events, loading, error, onDelete }) {
  if (loading) return <div className="panel empty-state">Loading events…</div>;
  if (error) return <div className="panel feedback error" role="alert">{error}</div>;
  if (!events.length) {
    return (
      <div className="panel empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h3>No events found</h3>
        <p>Create an event or try another search.</p>
      </div>
    );
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <article className="panel event-card" key={event._id}>
          <div className="event-card-top">
            <span className={`category-tag category-${event.category.toLowerCase()}`}>{event.category}</span>
            <button className="icon-button delete-button" type="button" onClick={() => onDelete(event)} aria-label={`Delete ${event.title}`} title="Delete event">×</button>
          </div>
          <h3>{event.title}</h3>
          <p className="event-description">{event.description}</p>
          <div className="event-meta">
            <span><span aria-hidden="true">◷</span> {formatDate(event.eventDate)}</span>
            <span><span aria-hidden="true">⌖</span> {event.venue}</span>
            <span><span aria-hidden="true">♧</span> Up to {event.maxParticipants} participants</span>
          </div>
        </article>
      ))}
    </div>
  );
}
