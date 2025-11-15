"use client";

import { Movie } from "@/types/movie";
import Link from "next/link";
import Image from "next/image";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movie/${movie.imdbID}`} className="w-40 block">
      <div className="rounded-lg overflow-hidden">
        <Image
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          width={160}
          height={240}
          className="object-cover"
        />
      </div>

      <p className="mt-2 text-sm font-medium line-clamp-2">{movie.Title}</p>
      <p className="text-xs opacity-70">{movie.Year}</p>
    </Link>
  );
}
