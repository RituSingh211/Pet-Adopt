import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function AddPet() {
  const [formData, setFormData] = useState({
    name: "",
    breed: "",
    age: "",
    location: "",
    description: "",
    image: "",
  });
  const navigate = useNavigate();

  const { name, breed, age, location, description, image } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to add a pet");
      navigate("/login");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/pets", formData, {
        headers: {
          "x-auth-token": token,
        },
      });
      navigate("/pets");
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to add pet");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="max-w-3xl mx-auto p-10">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Add New Pet
        </h1>

        <form className="bg-white shadow-xl rounded-xl p-8" onSubmit={onSubmit}>
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Pet Name"
              name="name"
              value={name}
              onChange={onChange}
              className="border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              placeholder="Breed"
              name="breed"
              value={breed}
              onChange={onChange}
              className="border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              placeholder="Age"
              name="age"
              value={age}
              onChange={onChange}
              className="border p-3 rounded-lg"
              required
            />

            <input
              type="text"
              placeholder="Location"
              name="location"
              value={location}
              onChange={onChange}
              className="border p-3 rounded-lg"
              required
            />
          </div>

          <textarea
            placeholder="Pet Description"
            name="description"
            value={description}
            onChange={onChange}
            className="border p-3 rounded-lg w-full mt-5 h-32"
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            name="image"
            value={image}
            onChange={onChange}
            className="border p-3 rounded-lg w-full mt-5"
            required
          />

          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg mt-6 w-full">
            Add Pet
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPet;