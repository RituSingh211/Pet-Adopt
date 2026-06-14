import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // token safe check
      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      alert(res.data?.message || "Login successful");

      navigate("/pets");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center h-[80vh]">
        <form
          className="bg-white shadow-xl p-10 rounded-xl w-[400px]"
          onSubmit={onSubmit}
        >
          <h1 className="text-3xl font-bold mb-6 text-center">
            Login
          </h1>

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
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;