import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { fetchSearch, IMAGE_BASE_URL } from "../util/api";
import Loading from "../components/Loading";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Search() {
  const q = useQuery().get("q");
  const [movies, setMovies] = useState();
  const [tvShowes, setTvShows] = useState();
  const [people, setPeople] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    fetchSearch(q)
      .then((res) => {
        setMovies(res.data.results.filter((r) => r.media_type === "movie"));
        setTvShows(res.data.results.filter((r) => r.media_type === "tv"));
        setPeople(res.data.results.filter((r) => r.media_type === "person"));
      })
      .finally(() => setLoading(false));
  }, [q]);

  if (!q) return <p>Type something to search.</p>;
  if (loading) return <Loading />;

  return (
    <div className="px-4 py-2 mx-auto bg-slate-900 text-slate-50 ">
      <h1 className="text-2xl font-bold mb-10 text-center">
        Results for “{q}”
      </h1>

      <div className="flex flex-col">
        {movies.length > 0 && (
          <h1 className="mt-20  text-2xl font-bold mb-10 text-center ">
            Movies
          </h1>
        )}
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

        {tvShowes.length > 0 && (
          <h1 className=" mt-20 text-2xl font-bold mb-10 text-center">
            Tv Showes
          </h1>
        )}
        <div className="flex flex-wrap gap-5 justify-center">
          {tvShowes.map((m) => (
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
                <p className="text-lg font-bold">{m.name}</p>
                <p className="text-sm ">{m.first_air_date}</p>
              </div>
            </Link>
          ))}
        </div>

        {people.length > 0 && (
          <h1 className=" mt-20 text-2xl font-bold mb-10 text-center">
            Actors
          </h1>
        )}
        <div className="flex flex-wrap  gap-5 justify-center">
          {people.map((m) => (
            <Link
              to={`/ActorDetails/${m.id}`}
              key={m.id}
              className=" bg-slate-800 cursor-pointer rounded-2xl max-w-45 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
            >
              <div
                style={{
                  backgroundImage: `url(${IMAGE_BASE_URL}${m.profile_path})`,
                }}
                className=" relative w-45 h-70 bg-cover bg-center rounded-t-2xl  "
              ></div>

              <div className="my-2  px-1  ">
                <p className="text-lg font-bold">{m.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
