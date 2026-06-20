import { useNavigate } from "react-router-dom";
import { cars } from "../data/cars";
import CarCard from "../components/CarCard";

function Cars() {
  const navigate = useNavigate();

  const handleBook = (id) => {
    navigate(`/cars/${id}`);
  };

  return (
    <div>
      <h1>Available Cars</h1>

      {cars.map(car => (
        <CarCard key={car.id} car={car} onBook={handleBook} />
      ))}
    </div>
  );
}

export default Cars;