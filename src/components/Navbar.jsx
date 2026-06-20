import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: 10, background: "#111" }}>
      
      <Link style={{ color: "white", margin: 10 }} to="/">
        Home
      </Link>

      <Link style={{ color: "white", margin: 10 }} to="/cars">
        Cars
      </Link>

      <Link style={{ color: "white", margin: 10 }} to="/about">
        About
      </Link>

      <Link style={{ color: "white", margin: 10 }} to="/contact">
        Contact
      </Link>

      {/* 🚗 NEW BOOKING LINK */}
      <Link style={{ color: "white", margin: 10 }} to="/booking">
        Booking
      </Link>

       <Link style={{ color: "white", margin: 10 }} to="/services">
  Services
</Link>

    </div>
  );
}

export default Navbar;