import { useContext } from "react";
import { CarContext } from "../context/CarContext";

function Profile() {
  return (
    <div>
      <h1>User Profile</h1>
      <p>Name: Student</p>
      <p>Role: React Developer</p>
    </div>
  );
}

export default Profile;