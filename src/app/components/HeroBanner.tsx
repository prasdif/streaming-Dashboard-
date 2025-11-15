import { Movie } from "@/types/movie";
import Image from "next/image";
import Link from "next/link";

export default function HeroBanner({ movie }: { movie: Movie }) {
  if (!movie) return null;

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "/no-image.png";

  return (
    <section className="relative h-[380px] rounded-xl overflow-hidden mb-10">
      {/* Background Poster */}
      <div className="absolute inset-0">
        <Image
          src={poster}
          alt={movie.Title}
          fill
          className="object-cover blur-md opacity-70"
          sizes="100vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Main Text */}
      <div className="relative z-10 p-8 max-w-xl">
        <h1 className="text-4xl font-bold">{movie.Title}</h1>
        <p className="mt-3 opacity-80">Released: {movie.Year}</p>

        <Link
          href={`/movie/${movie.imdbID}`}
          className="mt-6 inline-block px-4 py-2 bg-white text-black rounded-md"
        >
          View Details
        </Link>
      </div>
    </section>
  );
}
