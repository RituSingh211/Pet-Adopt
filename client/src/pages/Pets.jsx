import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PetCard from "../components/PetCard";
import SearchBar from "../components/SearchBar";

function Pets() {
  const [search, setSearch] = useState("");
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

const fallbackPets = [
  {
    id: 1,
    name: "Bella",
    breed: "Golden Retriever",
    age: "2 Years",
    gender: "Female",
    vaccinated: true,
    color: "Golden",
    description: "Friendly and playful family dog.",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a",
  },

  {
    id: 2,
    name: "Max",
    breed: "Persian Cat",
    age: "1 Year",
    gender: "Male",
    vaccinated: true,
    color: "White",
    description: "Calm and fluffy indoor cat.",
    location: "Noida",
    image:
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4",
  },

  {
    id: 3,
    name: "Rocky",
    breed: "German Shepherd",
    age: "3 Years",
    gender: "Male",
    vaccinated: true,
    color: "Black & Brown",
    description: "Loyal guard dog with high energy.",
    location: "Ghaziabad",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
  },

  {
    id: 4,
    name: "Luna",
    breed: "Siamese Cat",
    age: "8 Months",
    gender: "Female",
    vaccinated: false,
    color: "Cream",
    description: "Cute and affectionate kitten.",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006",
  },

  {
    id: 5,
    name: "Charlie",
    breed: "Labrador",
    age: "4 Years",
    gender: "Male",
    vaccinated: true,
    color: "Yellow",
    description: "Very friendly and loves kids.",
    location: "Pune",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e",
  },

  {
    id: 6,
    name: "Lucy",
    breed: "Beagle",
    age: "2.5 Years",
    gender: "Female",
    vaccinated: true,
    color: "Brown & White",
    description: "Active and playful companion dog.",
    location: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a",
  },

  {
    id: 7,
    name: "Simba",
    breed: "Maine Coon",
    age: "1.5 Years",
    gender: "Male",
    vaccinated: true,
    color: "Gray",
    description: "Big fluffy cat with gentle nature.",
    location: "Hyderabad",
    image:
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
  },

  {
    id: 8,
    name: "Coco",
    breed: "Pug",
    age: "2 Years",
    gender: "Female",
    vaccinated: false,
    color: "Fawn",
    description: "Small adorable pug who loves cuddles.",
    location: "Chennai",
    image:
      "https://images.unsplash.com/photo-1558788353-f76d92427f16",
  },

  {
    id: 9,
    name: "Oscar",
    breed: "Husky",
    age: "3 Years",
    gender: "Male",
    vaccinated: true,
    color: "Black & White",
    description: "Energetic husky with beautiful eyes.",
    location: "Kolkata",
    image:
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea",
  },
];

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/pets");

        if (res.data && res.data.length > 0) {
          setPets(res.data);
        } else {
          setPets(fallbackPets);
        }

        setLoading(false);
      } catch (err) {
        console.error("API ERROR:", err);
        setPets(fallbackPets);
        setLoading(false);
      }
    };

    fetchPets();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 🔥 SAFE FILTER (NO CRASH EVER)
  const filteredPets = (pets || []).filter((pet) =>
    (pet?.name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="text-center py-10">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Available Pets
        </h1>

        <p className="text-gray-600 text-lg">
          Find your perfect companion and adopt today.
        </p>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-8 py-10 items-stretch">
        {loading ? (
          <div className="col-span-full text-center text-2xl text-gray-500">
            Loading pets...
          </div>
        ) : filteredPets.length > 0 ? (
          filteredPets.map((pet) => (
            <PetCard key={pet.id || pet._id} pet={pet} />
          ))
        ) : (
          <div className="col-span-full text-center text-2xl text-gray-500">
            No pets found.
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Pets;