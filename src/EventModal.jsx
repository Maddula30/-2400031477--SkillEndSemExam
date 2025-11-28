import React from "react";

function EventModal({ event, onClose }) {
  if (!event) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "10px",
          width: "350px",
        }}
      >
        <h2>{event.title}</h2>
        <p>Date: {event.date}</p>
        <p>{event.description}</p>

        <button onClick={onClose} style={{ marginTop: "15px" }}>
          Close
        </button>
      </div>
    </div>
  );
}

export default EventModal;
