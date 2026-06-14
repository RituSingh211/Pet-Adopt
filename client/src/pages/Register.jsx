import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const { username, email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          username,   // ✅ FIXED (NOT name)
          email,
          password,
        }
      );

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      alert(res.data?.msg || "Registration successful");

      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center h-[90vh]">
        <form
          className="bg-white shadow-xl p-10 rounded-xl w-[450px]"
          onSubmit={onSubmit}
        >
          <h1 className="text-3xl font-bold mb-6 text-center">
            Register
          </h1>

          <input
            type="text"
            placeholder="Full Name"
            name="username"
            value={username}
            onChange={onChange}
            className="w-full border p-3 rounded-lg mb-4"
            required
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={email}
            onChange={onChange}
            className="w-full border p-3 rounded-lg mb-4"
            required
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={password}
            onChange={onChange}
            className="w-full border p-3 rounded-lg mb-6"
            required
          />

          <button className="w-full bg-orange-500 text-white py-3 rounded-lg">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;