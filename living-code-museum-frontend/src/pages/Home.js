import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/problems")
      .then((res) => res.json())
      .then((data) => {
        setProblems(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container page-enter">
        {loading && (
          <>
            <div className="problem-card">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-text"></div>
              <div className="skeleton skeleton-text"></div>
            </div>
          </>
        )}

        {!loading &&
          problems.map((p) => (
            <div className="problem-card slide-up" key={p._id}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <Link className="btn-link" to={`/problem/${p._id}`}>
                View Journey →
              </Link>
            </div>
          ))}

        {!loading && problems.length === 0 && (
          <p>No problems added yet.</p>
        )}
      </div>
    </>
  );
}

export default Home;
