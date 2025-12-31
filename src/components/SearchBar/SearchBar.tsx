import styles from "./SearchBar.module.css";
import { toast } from "react-hot-toast";
import { useId } from "react";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const inputId = useId();
  const handleSubmit = (formData: FormData) => {
    const query = formData.get("query") as string;
    const searchTerm = query ? query.trim() : "";
    if (searchTerm === "") {
      toast.error("Please enter your search query.");
      return;
    }
    onSubmit(query);
  };
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a
          className={styles.link}
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit TMDB website"
        >
          {" "}
          Powered by TMDB
        </a>
        <form className={styles.form} action={handleSubmit}>
          <input
            id={inputId}
            className={styles.input}
            type="text"
            name="query"
            autoComplete="off"
            placeholder="Search movies..."
            autoFocus
            aria-label="Movie search query"
          />
          <button
            className={styles.button}
            type="submit"
            aria-label="Submit search"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
