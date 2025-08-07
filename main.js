const API_KEY = "d886d742";
const API_BASE_URL = 'https://www.omdbapi.com/';

let searchBtn = document.querySelector(".go-btn");


const form = document.querySelector("form");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const filmName = document.querySelector("#title").value.trim();
    const loadingElem = document.querySelector(".loading");
    loadingElem.classList.remove("hidden");

    try {
        const data = await fetchFilm(filmName);
        loadingElem.classList.add("hidden");

        if (data.Response === "False") {
            errorRender({ message: data.Error });
        } else {
            renderFilm(data)
            
            console.log("Информация о фильме:", data);
            
        }
    } catch (error) {
        loadingElem.classList.add("hidden");
        errorRender({ message: "Помилка з'єднання з сервером" });
    }
});

async function fetchFilm(filmName) {
    const filmYear = document.querySelector("#year").value.trim(); 

    let url = `${API_BASE_URL}?t=${encodeURIComponent(filmName)}&apikey=${API_KEY}`;

    if (filmYear) {
        url += `&y=${encodeURIComponent(filmYear)}`; 
    }

    const res = await fetch(url);
    return await res.json();
}


function errorRender(data) {
    const errorElem = document.querySelector(".error");
    errorElem.innerText = data.message;
    errorElem.classList.remove("hidden");

    setTimeout(() => {
        errorElem.classList.add("hidden");
    }, 5000);
}


function renderFilm (data) {
    document.getElementById("film-title").innerText = data.Title;
    document.getElementById("film-year").innerText = data.Year;
    document.getElementById("film-genre").innerText = data.Genre;
    document.getElementById("film-rating").innerText = data.imdbRating;
    document.getElementById("film-plot").innerText = data.Plot;
    document.getElementById("film-poster").src = data.Poster;

    document.getElementById("film-info").classList.remove("hidden");

    

}

