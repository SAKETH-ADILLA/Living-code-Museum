import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import Navbar from "../components/Navbar";

function ViewJourney() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState(null);
  const [user, setUser] = useState(null);

  // 🔐 Auth state
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      if (!currentUser) navigate("/login");
    });
    return () => unsubscribe();
  }, [navigate]);

  // 📡 Fetch problem
  useEffect(() => {
    fetch(`http://localhost:5000/api/problems/${id}`)
      .then((res) => res.json())
      .then((data) => setProblem(data));
  }, [id]);

  // 🗑 Delete problem (admin only)
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this problem?")) return;

    await fetch(`http://localhost:5000/api/problems/${id}`, {
      method: "DELETE",
    });

    navigate("/home");
  };

  if (!problem) return null;

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="journey-card">
          <h2>{problem.title}</h2>
          <p>{problem.description}</p>

          {problem.failedAttempt && (
            <>
              <h3>❌ Failed Attempt</h3>
              <p>{problem.failedAttempt}</p>
            </>
          )}

          {problem.successSolution && (
            <>
              <h3>✅ Success Solution</h3>
              <p>{problem.successSolution}</p>
            </>
          )}

          {user?.email === "admin@gmail.com" && (
            <button
              className="primary-btn"
              style={{ marginTop: "20px" }}
              onClick={handleDelete}
            >
              Delete Problem
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default ViewJourney;
