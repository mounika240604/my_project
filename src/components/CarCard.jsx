function CarCard({ car, onBook }) {
  return (
    <div style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
      <h2>{car.name}</h2>
      <p>Type: {car.type}</p>
      <p>Price: ₹{car.price}/day</p>

      <button onClick={() => onBook(car.id)}>
        Book Now
      </button>
    </div>
  );
}

export default CarCard;