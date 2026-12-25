// What fills /life. Leave a list empty and its part is hidden; leave all empty and so is the page.
// A film's poster comes from TMDB: `tmdb` is the number in its address there (themoviedb.org/movie/155).
// After adding a film, run `npm run posters`. Until then it shows public/films/<art>.webp, drawn by scripts/films.mjs.
export type Movie = { title: string; year: number; why: string; art: string; tmdb: number }
export const movies: Movie[] = [
  { title: 'The Dark Knight', year: 2008, why: 'Christopher Nolan. A superhero film shot like a crime film.', art: 'dark-knight', tmdb: 155 },
  { title: 'Inception', year: 2010, why: 'Christopher Nolan. Recursion, with a budget.', art: 'inception', tmdb: 27205 },
  { title: 'Interstellar', year: 2014, why: 'Christopher Nolan. One hour here, seven years there.', art: 'interstellar', tmdb: 157336 },
  { title: 'Avengers: Infinity War', year: 2018, why: 'The one where the heroes lose.', art: 'infinity-war', tmdb: 299536 },
  { title: 'Avengers: Endgame', year: 2019, why: 'Twenty-two films, paid off in three hours.', art: 'endgame', tmdb: 299534 },
  { title: 'The Matrix', year: 1999, why: 'It made green text on black look dangerous.', art: 'matrix', tmdb: 603 },
  { title: 'Red Notice', year: 2021, why: 'Two thieves, one agent, three golden eggs.', art: 'red-notice', tmdb: 512195 },
  { title: 'Bullet Train', year: 2022, why: 'Five assassins, one train, one briefcase.', art: 'bullet-train', tmdb: 718930 },
  { title: 'John Wick', year: 2014, why: 'All of this because of a dog.', art: 'john-wick', tmdb: 245891 },
  { title: 'Top Gun: Maverick', year: 2022, why: 'Real jets, and you can tell.', art: 'top-gun', tmdb: 361743 },
]
export const outside = ['Football', 'Running', 'Chess', 'Web novels', 'Making content']
export const languages = ['Odia', 'Hindi', 'English']
export const hasLife = movies.length + outside.length + languages.length > 0
export const lifeNote = 'Films I like, languages I speak, and what I do away from the keyboard.'
