const express = require('express')
const app = express()
const port = 2000
const movies = [
    {
    id: 1,
    title: "The Shawshank Redemption",
    director: "Frank Darabont",
    year: 1994,
    genre: "Drama",
    url: "https://www.imdb.com/title/tt0111161/"
    },
    {
    id: 2,
    title: "The Godfather",
    director: "Francis Ford Coppola",
    year: 1972,
    genre: "Crime",
    url: "https://www.imdb.com/title/tt0068646/"
    },
    {
    id: 3,
    title: "The Dark Knight",
    director: "Christopher Nolan",
    year: 2008,
    genre: "Action",
    url: "https://www.imdb.com/title/tt0468569/"
    },
    {
    id: 4,
    title: "Schindler's List",
    director: "Steven Spielberg",
    year: 1993,
    genre: "Historical Drama",
    url: "https://www.imdb.com/title/tt0108052/"
    },
    {
    id: 5,
    title: "Pulp Fiction",
    director: "Quentin Tarantino",
    year: 1994,
    genre: "Crime",
    url: "https://www.imdb.com/title/tt0110912/"
    },
    {
    id: 6,
    title: "Forrest Gump",
    director: "Robert Zemeckis",
    year: 1994,
    genre: "Drama",
    url: "https://www.imdb.com/title/tt0109830/"
    },
    {
    id: 7,
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    genre: "Sci-Fi",
    url: "https://www.imdb.com/title/tt1375666/"
    },
    {
    id: 8,
    title: "The Lion King",
    director: "Roger Allers & Rob Minkoff",
    year: 1994,
    genre: "Animation",
    url: "https://www.imdb.com/title/tt0110357/"
    },
    {
    id: 9,
    title: "Goodfellas",
    director: "Martin Scorsese",
    year: 1990,
    genre: "Crime",
    url: "https://www.imdb.com/title/tt0099685/"
    },
    {
    id: 10,
    title: "Interstellar",
    director: "Christopher Nolan",
    year: 2014,
    genre: "Sci-Fi",
    url: "https://www.imdb.com/title/tt0816692/"
    },
    {
    id: 11,
    title: "The Matrix",
    director: "The Wachowskis",
    year: 1999,
    genre: "Sci-Fi",
    url: "https://www.imdb.com/title/tt0133093/"
    },
    {
    id: 12,
    title: "Fight Club",
    director: "David Fincher",
    year: 1999,
    genre: "Drama",
    url: "https://www.imdb.com/title/tt0137523/"
    },
    {
    id: 13,
    title: "The Silence of the Lambs",
    director: "Jonathan Demme",
    year: 1991,
    genre: "Thriller",
    url: "https://www.imdb.com/title/tt0102926/"
    },
    {
    id: 14,
    title: "Gladiator",
    director: "Ridley Scott",
    year: 2000,
    genre: "Action",
    url: "https://www.imdb.com/title/tt0172495/"
    },
    {
    id: 15,
    title: "The Avengers",
    director: "Joss Whedon",
    year: 2012,
    genre: "Action",
    url: "https://www.imdb.com/title/tt0848228/"
    }
];


app.get('/', (req, res) => {
    res.send('Welcome to this express server')
})


app.get('/movapi', (req, res) => {
    res.json(movies);
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    
})