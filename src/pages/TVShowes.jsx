import { useParams } from "react-router-dom";
import useFetchTvShowes from "../hooks/useFetchTvShowes";
import Loading from "../components/Loading";
import MediaCard from "../components/MediaCard";
export default function TVShowes() {
  const linkName = useParams().linkName;
  const { data: tvShows, isLoading, error } = useFetchTvShowes(linkName);
  if (isLoading) return <Loading />;
  if (error) return <p>Error {error.message}</p>;
  return (
    <div className="px-4 py-2 mx-auto bg-slate-900 text-slate-50 ">
      <h1 className="text-2xl font-bold mb-10 text-center">{linkName}</h1>

      <div className="flex flex-wrap gap-5 justify-center">
        {tvShows.map((media) => (
          <MediaCard key={media.id} media={media} mediaType="tv" />
        ))}
      </div>
    </div>
  );
}
