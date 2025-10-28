import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [msg, setMsg] = useState(null);
  const [movie, setMovie] = useState({ id: "" });

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://movie-backend-n5jh.onrender.com/movies/${movie.id}`);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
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
      background: "#dc3545",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "#dc3545" }}>🗑 Delete Movie</h1>
        <input
          type="number"
          style={styles.input}
          placeholder="Enter Movie ID"
          value={movie.id}
          onChange={(e) => setMovie({ ...movie, id: e.target.value })}
        />
        <button style={styles.button} onClick={handleDelete}>
          Delete Movie
        </button>
        {msg && <p>{msg}</p>}
      </div>
    </div>
  );
}

export default Delete;