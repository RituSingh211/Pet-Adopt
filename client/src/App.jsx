import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Pets from "./pages/Pets";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddPet from "./pages/AddPet";
import PetDetails from "./pages/PetDetails";
import Adoption from "./pages/Adoption";
import AdoptionForm from "./components/adoptionform";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/pets" element={<Pets />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/addpet" element={<AddPet />} />
      
       <Route path="/adoptionform" element={<AdoptionForm />} />


        <Route path="/pets/:id" element={<PetDetails />} />
        

       

      </Routes>
    </BrowserRouter>
  );
}

export default App;