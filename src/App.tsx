import { useEffect, useState } from "react";
import type { Character } from "./types/Character";
import { CharacterList } from "./components/CharacterList";

export const App = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [nextPage, setNextPage] = useState<string | null>(
    "https://swapi.dev/api/people/"
  );

  const fetchCharacters = async (url: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Error al obtener datos");
      }

      const data = await response.json();

      setCharacters((prev) => [...prev, ...data.results]);

      setNextPage(data.next);
    } catch (err) {
      setError("Ha ocurrido un error al cargar los personajes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (nextPage) {
      fetchCharacters(nextPage);
    }
  }, []);

  return (
    <div>
      <h1>Personajes Star Wars</h1>

      {loading && <p>Cargando...</p>}

      {error && <p>{error}</p>}

      <CharacterList characters={characters} />

      {nextPage && !loading && (
        <div className="buttonContainer">
          <button onClick={() => fetchCharacters(nextPage)}>
          Siguiente Página
          </button>
        </div>
      )}
      
    </div>
  );
};
