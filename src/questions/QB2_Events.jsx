// EventCard component — displays one event
function EventCard({ event }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '12px', background: '#f9f9f9' }}>
      <h3>{event.eventName}</h3>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Description:</strong> {event.description}</p>
      <p><strong>Total Events:</strong> {event.totalEvents}</p>
    </div>
  );
}

// EventList component — receives array as props
function EventList(props) {
  return (
    <div>
      <h2>🎓 Events @ IMCC</h2>
      {props.events.map((event, index) => (
        <EventCard key={index} event={event} />
      ))}
    </div>
  );
}

// Main component with events data
function QB2_Events() {
  const eventsArray = [
    {
      eventName: 'Tech Fest 2026',
      date: '15-Jan-2026',
      description: 'Annual technology festival featuring robotics, AI, and coding competitions.',
      totalEvents: 12,
    },
    {
      eventName: 'Cultural Day',
      date: '25-Feb-2026',
      description: 'A celebration of art, music, dance, and cultural heritage of India.',
      totalEvents: 8,
    },
    {
      eventName: 'Sports Meet',
      date: '10-Mar-2026',
      description: 'Inter-college sports competition including cricket, football, and athletics.',
      totalEvents: 15,
    },
    {
      eventName: 'Hackathon 3.0',
      date: '05-Apr-2026',
      description: '24-hour hackathon where students build innovative solutions for real-world problems.',
      totalEvents: 5,
    },
  ];

  return (
    <div>
      <EventList events={eventsArray} />
    </div>
  );
}

export default QB2_Events;
