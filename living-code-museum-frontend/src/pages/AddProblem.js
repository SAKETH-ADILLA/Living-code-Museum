import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import Navbar from "../components/Navbar";

function AddProblem() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    failedAttempt: "",
    successSolution: "",
  });

  // 🔐 Check logged-in user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser || currentUser.email !== "admin@gmail.com") {
        navigate("/home");
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/problems", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    navigate("/home");
  };

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="container">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2>Add Problem</h2>

          <input
            name="title"
            placeholder="Problem Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Problem Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <textarea
            name="failedAttempt"
            placeholder="Failed Attempt"
            value={form.failedAttempt}
            onChange={handleChange}
          />

          <textarea
            name="successSolution"
            placeholder="Success Solution"
            value={form.successSolution}
            onChange={handleChange}
          />

          <button className="primary-btn" type="submit">
            Save Problem
          </button>
        </form>
      </div>
    </>
  );
}

export default AddProblem;
