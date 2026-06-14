import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function PetDetails() {
  const { id } = useParams(); // ✔ now safe

  return (
    <div>
      <Navbar />

      <div className="max-w-5xl mx-auto p-10">
        <img
          src="https://images.unsplash.com/photo-1517849845537-4d257902454a"
          alt="pet"
          className="w-full h-[500px] object-cover rounded-xl"
        />

        <h1 className="text-5xl font-bold mt-8">
          Pet ID: {id}
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Loving and friendly pet looking for a forever home.
        </p>

        <button className="mt-8 bg-orange-500 text-white px-8 py-3 rounded-lg">
          Adopt Now
        </button>
      </div>
    </div>
  );
}

export default PetDetails;