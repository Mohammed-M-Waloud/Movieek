import { useQuery } from "@tanstack/react-query";
import {
  fetchPopularTvShowes,
  fetchAiringTodayTvShowes,
  fetchOnTvTvShowes,
  fetchTopRatedTvShowes,
} from "../util/api";

// to call the api according to link name.
const apiCallMap = {
  airingtoday: fetchAiringTodayTvShowes,
  popular: fetchPopularTvShowes,
  ontv: fetchOnTvTvShowes,
  toprated: fetchTopRatedTvShowes,
};

const useFetchTvShowes = (linkName) => {
  return useQuery({
    queryKey: [`tvshowes-${linkName}`],
    queryFn: () => apiCallMap[linkName](),
  });
};
export default useFetchTvShowes;
