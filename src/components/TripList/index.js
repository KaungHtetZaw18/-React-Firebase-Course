import React, { useState } from "react";
import useFetch from "../../hooks/useFetch";
import "./index.css";

export default function TripList() {
  let [url, setUrl] = useState("http://localhost:3001/trips");
  let { data: trips, loading, error } = useFetch(url, { type: "GET" });
  return (
    <div className="container">
      {error && <p>{error}</p>}
      {!error && (
        <div className="flex-container">
          <h1>Ready to go?</h1>
          {loading && <p>Loading Trips</p>}
          <div>
            <button onClick={() => setUrl("http://localhost:3001/trips")}>
              all
            </button>
            <button
              onClick={() =>
                setUrl("http://localhost:3001/trips?location=Myanmar")
              }
            >
              Trips in Myanmar
            </button>
          </div>
          <ul className="trips-list">
            {trips &&
              trips.map((trip) => (
                <li key={trip.id} className="trip">
                  <h3>{trip.name}</h3>
                  <p>Price - {trip.price}</p>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
