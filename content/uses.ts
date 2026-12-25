// Everything on /uses. The laptop's parts were read from it on 25 December 2026.
export type Tool = { name: string; text: string }
export const desk: Tool[] = [
  { name: 'Lenovo IdeaPad Gaming 3', text: 'The one laptop everything on this site was built on.' },
  { name: 'Intel Core i5, 11th generation', text: 'Four cores at 3.2 GHz.' },
  { name: '8 GB of memory', text: 'Enough for an editor, a dev server and a browser, if you close tabs.' },
  { name: 'NVIDIA GTX 1650', text: 'Runs the small shaders in the lab.' },
  { name: '512 GB solid-state drive', text: 'Most of it is node_modules.' },
  { name: 'Nothing Phone (3a) Lite', text: 'My phone.' },
  { name: 'OnePlus Buds 3', text: 'My earbuds.' },
]
export const editor: Tool[] = [
  { name: 'Visual Studio Code', text: 'For everything, from C++ to TypeScript.' },
  { name: 'Competitive Programming Helper', text: 'Runs a contest problem’s sample tests beside the code.' },
  { name: 'Tailwind CSS IntelliSense', text: 'Completes class names and shows what they do.' },
  { name: 'ESLint and Prettier', text: 'One finds mistakes, the other ends arguments about spacing.' },
  { name: 'GitLens and Git Graph', text: 'Who changed a line, and what the branches look like.' },
  { name: 'Pretty TypeScript Errors', text: 'Turns a wall of types into a sentence.' },
  { name: 'Thunder Client', text: 'Sends API requests without leaving the editor.' },
  { name: 'MongoDB for VS Code', text: 'A look inside the database.' },
  { name: 'Material Icon Theme', text: 'Files you can tell apart at a glance.' },
]
/** The parts of my VS Code settings that change how it feels. */
export const settings = `{
  "editor.wordWrap": "on",
  "editor.linkedEditing": true,
  "editor.minimap.enabled": false,
  "files.autoSave": "afterDelay",
  "workbench.iconTheme": "material-icon-theme"
}`
export const terminal: Tool[] = [
  { name: 'PowerShell 7', text: 'The shell, on Windows 11.' },
  { name: 'Git', text: 'With Git Bash for scripts written for Linux.' },
  { name: 'Node.js 24', text: 'Runs TypeScript files directly, so scripts need no build.' },
  { name: 'npm and pnpm', text: 'This site uses npm.' },
  { name: 'g++', text: 'Compiles the solutions on the problem-solving page.' },
  { name: 'Python 3', text: 'Drew the maps that rise in the footer.' },
  { name: 'Docker', text: 'For services I would rather not install.' },
]
