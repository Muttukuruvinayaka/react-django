import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {login} from "../services/user";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login( form);
      navigate("/tasks");
    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-10 rounded-2xl w-100"
      >
        <h1 className="text-4xl mb-8 text-center text-cyan-400">
          Login
        </h1>

        <div className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="email"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-4 rounded-xl bg-white"
          />

          <button className="w-full bg-cyan-500 p-4 rounded-xl">
            Login
          </button>
        </div>

        <p className="mt-5 text-center text-cyan-400">
          <Link to="/">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;