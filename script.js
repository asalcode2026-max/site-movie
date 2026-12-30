import { API_TOKEN } from "./config.js";

const BASE_URL = "https://api.themoviedb.org/3";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

async function getPopularMovies() {
   const response = await fetch(
   ` ${BASE_URL}/movie/popular`,
    {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${API_TOKEN}`
        }
    }
);
    const data = await response.json();

    console.log(data);
}

getPopularMovies();

const moviesGrid = document.querySelector("#movies-grid");

const movies = Array.from({ length: 20 }, (_, index) => ({
    title:`Movie ${index + 1}`,
    genre: "Action, Adventure",
    rating: "8.5",
    poster:` pics/movie${index + 1}.jpg`
}));

moviesGrid.innerHTML = movies.map(movie => 
    `<div class="movie-card">
        <img src="${movie.poster}" alt="${movie.title}">

        <div class="movie-info">
            <h3>${movie.title}</h3>

            <p class="movie-genre">${movie.genre}</p>

            <div class="movie-bottom">
                <span class="movie-rating">★ ${movie.rating}</span>
                <button class="view-info">View Info</button>
            </div>
        </div>
    </div>`
).join("");