// src/App.js
import React, { useState } from "react";
import "./App.css";
import { FiSearch, FiRefreshCw, FiUser, FiMail, FiPhone, FiGlobe, FiMapPin, FiBriefcase } from "react-icons/fi";

/*
  👇 Component: Result Checker
  - User ID input (1..10)
  - Fetch JSONPlaceholder user by ID
  - Show a pretty result card (glass effect)
*/
export default function App() {
  // ❖ React state variables
  const [id, setId] = useState("");         // user input
  const [loading, setLoading] = useState(false); // loading indicator
  const [error, setError] = useState("");   // user-facing error message
  const [user, setUser] = useState(null);   // API result

  // ❖ Validate + Fetch
  const fetchUser = async () => {
    // guard: empty
    if (!id) {
      setError("Please enter an ID first (1-10).");
      setUser(null);
      return;
    }
    // guard: range
    const num = Number(id);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      setError("Valid IDs are 1 to 10 for this mock API.");
      setUser(null);
      return;
    }

    try {
      setError("");
      setUser(null);
      setLoading(true);

      // API call (Mock JSON API suggested in task)
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${num}`);
      if (!res.ok) throw new Error("No result found for this ID.");
      const data = await res.json();

      setUser(data);
    } catch (e) {
      setError(e.message || "Something went wrong.");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // ❖ Reset all
  const resetAll = () => {
    setId("");
    setUser(null);
    setError("");
  };

const quickIds = [1, 2, 3, 4, 5];

  return (
    <div className="page">
      {/* gradient header brand */}
      <header className="hero">
        <h1 className="brand">
          <span>Result</span> Checker
        </h1>
        <p className="tagline">Enter ID → Fetch Data → Show Output</p>
      </header>

      {/* glass card */}
      <main className="card">
        <div className="inputRow">
          <div className="inputWrap">
            <label htmlFor="id">ID (1–10)</label>
            <input
              id="id"
              type="number"
              placeholder="e.g., 1"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          <button className="primaryBtn" onClick={fetchUser} disabled={loading}>
            <FiSearch className="icon" />
            {loading ? "Fetching..." : "Check Result"}
            {/* subtle loading pulse handled by CSS on disabled */}
          </button>

          <button className="ghostBtn" onClick={resetAll} disabled={loading}>
            <FiRefreshCw className="icon" />
            Reset
          </button>
        </div>

        {/* Quick demo chips */}
        <div className="chips">
          <span>Try:</span>
          {quickIds.map((n) => (
            <button key={n} className="chip" onClick={() => setId(String(n))}>
              {n}
            </button>
          ))}
        </div>

        {/* Error toast */}
        {error && <div className="toast errorToast">{error}</div>}

        {/* Loading skeleton */}
        {loading && (
          <div className="skeleton">
            <div className="spinner" />
            <p>Contacting mock API…</p>
          </div>
        )}

        {/* Result */}
        {user && !loading && (
          <div className="resultGrid">
            <h2 className="resultTitle">Result Found ✅</h2>

            <div className="row">
              <FiUser className="rowIcon" />
              <div>
                <div className="k">Name</div>
                <div className="v">{user.name} (@{user.username})</div>
              </div>
            </div>

            <div className="row">
              <FiMail className="rowIcon" />
              <div>
                <div className="k">Email</div>
                <div className="v">{user.email}</div>
              </div>
            </div>

            <div className="row">
              <FiPhone className="rowIcon" />
              <div>
                <div className="k">Phone</div>
                <div className="v">{user.phone}</div>
              </div>
            </div>

            <div className="row">
              <FiGlobe className="rowIcon" />
              <div>
                <div className="k">Website</div>
                <div className="v">
                  <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                    {user.website}
                  </a>
                </div>
              </div>
            </div>

            <div className="row">
              <FiMapPin className="rowIcon" />
              <div>
                <div className="k">Address</div>
                <div className="v">
                  {user.address?.suite}, {user.address?.street}, {user.address?.city} – {user.address?.zipcode}{" "}
                  {user.address?.geo?.lat && user.address?.geo?.lng && (
                    <>
                      •{" "}
                      <a
                        href={`https://maps.google.com/?q=${user.address.geo.lat},${user.address.geo.lng}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        map
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="row">
              <FiBriefcase className="rowIcon" />
              <div>
                <div className="k">Company</div>
                <div className="v">
                  {user.company?.name} — <em>{user.company?.catchPhrase}</em>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <small>Built with React • Mock API: JSONPlaceholder</small>
      </footer>
    </div>
  );
}


// export default App;
