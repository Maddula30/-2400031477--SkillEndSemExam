import React from "react";

function EventCard({ event, onClick }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        cursor: "pointer",
        borderRadius: "8px",
      }}
      onClick={onClick}
    >
      <h3>{event.title}</h3>
      <p>{event.date}</p>
    </div>
  );
}

export default EventCard;
