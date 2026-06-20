import { createContext, useReducer, useEffect } from "react";
import { cars as initialCars } from "../data/cars";

export const CarContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "SET":
      return action.payload;

    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter(car => car.id !== action.payload);

    default:
      return state;
  }
};

function CarProvider({ children }) {
  const [cars, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    setTimeout(() => {
      dispatch({ type: "SET", payload: initialCars });
    }, 300);
  }, []);

  return (
    <CarContext.Provider value={{ cars, dispatch }}>
      {children}
    </CarContext.Provider>
  );
}

export default CarProvider;