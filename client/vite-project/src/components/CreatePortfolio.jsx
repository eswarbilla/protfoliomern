import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePortfolio = () => {
  const navigate = useNavigate();

  const [bio, setBio] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!token || !user) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5004/createPortfolio",
        {
          user: user._id,
          bio,
          jobTitle,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 🔥 Save portfolio id into user
      const updatedUser = { ...user, portfolio: response.data._id };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("Portfolio Created Successfully ✔");

      // 🔥 Redirect to dashboard immediately
      navigate("/dashboard", { replace: true });

    } catch (error) {
      console.log(error);
      alert("Portfolio already exists or server error");
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h2 className="text-xl font-bold mb-4 text-center">Create Portfolio</h2>

        <form onSubmit={handleCreate}>

          <label>Bio</label>
          <textarea
            className="input-box h-24"
            placeholder="Write about yourself..."
            onChange={(e) => setBio(e.target.value)}
            required
          ></textarea>

          <label>Job Title</label>
          <input
            type="text"
            className="input-box"
            placeholder="Full Stack Developer"
            onChange={(e) => setJobTitle(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary mt-3">
            Create Portfolio
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePortfolio;
