import { Movie } from "@/types/movie";

const API_KEY = process.env.OMDB_API_KEY;
const BASE = "https://www.omdbapi.com/";

// ✔ Fetch movies by keyword
async function fetchMovies(keyword: string): Promise<Movie[]> {
  const url = `${BASE}?apikey=${API_KEY}&s=${keyword}`;
  console.log("SEARCH URL =", url);

  const res = await fetch(url);
  const data = await res.json();

  return data.Search || [];
}

// ✔ Popular = Avengers
export async function getPopularMovies(): Promise<Movie[]> {
  return await fetchMovies("avengers");
}

// ✔ Top rated = Batman (demo)
export async function getTopRatedMovies(): Promise<Movie[]> {
  return await fetchMovies("batman");
}

// ✔ Fetch movie by ID (detail page)
export async function getMovieById(id: string): Promise<any> {
  const url = `${BASE}?apikey=${API_KEY}&i=${id}&plot=full`;

  console.log("DETAIL URL =", url);

  const res = await fetch(url);
  const data = await res.json();

  return data;
}
