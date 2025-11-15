"use client";

import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

export default function MovieRow({
  title,
  movies,
}: {
  title: string;
  movies: Movie[];
}) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {movies.map((movie) => (
          <MovieCard key={`${title}-${movie.imdbID}`} movie={movie} />
        ))}
      </div>
    </section>
  );
}
