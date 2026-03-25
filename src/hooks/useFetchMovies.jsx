import { useQuery } from "@tanstack/react-query";
import {
  fetchPopularMovies,
  fetchNowPlayingMovies,
  fetchTopRatedMovies,
  fetchUpcomingMovies,
} from "../util/api";

// to call the api according to link name.
const apiCallMap = {
  nowplaying: fetchNowPlayingMovies,
  popular: fetchPopularMovies,
  toprated: fetchTopRatedMovies,
  upcoming: fetchUpcomingMovies,
};

const useFetchMovies = (linkName) => {
  return useQuery({
    queryKey: [`movies-${linkName}`],
    queryFn: () => apiCallMap[linkName](),
  });
};
export default useFetchMovies;
