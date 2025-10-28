import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState(null);
  const [movie, setMovie] = useState({
    id: "",
    movieName: "",
    genre: "",
    year: "",
    status: "",
  });

  const handleAdd = async () => {
    try {
      const resp = await axios.post("https://movie-backend-n5jh.onrender.com/movies", movie);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
      console.error(e);
    }
  };

  const styles = {
    container: {
      background: "#f3f7fc",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      background: "#fff",
      padding: "40px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      width: "400px",
      textAlign: "center",
    },
    input: {
      width: "90%",
      margin: "8px 0",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px",
    },
    button: {
      marginTop: "15px",
      padding: "10px 20px",
      border: "none",
      borderRadius: "8px",
      background: "#007bff",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "#007bff" }}>🎬 Add New Movie</h1>
        <input
          type="number"
          style={styles.input}
          placeholder="Movie ID"
          value={movie.id}
          onChange={(e) => setMovie({ ...movie, id: e.target.value })}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Movie Name"
          value={movie.movieName}
          onChange={(e) => setMovie({ ...movie, movieName: e.target.value })}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Genre"
          value={movie.genre}
          onChange={(e) => setMovie({ ...movie, genre: e.target.value })}
        />
        <input
          type="number"
          style={styles.input}
          placeholder="Year"
          value={movie.year}
          onChange={(e) => setMovie({ ...movie, year: e.target.value })}
        />
        <input
          type="text"
          style={styles.input}
          placeholder="Status (Watched / Pending)"
          value={movie.status}
          onChange={(e) => setMovie({ ...movie, status: e.target.value })}
        />
        <button style={styles.button} onClick={handleAdd}>
          ➕ Add Movie
        </button>
        {msg && <p>{msg}</p>}
      </div>
    </div>
  );
}

export default Add;