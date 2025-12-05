import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UpdatePortfolio = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [bio, setBio] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  // Fetch current portfolio data
  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5004/getPortfolio/${user.portfolio}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setBio(res.data.bio || "");
        setJobTitle(res.data.jobTitle || "");
      } catch (err) {
        console.log(err);
      }
    };

    fetchPortfolio();
  }, []);

  // Update portfolio request
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `http://localhost:5004/updatePortfolio/${user.portfolio}`,
        { bio, jobTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Portfolio updated successfully!");
      navigate("/dashboard"); // redirect to home
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form 
        onSubmit={handleUpdate}
        className="bg-white shadow-lg p-8 rounded-md w-[400px]"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Update Portfolio</h2>

        <label className="font-medium">Bio</label>
        <textarea
          className="border p-2 w-full rounded-md mb-3"
          rows="3"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <label className="font-medium">Job Title</label>
        <input
          type="text"
          className="border p-2 w-full rounded-md mb-4"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdatePortfolio;
