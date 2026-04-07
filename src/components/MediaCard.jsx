import { Link } from "react-router-dom";
import { IMAGE_BASE_URL } from "../util/api";
export default function MediaCard({ media, mediaType }) {
  return (
    <Link
      to={"/MediaDetails/" + mediaType + "/" + media.id}
      key={media.id}
      className=" bg-slate-800 cursor-pointer rounded-2xl max-w-45 shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
    >
      <div
        style={{
          backgroundImage: `url(${IMAGE_BASE_URL}${media.poster_path})`,
        }}
        className=" relative w-45 h-70 bg-cover bg-center rounded-t-2xl  "
      >
        <span className="absolute bottom-1 left-1 rounded-full bg-red-600 px-2 py-0.5 text-sm font-bold text-white">
          {media.vote_average.toFixed(1)}
        </span>
      </div>
      {/* Use "||" because the variables are different between movies and TV shows */}
      <div className="my-2 px-1  ">
        <p className="text-lg font-bold">{media.title || media.name}</p>
        <p className="text-sm ">{media.release_date || media.first_air_date}</p>
      </div>
    </Link>
  );
}
