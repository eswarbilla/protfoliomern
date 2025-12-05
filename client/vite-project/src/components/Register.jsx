import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5004/register", {
        name,
        email,
        password,
      });

      console.log("Registration Success:", response.data);
      alert("Registration successful! Please login.");
      navigate("/login");

    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
      alert(error.response?.data || "Something went wrong");
    }
  };

  return (
    <div className='flex flex-col items-center mt-10'>
      <h1 className='font-bold text-2xl mb-4'>Register Page</h1>

      <form onSubmit={handleRegister} className='flex flex-col gap-2 w-[300px]'>

        <input 
          type="text" 
          placeholder='Name'
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className='border p-2 rounded' required 
        />

        <input 
          type="email" 
          placeholder='Email'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className='border p-2 rounded' required 
        />

        <input 
          type="password" 
          placeholder='Password'
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className='border p-2 rounded' required 
        />

        <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
          Register
        </button>

        <p>Already have an account?</p>
        <Link to="/login" className='text-blue-600 underline'>
          Login
        </Link>
        
      </form>
    </div>
  );
};

export default Register;
