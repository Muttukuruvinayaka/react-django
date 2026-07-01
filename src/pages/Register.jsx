import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/user";

function Register() {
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
      await register(form);

navigate("/verify-otp", {
  state: {
    email: form.email,
    password: form.password,
  },
});
    } catch {
      alert("Register Failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className=" p-10 rounded-2xl w-100"
      >
        <h1 className="text-4xl mb-8 text-center text-cyan-400">
          Register
        </h1>

        <div className="space-y-5">
          <input
  type="email"
  name="email"
  placeholder="Email"
  onChange={handleChange}
  className="w-full p-4 rounded-xl border-2"
/>

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-4 rounded-xl  border-2"
          />

          <button className="w-full bg-cyan-500 p-4 rounded-xl">
            Register
          </button>
        </div>

        {/* <p className="mt-5 text-center">
          <Link to="/">
            Login
          </Link>
        </p> */}
      </form>
    </div>
  );
}

export default Register;