import { getMovieById } from "@/lib/omdb";

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const { id } = params; 

  console.log("MOVIE ID =", id);

  const movie = await getMovieById(id); 

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{movie.Title}</h1>
      <p className="mt-2">{movie.Plot}</p>
    </div>
  );
}
