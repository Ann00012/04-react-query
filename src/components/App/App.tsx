import css from './App.module.css'
import {useState,useEffect} from 'react';
import {toast,Toaster} from 'react-hot-toast'
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import MovieModal from '../MovieModal/MovieModal';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import {type Movie} from '../../types/movie';
import { fetchMovies } from '../../services/movieService';

export default function App (){
    const [query,setQuery]=useState(()=>{
        return localStorage.getItem('storageKey') || '';
    });
    const [movie,setMovie]=useState<Movie[]>([]);
    const [isLoading,setIsLoading]=useState(false);
    const [error, setError] = useState(false);
    const [page,setPage]=useState<number>(1);
    const [selectMovie,setSelectMovie]=useState<Movie|null>(null);
    const [showBtn,setShowBtn]=useState(false);

    const handleSearch=(newQuery:string)=>{
        if(newQuery === query && movie.length > 0) return;
        setQuery(newQuery);
        setMovie([]);
        setPage(1);
        localStorage.setItem('storageKey',newQuery);

    };

    useEffect(()=>{
        if(!query) return;
        async function getMovies(){
            try{
                setIsLoading(true);
                setError(false);
                const data=await fetchMovies(query,page);
                if(data.results.length==0){
                    toast.error('No movies found for your request.');
                    return;
                }
                setMovie((prev)=>(page==1?data.results:[...prev, ...data.results]));
                setShowBtn(data.total_pages>page);
            }
            catch{
                setError(true);
                toast.error("Error fetching movies.")
            }
            finally{
                setIsLoading(false);
            }
        }
        getMovies();

    },[query,page]);

    const handleLoadMore=()=>{
        setPage((prevPage)=>prevPage+1);
    };

    return(
        <div className={css.app}>
            <SearchBar onSubmit={handleSearch}/>
            {error&&<ErrorMessage/>}
            <MovieGrid movies={movie} onSelect={setSelectMovie}/>
            {isLoading&&<Loader/>}
            {movie.length > 0 && !isLoading && showBtn && (
          <button onClick={handleLoadMore} aria-label="Load more movies">Load more</button> )}
            {selectMovie &&( <MovieModal movie={selectMovie} onClose={() => setSelectMovie(null)} />)}
                <Toaster position="top-center" />
        </div>
    )
}