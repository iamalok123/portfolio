// What fills /life. The page, its link and its search entry appear once something is added here.
//   movies: { title: 'Name', year: 2014, why: 'One line on why it stayed with you.', colour: '#c92a1e' }
//   outside: { name: 'Cricket', text: 'Weekends, mostly bowling.' }
//   languages: { name: 'English', level: 'Fluent' }
export type Movie = { title: string; year: number; why: string; colour: string }
export const movies: Movie[] = [
  { title: 'The Dark Knight', year: 2008, why: 'Christopher Nolan. A superhero film shot like a crime film.', colour: '#14181f' },
  { title: 'Inception', year: 2010, why: 'Christopher Nolan. Recursion, with a budget.', colour: '#1b4b6b' },
  { title: 'Interstellar', year: 2014, why: 'Christopher Nolan. One hour here, seven years there.', colour: '#c9772b' },
  { title: 'Avengers: Infinity War', year: 2018, why: 'The one where the heroes lose.', colour: '#5b2a86' },
  { title: 'Avengers: Endgame', year: 2019, why: 'Twenty-two films, paid off in three hours.', colour: '#a3121b' },
  { title: 'The Matrix', year: 1999, why: 'It made green text on black look dangerous.', colour: '#0b5d3b' },
  { title: 'Mad Max: Fury Road', year: 2015, why: 'One long chase, and it never gets dull.', colour: '#e07b12' },
  { title: 'John Wick', year: 2014, why: 'All of this because of a dog.', colour: '#2b2d6e' },
  { title: 'Top Gun: Maverick', year: 2022, why: 'Real jets, and you can tell.', colour: '#e3b341' },
]
export const outside: { name: string; text: string }[] = []
export const languages: { name: string; level: string }[] = []
export const hasLife = movies.length + outside.length + languages.length > 0
/** Says only what the page really has. */
const has = [movies.length && 'films', languages.length && 'languages', outside.length && 'what I do away from the keyboard'].filter(Boolean).join(', ')
export const lifeNote = has === 'films' ? 'Films worth watching twice.' : `${has.charAt(0).toUpperCase()}${has.slice(1)}.`
