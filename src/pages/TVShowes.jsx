import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  fetchPopularTvShowes,
  fetchAiringTodayTvShowes,
  fetchOnTvTvShowes,
  fetchTopRatedTvShowes,
  IMAGE_BASE_URL,
} from "../util/api";
import Loading from "../components/Loading";
import { Link } from "react-router-dom";
export default function TVShowes() {
  const linkName = useParams().linkName;
  const [tvShows, setTvShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiCallMap = {
      airingtoday: fetchAiringTodayTvShowes,
      popular: fetchPopularTvShowes,
      ontv: fetchOnTvTvShowes,
      toprated: fetchTopRatedTvShowes,
    };

    const fetchFunc = apiCallMap[linkName];

    if (fetchFunc) {
      setLoading(true);
      fetchFunc()
        .then((res) => setTvShows(res.data.results))
        .catch((err) => setError(err))
        .finally(() => setLoading(false));
    }
  }, [linkName]);
  if (loading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;
  return (
    <div className="px-4 py-2 mx-auto bg-slate-900 text-slate-50 ">
      <h1 className="text-2xl font-bold mb-10 text-center">{linkName}</h1>

      <div className="flex flex-wrap gap-5 justify-center">
        {tvShows.map((show) => (
          <Link
            to={`/TVShowesDetails/${show.id}`}
            key={show.id}
            className=" bg-slate-800 cursor-pointer rounded-2xl max-w-45 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <div
              style={{
                backgroundImage: `url(${IMAGE_BASE_URL}${show.poster_path})`,
              }}
              className=" relative w-45 h-70 bg-cover bg-center rounded-t-2xl  "
            >
              <span className="absolute bottom-1 left-1 rounded-full bg-red-600 px-2 py-0.5 text-sm font-bold text-white">
                {show.vote_average.toFixed(1)}
              </span>
            </div>

            <div className="my-2 px-1">
              <p className="text-lg font-bold">{show.name}</p>
              <p className="text-sm ">{show.first_air_date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
