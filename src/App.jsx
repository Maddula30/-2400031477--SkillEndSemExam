import React, { useState } from "react";

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    { title: "Sports Day", date: "2025-01-05", location: "College Ground" },
    { title: "Tech Fest", date: "2025-02-12", location: "Auditorium Hall" },
    { title: "Cultural Night", date: "2025-03-20", location: "Open Air Stage" }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Upcoming Events</h1>

      {events.map((event, index) => (
        <div
          key={index}
          onClick={() => setSelectedEvent(event)}
          style={{
            border: "1px solid black",
            padding: "15px",
            margin: "10px",
            cursor: "pointer",
            borderRadius: "8px",
            backgroundColor:
              selectedEvent && selectedEvent.title === event.title
                ? "#cce7ff" // highlight selected card
                : "white",
            transition: "0.3s",
            color: "black"
          }}
        >
          <h3>{event.title}</h3>
          <p>{event.date}</p>
        </div>
      ))}

      {/* MODAL */}
      {selectedEvent && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.6)", // darker overlay
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
              boxShadow: "0 0 15px rgba(0,0,0,0.3)",
              color: "black"
            }}
          >
            <h2>{selectedEvent.title}</h2>
            <p><b>Location:</b> {selectedEvent.location}</p>

            <button
              onClick={() => setSelectedEvent(null)}
              style={{
                marginTop: "15px",
                padding: "8px 12px",
                background: "#007BFF",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
