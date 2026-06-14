import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      {/* Why Adopt Section */}
      <div className="bg-white py-20 px-6 md:px-16 text-center">
        
        <h2 className="text-5xl font-extrabold text-gray-800 mb-8">
          Give a Pet a Second Chance ❤️
        </h2>

        <p className="max-w-4xl mx-auto text-lg md:text-xl text-gray-600 leading-9">
          Every year, thousands of innocent animals are left homeless and alone, 
          waiting for someone to care for them. Adopting a pet is not just about 
          bringing an animal home — it’s about saving a life and creating a bond 
          filled with unconditional love, trust, and happiness.
          <br /><br />
          Pets become family. They bring joy during difficult times, endless 
          companionship, and memories that last forever. By choosing adoption, 
          you help reduce animal homelessness and support a kinder, more 
          compassionate world.
          <br /><br />
          Open your heart to a furry friend today and experience the pure love 
          only a pet can give.
        </p>

        <Link to="/pets">
          <button className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl text-lg shadow-lg transition duration-300">
            Start Adopting 🐾
          </button>
        </Link>

      </div>

      <Footer />
    </div>
  );
}

export default Home;