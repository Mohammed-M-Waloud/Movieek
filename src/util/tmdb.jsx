import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;

const tmdb = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: API_KEY,
  },
  params: {},
});

export default tmdb;
