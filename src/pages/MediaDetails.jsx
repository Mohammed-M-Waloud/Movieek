import { fetchMediaDetails, IMAGE_BASE_URL } from "../util/api";
import { useParams } from "react-router-dom";
import Loading from "../components/Loading";
import { useQuery } from "@tanstack/react-query";

export default function MediaDetails() {
  const { mediaId, mediaType } = useParams();
  // use list formatter to format the genres array into a comma separated string
  // like "Action, Adventure, Comedy"
  // or "Action and Adventure" if there are only two genres
  const listFormatter = new Intl.ListFormat("en", {
    style: "long",
    type: "conjunction",
  });

  const {
    data: mediaDetails,
    isLoading,
    error,
  } = useQuery({
    queryKey: [`media-${mediaId}`],
    queryFn: () => fetchMediaDetails(mediaId, mediaType),
  });

  if (isLoading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;
  return (
    <div
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.5),
            rgba(0, 0, 0, 0.5)
          ),
          url(${IMAGE_BASE_URL}${mediaDetails.backdrop_path})
        `,
      }}
      className="my-2  w-full h-130 bg-cover flex items-center justify-between  px-10 "
    >
      <img
        src={`${IMAGE_BASE_URL}${mediaDetails.poster_path}`}
        alt={mediaDetails.title}
        className="w-75 h-113 bg-cover bg-center rounded-2xl "
      />

      <div className="w-full p-10 h-full ">
        <h1 className="text-4xl font-bold text-white">
          {mediaDetails.title}
          <span className="text-3xl font-regular text-slate-300 ml-2">
            {mediaType === "movie"
              ? mediaDetails.release_date
                ? mediaDetails.release_date.split("-")[0]
                : "comming soon"
              : mediaDetails.first_air_date
                ? mediaDetails.first_air_date.split("-")[0]
                : "comming soon"}
          </span>
        </h1>

        <div className=" text-slate-100 font-semibold text-lg">
          <span>{mediaDetails.release_date}</span>
          <div className="bg-slate-100 w-1.5 h-1.5  rounded-full  inline-block mx-2"></div>
          <span>
            {listFormatter.format(mediaDetails.genres.map((g) => g.name))}
          </span>

          <div className="bg-slate-100 w-1.5 h-1.5  rounded-full  inline-block mx-2"></div>
          {/* the runtime can be either the runtime of a movie or the runtime of an episode,
          if it be for a movie, use mediaDetails.runtime, otherwise use mediaDetails.episode_run_time?.[0] 
          because the episode_run_time is an array,  using optional chaining {?.}*/}
          <span>
            {Math.floor(
              (mediaDetails.runtime ||
                mediaDetails.episode_run_time?.[0] ||
                0) / 60,
            ) === 0
              ? ""
              : `${Math.floor((mediaDetails.runtime || mediaDetails.episode_run_time?.[0] || 0) / 60)}h `}
            {(mediaDetails.runtime || mediaDetails.episode_run_time?.[0] || 0) %
              60 ===
            0
              ? ""
              : `${(mediaDetails.runtime || mediaDetails.episode_run_time?.[0] || 0) % 60}m`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-slate-900 w-16 h-16 rounded-full flex items-center justify-center">
            <div
              style={{
                background: `conic-gradient(
            #22c55e 0% ${mediaDetails.vote_average.toFixed(1) * 10}%,
            #1f2937 ${mediaDetails.vote_average.toFixed(1) * 10}% 100%
          )`,
              }}
              className="w-14 h-14 rounded-full flex  justify-center items-center"
            >
              <div className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold">
                {mediaDetails.vote_average.toFixed(1) * 10}%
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
            {mediaDetails.tagline}
          </span>
          <span className="text-slate-100 text-2xl block mt-2 font-bold">
            Overview
          </span>
          <span className="text-slate-100 font-semibold">
            {mediaDetails.overview}
          </span>
        </div>
      </div>
    </div>
  );
}
