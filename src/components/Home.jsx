import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [movies, setMovies] = useState([]);

  const getMovies = async () => {
    try {
      const resp = await axios.get("https://movie-backend-n5jh.onrender.com/movies");
      setMovies(resp.data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  const styles = {
    container: {
      background: "#f3f7fc",
      minHeight: "100vh",
      padding: "50px",
      textAlign: "center",
    },
    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
      margin: "15px auto",
      width: "60%",
    },
    title: { color: "#28a745", marginBottom: "30px" },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎥 My Movie Watchlist</h1>

      {movies.length > 0 ? (
        movies.map((m) => (
          <div key={m.id} style={styles.card}>
            <h2>{m.movieName}</h2>
            <p>
              <strong>Genre:</strong> {m.genre} <br />
              <strong>Year:</strong> {m.year} <br />
              <strong>Status:</strong>{" "}
              <span style={{ color: m.status === "Watched" ? "green" : "orange" }}>
                {m.status}
              </span>
            </p>
          </div>
        ))
      ) : (
        <h3>No movies in watchlist</h3>
      )}
    </div>
  );
}

export default Home;