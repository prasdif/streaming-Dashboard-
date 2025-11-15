import MovieRow from "@/app/components/MovieRow";
import HeroBanner from "@/app/components/HeroBanner";
import { getPopularMovies, getTopRatedMovies } from "@/lib/omdb";

export default async function HomePage() {
  const popular = await getPopularMovies();
  const topRated = await getTopRatedMovies();

  return (
    <>
      {popular.length > 0 && <HeroBanner movie={popular[0]} />}

      <MovieRow title="Popular Movies" movies={popular} />
      <MovieRow title="Top Rated" movies={topRated} />
    </>
  );
}
