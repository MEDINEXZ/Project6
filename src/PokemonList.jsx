import React, { useEffect, useState } from "react";

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=20";

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPokemon() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL, { signal: controller.signal });

        if (!res.ok) {
          throw new Error("Помилка при завантаженні даних");
        }

        const data = await res.json();
        setPokemon(data.results);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();

    return () => controller.abort();
  }, []);

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        maxWidth: "400px",
      }}
    >
      <h2>Список покемонів (PokéAPI)</h2>

      {loading && <p>Завантаження...</p>}

      {error && (
        <p style={{ color: "red" }}>
          Помилка: {error}
        </p>
      )}

      {!loading && !error && (
        <ol style={{ textAlign: "left", paddingLeft: "20px" }}>
          {pokemon.map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default PokemonList;