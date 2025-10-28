import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [msg, setMsg] = useState(null);
  const [movie, setMovie] = useState({
    id: "",
    movieName: "",
    genre: "",
    year: "",
    status: "",
  });

  const handleUpdate = async () => {
    try {
      const resp = await axios.put(`https://movie-backend-n5jh.onrender.com/movies/${movie.id}`, {
        movieName: movie.movieName,
        genre: movie.genre,
        year: movie.year,
        status: movie.status,
      });
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  const styles = {
    ...commonStyles,
    button: { ...commonStyles.button, background: "#ff9800" },
  };

  return (
    <div style={commonStyles.container}>
      <div style={commonStyles.card}>
        <h1 style={{ color: "#ff9800" }}>🔧 Update Movie</h1>
        <input
          type="number"
          style={commonStyles.input}
          placeholder="Movie ID"
          value={movie.id}
          onChange={(e) => setMovie({ ...movie, id: e.target.value })}
        />
        <input
          type="text"
          style={commonStyles.input}
          placeholder="Movie Name"
          value={movie.movieName}
          onChange={(e) => setMovie({ ...movie, movieName: e.target.value })}
        />
        <input
          type="text"
          style={commonStyles.input}
          placeholder="Genre"
          value={movie.genre}
          onChange={(e) => setMovie({ ...movie, genre: e.target.value })}
        />
        <input
          type="number"
          style={commonStyles.input}
          placeholder="Year"
          value={movie.year}
          onChange={(e) => setMovie({ ...movie, year: e.target.value })}
        />
        <input
          type="text"
          style={commonStyles.input}
          placeholder="Status"
          value={movie.status}
          onChange={(e) => setMovie({ ...movie, status: e.target.value })}
        />
        <button style={styles.button} onClick={handleUpdate}>
          Update Movie
        </button>
        {msg && <p>{msg}</p>}
      </div>
    </div>
  );
}

const commonStyles = {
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

export default Update;