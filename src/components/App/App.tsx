import css from "./App.module.css";
import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import { type Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";

export default function App() {
  const [query, setQuery] = useState(() => {
    return localStorage.getItem("storageKey") || "";
  });
  const [page, setPage] = useState<number>(1);
  const [selectMovie, setSelectMovie] = useState<Movie | null>(null);
  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== "",
    placeholderData: keepPreviousData,
  });

  const movies = data?.results ?? [];
  const totalPages = data?.total_pages ?? 0;
  const isNotFound = isSuccess && query !== "" && movies.length === 0;
  const handleSearch = (newQuery: string) => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
    localStorage.setItem("storageKey", newQuery);
  };
  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {isError && <ErrorMessage />}
      {isLoading && <Loader />}
      {isNotFound && (
        <p className={css.notFound}>
          No movies found for "{query}". Try another search!
        </p>
      )}
      {isSuccess && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      <MovieGrid movies={movies} onSelect={setSelectMovie} />
      {selectMovie && (
        <MovieModal movie={selectMovie} onClose={() => setSelectMovie(null)} />
      )}
      <Toaster position="top-center" />
    </div>
  );
}
