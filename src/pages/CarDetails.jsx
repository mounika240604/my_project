import { useParams, useNavigate } from "react-router-dom";
import { cars } from "../data/cars";

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const car = cars.find(c => c.id === Number(id));

  if (!car) return <h2>Car Not Found</h2>;

  return (
    <div>
      <h1>{car.name}</h1>
      <p>{car.desc}</p>
      <p>Type: {car.type}</p>
      <p>Price: ₹{car.price}/day</p>

      <button onClick={() => navigate("/booking")}>
        Confirm Booking
      </button>
    </div>
  );
}

export default CarDetails;