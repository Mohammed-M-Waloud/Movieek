import { Link, useParams } from "react-router-dom";
import useFetchMovies from "../hooks/useFetchMovies";
import Loading from "../components/Loading";
import { IMAGE_BASE_URL } from "../util/api";
export default function Movies() {
  const linkName = useParams().linkName;
  const { data: movies, isLoading, error } = useFetchMovies(linkName);
  if (isLoading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;

  return (
    <div className="px-4 py-2 mx-auto bg-slate-900 text-slate-50 ">
      <h1 className="text-2xl font-bold mb-10 text-center">{linkName}</h1>

      <div className="flex flex-wrap gap-5 justify-center">
        {movies.map((m) => (
          <Link
            to={`/MovieDetails/${m.id}`}
            key={m.id}
            className=" bg-slate-800 cursor-pointer rounded-2xl max-w-45 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <div
              style={{
                backgroundImage: `url(${IMAGE_BASE_URL}${m.poster_path})`,
              }}
              className=" relative w-45 h-70 bg-cover bg-center rounded-t-2xl  "
            >
              <span className="absolute bottom-1 left-1 rounded-full bg-red-600 px-2 py-0.5 text-sm font-bold text-white">
                {m.vote_average.toFixed(1)}
              </span>
            </div>

            <div className="my-2 px-1  ">
              <p className="text-lg font-bold">{m.title}</p>
              <p className="text-sm ">{m.release_date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
