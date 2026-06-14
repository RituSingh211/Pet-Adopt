import { useState } from "react";

function PetCard({ pet }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      {/* Pet Image */}
      <div className="w-full h-64 overflow-hidden">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-full object-cover object-center hover:scale-105 transition duration-300"
        />
      </div>

      {/* Basic Info */}
      <div className="p-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {pet.name}
        </h2>

        <p className="text-gray-600 mt-1">
          Breed: {pet.breed}
        </p>

        <p className="text-gray-500 text-sm">
          Location: {pet.location}
        </p>

        <p className="text-gray-700 mt-1">
          Gender: {pet.gender}
        </p>

        {/* Button */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
        >
          {showDetails ? "Hide Details" : "More Details"}
        </button>

        {/* Hidden Details */}
        {showDetails && (
          <div className="mt-4 border-t pt-4 space-y-2 text-gray-700">
            <p><span className="font-semibold">Age:</span> {pet.age}</p>

            <p>
              <span className="font-semibold">Vaccinated:</span>{" "}
              {pet.vaccinated ? "Yes" : "No"}
            </p>

            <p>
              <span className="font-semibold">Color:</span> {pet.color}
            </p>

            <p>
              <span className="font-semibold">Description:</span>{" "}
              {pet.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PetCard;