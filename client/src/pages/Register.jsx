import { useState } from "react";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Influencer",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex justify-center items-center h-screen">

      <div className="bg-slate-800 p-10 rounded-xl w-96">

        <h1 className="text-3xl mb-5">Register</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          onChange={handleChange}
        />

        <select
          name="role"
          className="w-full p-3 mb-4 rounded bg-slate-700"
          onChange={handleChange}
        >
          <option>Influencer</option>
          <option>Brand</option>
        </select>

        <button className="bg-pink-500 w-full py-3 rounded">
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;