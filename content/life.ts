// What fills /life. Leave a list empty and its part is hidden; leave all empty and so is the page.
// A film's poster is public/films/<art>.webp, drawn by scripts/films.mjs.
export type Movie = { title: string; year: number; why: string; art: string }
export const movies: Movie[] = [
  { title: 'The Dark Knight', year: 2008, why: 'Christopher Nolan. A superhero film shot like a crime film.', art: 'dark-knight' },
  { title: 'Inception', year: 2010, why: 'Christopher Nolan. Recursion, with a budget.', art: 'inception' },
  { title: 'Interstellar', year: 2014, why: 'Christopher Nolan. One hour here, seven years there.', art: 'interstellar' },
  { title: 'Avengers: Infinity War', year: 2018, why: 'The one where the heroes lose.', art: 'infinity-war' },
  { title: 'Avengers: Endgame', year: 2019, why: 'Twenty-two films, paid off in three hours.', art: 'endgame' },
  { title: 'The Matrix', year: 1999, why: 'It made green text on black look dangerous.', art: 'matrix' },
  { title: 'Red Notice', year: 2021, why: 'Two thieves, one agent, three golden eggs.', art: 'red-notice' },
  { title: 'Bullet Train', year: 2022, why: 'Five assassins, one train, one briefcase.', art: 'bullet-train' },
  { title: 'John Wick', year: 2014, why: 'All of this because of a dog.', art: 'john-wick' },
  { title: 'Top Gun: Maverick', year: 2022, why: 'Real jets, and you can tell.', art: 'top-gun' },
]
export const outside = ['Football', 'Running', 'Chess', 'Web novels', 'Making content']
export const languages = ['Odia', 'Hindi', 'English']
export const hasLife = movies.length + outside.length + languages.length > 0
export const lifeNote = 'Films I like, languages I speak, and what I do away from the keyboard.'
