import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AdoptionForm from "../components/AdoptionForm";

function Adoption() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow flex justify-center items-center py-16 px-4">
        <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl border border-gray-100 p-8 md:p-12">
          <header className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Pet Adoption Application
            </h1>
            <p className="text-base text-gray-600 max-w-md mx-auto">
              Thank you for opening your heart. Fill out the application below to begin the adoption process. ❤️
            </p>
          </header>

          <AdoptionForm petName="Your Favorite Pet" />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Adoption;