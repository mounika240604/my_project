import { useState } from "react";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    state: "",
    country: "",
    address: "",
    pickupDate: "",
    returnDate: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.phone ||
      !form.state ||
      !form.country ||
      !form.address ||
      !form.pickupDate ||
      !form.returnDate
    ) {
      setError("All fields are required ❌");
      return;
    }

    setError("");
    alert("🚗 Booking Confirmed Successfully!");
    console.log(form);
  };

  return (
    <div style={{
      maxWidth: "450px",
      margin: "auto",
      padding: "20px",
      border: "1px solid gray",
      borderRadius: "10px"
    }}>
      <h1>Car Booking 🚗</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="state"
          placeholder="State"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="country"
          placeholder="Country"
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />
        <br /><br />

        <label>Pickup Date</label>
        <input
          type="date"
          name="pickupDate"
          onChange={handleChange}
        />
        <br /><br />

        <label>Return Date</label>
        <input
          type="date"
          name="returnDate"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          Confirm Booking 🚗
        </button>
      </form>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}
    </div>
  );
}

export default Booking;