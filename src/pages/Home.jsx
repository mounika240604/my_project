import { useState } from "react";
import { cars } from "../data/cars";
import "./home.css";

function Home() {
  const [search, setSearch] = useState("");

  const filtered = cars.filter(car =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="netflix">

      {/* HERO */}
      <div className="hero">
        <h1>🚗 Premium Car Rental</h1>
        <p>Find & Book Luxury Cars</p>

        <input
          placeholder="Search car model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* SECTION TITLE */}
      <h2 className="title"> Popular Cars</h2>

      {/* CAR GRID */}
      <div className="grid">

        {filtered.length === 0 ? (
          <h3 style={{ color: "white" }}>No Cars Found ❌</h3>
        ) : (
          filtered.map(car => (
            <div className="card" key={car.id}>

              <h3>{car.name}</h3>
              <p className="type">{car.type}</p>

              <p className="price">₹{car.price}/day</p>

              <button>Rent Now 🚗</button>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Home;