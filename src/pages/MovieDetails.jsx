import { useEffect, useState } from "react";
import { fetchMovieDetails, IMAGE_BASE_URL } from "../util/api";
import { Link, useParams } from "react-router-dom";
import Loading from "../components/Loading";
export default function MovieDetails() {
  const { movieId } = useParams();
  const [movieDetails, setMovieDetails] = useState();
  const [loading, setLoding] = useState(true);
  const [error, setError] = useState(null);
  const listFormatter = new Intl.ListFormat("en", {
    style: "long",
    type: "conjunction",
  });
  useEffect(() => {
    fetchMovieDetails(movieId)
      .then((res) => setMovieDetails(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoding(false));
  }, [movieId]);
  if (loading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;

  return (
    <div
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.5),
            rgba(0, 0, 0, 0.5)
          ),
          url(${IMAGE_BASE_URL}${movieDetails.backdrop_path})
        `,
      }}
      className="my-2  w-full h-130 bg-cover flex items-center justify-between  px-10 "
    >
      <img
        src={`${IMAGE_BASE_URL}${movieDetails.poster_path}`}
        alt={movieDetails.title}
        className="w-75 h-113 bg-cover bg-center rounded-2xl "
      />

      <div className="w-full p-10 h-full ">
        <h1 className="text-4xl font-bold text-white">
          {movieDetails.title}
          <span className="text-3xl font-regular text-slate-300 ml-2">
            ({movieDetails.release_date.split("-")[0]})
          </span>
        </h1>

        <div className=" text-slate-100 font-semibold text-lg">
          <span>{movieDetails.release_date}</span>
          <div className="bg-slate-100 w-1.5 h-1.5  rounded-full  inline-block mx-2"></div>
          <span>
            {listFormatter.format(movieDetails.genres.map((g) => g.name))}
          </span>

          <div className="bg-slate-100 w-1.5 h-1.5  rounded-full  inline-block mx-2"></div>

          <span>
            {Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}
            m
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center">
            <div
              style={{
                background: `conic-gradient(
            #22c55e 0% ${movieDetails.vote_average.toFixed(1) * 10}%,
            #1f2937 ${movieDetails.vote_average.toFixed(1) * 10}% 100%
          )`,
              }}
              className="w-14 h-14 rounded-full flex  justify-center items-center"
            >
              <div className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold">
                {movieDetails.vote_average.toFixed(1) * 10}%
              </div>
            </div>
          </div>

          <span className="text-slate-100 font-semibold text-1xl">
            <p>User</p>
            <p>Score</p>
          </span>
        </div>
        <div>
          <span className="block text-slate-300 mt-15 ">
            {movieDetails.tagline}
          </span>
          <span className="text-slate-100 text-2xl block mt-2 font-bold">
            Overview
          </span>
          <span className="text-slate-100 font-semibold">
            {movieDetails.overview}
          </span>
        </div>
      </div>
    </div>
  );
}
