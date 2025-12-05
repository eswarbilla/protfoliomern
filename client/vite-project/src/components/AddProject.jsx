import React, { useState } from "react";
import axios from "axios";

const AddProject = () => {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5004/createProject",
        {
          portfolio: user.portfolio,                // <-- linking project to portfolio
          title,
          description,
          techStack: techStack.split(",").map(t => t.trim())  // convert "React,Node" → ["React","Node"]
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Project Added Successfully!");
      console.log(response.data);
      setTitle("");
      setDescription("");
      setTechStack("");

    } catch (error) {
      console.log(error);
      alert("Failed to add project");
    }
  };

  return (
    <div className="p-5 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">Add Project</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-[350px]">

        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Tech Stack (comma separated)"
          value={techStack}
          onChange={(e)=>setTechStack(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <button type="submit" className="bg-green-600 text-white p-2 rounded">
          Add Project
        </button>
      </form>
    </div>
  );
};

export default AddProject;
