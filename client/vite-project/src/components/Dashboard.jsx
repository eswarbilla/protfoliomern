import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [portfolio, setPortfolio] = useState(null);

  const fetchPortfolio = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = localStorage.getItem("token");

      if (!user?.portfolio) return setPortfolio(null);

      const res = await axios.get(
        `http://localhost:5004/getPortfolio/${user.portfolio}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPortfolio(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  // 🔥 Re-fetch when user portfolio updates (after create)
  useEffect(() => {
    fetchPortfolio();
  }, [localStorage.getItem("user")]);

  return (
    <div className="page-container">
      <div className="card w-[500px]">

        <h1 className="text-2xl font-bold text-center mb-4">Dashboard</h1>

        {!portfolio && <p className="text-center text-gray-500">No Portfolio Found. Create One.</p>}

        {portfolio && (
          <>
            <p><b>Name:</b> {portfolio.user.name}</p>
            <p><b>Bio:</b> {portfolio.bio}</p>
            <p><b>Job Title:</b> {portfolio.jobTitle}</p>

            <h3 className="font-semibold mt-3">Projects:</h3>

            {portfolio.projects.length === 0 && (
              <p className="text-sm text-gray-500">No projects yet.</p>
            )}

            {portfolio.projects.map((p) => (
              <div key={p._id} className="project-card">
                <p className="font-bold">📌 {p.title}</p>
                <p>{p.description}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
