import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5004/login", { email, password });

      console.log("Login Success:", response.data);

      // Save token + user in localStorage
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert("Login Successful!");
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Login Failed");
    }
  };

  return (
    <div className='flex flex-col items-center mt-10'>
      <h1 className='text-2xl font-bold mb-4'>Login Page</h1>

      <form onSubmit={handleSubmit} className='flex flex-col gap-2 w-[300px]'>

        <input
          type="email"
          placeholder='Email'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className='border p-2 rounded'
          required
        />

        <input
          type="password"
          placeholder='Password'
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className='border p-2 rounded'
          required
        />

        <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
          Login
        </button>

        <p>Don't have an account?</p>
        <Link to="/register" className='text-blue-600 underline'>Register</Link>

      </form>
    </div>
  );
};

export default Login;
