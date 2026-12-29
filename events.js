// The adventures in the calendar on the home page. To add one, copy a block between { and }, and change the words.
//
//   title   the name of the adventure
//   text    one or two sentences about it
//   days    the days it happens, such as ["2027-02-06", "2027-02-13"]
//   month   use this instead of days while the days are not set, such as "2027-02"
//   label   optional: a short name for the squares of the calendar. With several days, they are numbered
//   time    optional, such as "10:00 to 11:30 am"
//   place   optional
//   color   sun, blue, green or red
//   links   optional: [words on the button, page or email address it opens]
//
// Past adventures disappear from the list by themselves.
const EVENTS=[
{
  title:"Water: The Magic Connection Between Us & Our Planet",
  text:"A six-lesson series for kids. There is no lesson on February 15, when the library is closed. Ages and sign-up are not announced yet.",
  label:"Water lesson",
  days:["2027-02-08","2027-02-22","2027-03-01","2027-03-08","2027-03-15","2027-03-22"],
  time:"Mondays at 4 pm",
  place:"Los Altos Library",
  color:"blue",
  links:[["Register your interest","water.html#ask"],["See the six lessons","water.html"]]
},
];
