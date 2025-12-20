import axios from 'axios';
import {type Movie} from '../../../types/movie';

interface MovieServiceProps{
    results:Movie[];
    page: number;
    total_pages: number;
    total_results: number;
}
const ACCESS_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const BASE_URL = 'https://api.themoviedb.org/3/search/movie';
export const fetchMovies = async (query: string, page: number = 1): Promise<MovieServiceProps> => {
  const response = await axios.get<MovieServiceProps>(BASE_URL, {
    params: {
      query: query,
      include_adult: false,
      language: 'en-US', 
      page: page,
    },
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      Accept: 'application/json',
    },
  });
  return response.data;
};