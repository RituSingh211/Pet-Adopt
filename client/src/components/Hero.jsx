import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="bg-gradient-to-r from-orange-100 to-orange-50 py-24 px-6 md:px-16 text-center">
      
      <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight mb-6">
        Find Your Perfect <span className="text-orange-500">Pet Companion</span>
      </h1>

      <p className="text-lg md:text-2xl text-gray-600 max-w-4xl mx-auto leading-8 mb-10">
        Thousands of loving pets are waiting for a caring home. 
        Adopt a furry friend today and fill your life with happiness, 
        loyalty, and unconditional love. Every adoption saves a life 
        and creates a beautiful new beginning.
      </p>

      <div className="flex justify-center gap-5 flex-wrap">
        
        <Link to="/pets">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl text-lg shadow-lg transition duration-300">
            Explore Pets 🐾
          </button>
        </Link>

        <Link to="/register">
          <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-10 py-4 rounded-xl text-lg transition duration-300">
            Join Us
          </button>
        </Link>

      </div>
    </div>
  );
}

export default Hero;