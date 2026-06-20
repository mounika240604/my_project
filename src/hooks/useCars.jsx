import { useContext } from "react";
import { CarContext } from "../context/CarContext";

export default function useCars() {
  return useContext(CarContext);
}