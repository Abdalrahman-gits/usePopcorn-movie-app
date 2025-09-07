import { useState, useEffect } from "react";

const KEY = "33df4aa3";

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [isLoaded, setIsLoaded] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoaded(false);
          setErrorMsg("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal }
          );

          const data = await res.json();
          if (data.Response === "False") {
            throw new Error("The movie is not found");
          }

          setMovies(() => data.Search);
        } catch (err) {
          if (err.name === "AbortError") return;
          if (err.message === "Failed to fetch")
            setErrorMsg("Something went wrong while fetching.");
          else setErrorMsg(err.message);
        } finally {
          setIsLoaded(true);
        }
      }

      if (query.length < 3) {
        setErrorMsg("");
        setMovies([]);
        return;
      }

      fetchMovies();
      return () => controller.abort();
    },
    [query]
  );

  return { movies, isLoaded, errorMsg };
}
