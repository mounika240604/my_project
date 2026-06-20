import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    state: "",
    country: "",
    address: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (
      !form.name ||
      !form.phone ||
      !form.state ||
      !form.country ||
      !form.address
    ) {
      setError("All fields are required ❌");
      return;
    }

    if (form.phone.length < 10) {
      setError("Enter valid phone number ❌");
      return;
    }

    setError("");
    alert("Form submitted successfully ✅");

    console.log(form);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h1>Contact Form 📩</h1>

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

        <button type="submit">Submit</button>
      </form>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}
    </div>
  );
}

export default Contact;
