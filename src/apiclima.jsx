import React, { useState } from "react";
import './App.css'

export default function Clima() {
  const [ciudad, setCiudad] = useState("");
  const [data, setData] = useState(null);
  const API_KEY = "65d90b7d1d07339fa2484a6e113f4677"; 

  const buscarClima = async () => {
    if (!ciudad) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`
      );
      const json = await res.json();

      if (json.cod === "404") {
        setData({ error: "Ciudad no encontrada" });
        return;
      }

      setData(json);
    } catch (error) {
      setData({ error: "Error al obtener datos" });
    }
  };

  return (
    <div style={styles.card}>
      <h2>Clima</h2>

      <input
        style={styles.input}
        type="text"
        placeholder="Ingresa una ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />

      <button style={styles.boton} onClick={buscarClima}>
        Buscar
      </button>

      <div style={{ marginTop: 20 }}>
        {data?.error && <p>{data.error}</p>}

        {data && !data.error && (
          <>
            <h3>{data.name}</h3>
            <p><strong>Temperatura:</strong> {data.main.temp}°C</p>
            <p><strong>Clima:</strong> {data.weather[0].description}</p>
            <p><strong>Humedad:</strong> {data.main.humidity}%</p>
            <p><strong>Viento:</strong> {data.wind.speed} m/s</p>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    width: 300,
    padding: 20,
    borderRadius: 15,
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    textAlign: "center",
    margin: "50px auto",
    fontFamily: "Arial"
  },
  input: {
    width: "90%",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
    marginBottom: 10
  },
  boton: {
    padding: "10px 20px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer"
  }
};