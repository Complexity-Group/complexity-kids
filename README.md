# Complexity Kids

The website for complexitykids.org. Plain HTML, CSS, and JavaScript, with no build step: open `index.html` in a browser to see it.

| File | What it is |
| --- | --- |
| `index.html` | Home page: moving drawing, About and Calendar |
| `water.html` | Water course and its six lessons |
| `books.html` | Children's Books Advancing Complexity Thinking: the searchable list, the 17 ideas, six questions, and the team |
| `newsletter.html`, `contact.html`, `donate.html` | Pages in the menu |
| `styles.css` | Colors, type, and layout for every page |
| `looks.css` | The looks for ages 6 to 8, 9 to 12, 13 to 18, and adults. Ages 0 to 5 use `styles.css` alone |
| `age.js` | Remembers the age group chosen on the home page and sets the look on every page. `index.html?age=9-12` also sets it |
| `marks/` | The logo mark for each look |
| `web.js` | The network to pull on, at the top of the home page for ages 9 to 12 |
| `neurons.js`, `neurons-terms.js` | The network of terms at the top of the home page for adults |
| `events.js` | The adventures in the calendar. Add or change them here |
| `calendar.js` | Draws the calendar from `events.js` |
| `signup.js` | Sign-up for the water lessons. The days are in `water.html` |
| `art.js` | All the drawings |
| `hero.js`, `finder.js` | The moving drawing and the book search |
| `books.js` | A saved copy of the Google Sheet with the books. The page shows it first, then reads the sheet itself, so edit the sheet to change the list |
| `covers/` | Book covers, named by their Google Drive id. A cover that is not here is loaded from Drive |
| `team/` | Photos of the people who made the list of books |

## Rules

- Nothing on this site may name, or link to, the organization that runs the program. Check the text, page titles, descriptions, image descriptions, and links after every change.
- The header and footer are repeated in every page. Change them in all six.
