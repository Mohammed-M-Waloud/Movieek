import { useParams } from "react-router-dom";
import useFetchMovies from "../hooks/useFetchMovies";
import Loading from "../components/Loading";

import MediaCard from "../components/MediaCard";
export default function Movies() {
  const linkName = useParams().linkName;
  const { data: movies, isLoading, error } = useFetchMovies(linkName);
  if (isLoading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;

  return (
    <div className="px-4 py-2 mx-auto bg-slate-900 text-slate-50 ">
      <h1 className="text-2xl font-bold mb-10 text-center">{linkName}</h1>

      <div className="flex flex-wrap gap-5 justify-center">
        {movies.map((media) => (
          <MediaCard key={media.id} media={media} mediaType="movie" />
        ))}
      </div>
    </div>
  );
}
