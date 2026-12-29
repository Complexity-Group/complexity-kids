// The adventures in the calendar on the home page. To add one, copy a block between { and }, and change the words.
//
//   title   the name of the adventure
//   text    one or two sentences about it, for adults
//   ages    optional: the same for each younger age group. A group that is left out sees text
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
  text:"A six-lesson series for kids in grades 2 to 5. Sign up for one lesson, several, or all six.",
  ages:{
    "0-5":"Water lessons for bigger kids, in grades 2 to 5.",
    "6-8":"Six lessons about water, for grades 2 to 5. Come to one, some, or all six.",
    "9-12":"Six lessons for grades 2 to 5 about how water links everything alive. Come to one, several, or all six.",
    "13-18":"Six lessons for grades 2 to 5. If you know someone that age, tell them. They can come to one, several, or all six."
  },
  label:"Water lesson",
  days:["2027-02-22","2027-03-01","2027-03-08","2027-03-15","2027-03-22","2027-03-29"],
  time:"Mondays at 4 pm",
  place:"Los Altos Library",
  color:"blue",
  links:[["Choose your lessons","series-six-water-lessons#lessons"]]
},
];
