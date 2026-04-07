import tmdb from "./tmdb";

export const IMAGE_BASE_URL = "https://media.themoviedb.org/t/p/w500/";

export const fetchNowPlayingMovies = async () => {
  const res = await tmdb.get("/movie/now_playing");
  return res.data.results;
};
export const fetchPopularMovies = async () => {
  const res = await tmdb.get("/movie/popular");
  return res.data.results;
};
export const fetchTopRatedMovies = async () => {
  const res = await tmdb.get("/movie/top_rated");
  return res.data.results;
};
export const fetchUpcomingMovies = async () => {
  const res = await tmdb.get("/movie/upcoming");
  return res.data.results;
};

// for src/pages/MediaDetails.jsx
export const fetchMediaDetails = async (mediaId, mediaType) => {
  const res = await tmdb.get(`/${mediaType}/${mediaId}`);
  return res.data;
};

// for src/pages/TVShowes.jsx
export const fetchPopularTvShowes = async () => {
  const res = await tmdb.get("/tv/popular");
  return res.data.results;
};
export const fetchOnTvTvShowes = async () => {
  const res = await tmdb.get("/tv/on_the_air");
  return res.data.results;
};
export const fetchAiringTodayTvShowes = async () => {
  const res = await tmdb.get("/tv/airing_today");
  return res.data.results;
};
export const fetchTopRatedTvShowes = async () => {
  const res = await tmdb.get("/tv/top_rated");
  return res.data.results;
};

// for src/pages/Search.jsx
export const fetchSearch = async (query) => {
  const res = await tmdb.get("/search/multi", { params: { query } });
  return res.data.results;
};
