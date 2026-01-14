var preload = ["background.png", "CASPER_talk.gif", "CASCA_talk.gif"];

var preloadObj = new Array(preload.length);

var script;

var casca;
var casper;
var n; // short for "narrator"
var photo;
var textBlock;

var leftSide;
var rightSide;
var upperCenter;

for (var i = 0; i < preload.length; i++) {
  preloadObj[i] = new Image();

  preloadObj[i].src = "./images/" + preload[i];
}

function prepareNovel() {
  novel.imagePath = "./images/"; // path to your image directory
  novel.audioPath = ""; // path to your audio directory

  casca = new Character("casca", { color: "rgb(64, 204, 64)" });
  casper = new Character("casper", { color: "rgb(64, 64, 204)" });
  n = new Character("");

  place1 = new Position(300, 400, 0, 0);
  place2 = new Position(300, 400, 0.5, 0.5);
  place3 = new Position(300, 400, 1, 0);

  leftSide = new Position(0, 0.75, 0, 1);
  rightSide = new Position(800, 450, 1, 1);
  upperCenter = new Position(0.5, 0.3, 0.5, 0.5);
  rightTop = new Position(0.9, 0.1, 1, 0);

  photo = new Character("", { position: upperCenter });
  textArea = new TextBlock("");

  script = [
    label,
    "start",
    scene,
    "background.png",
    n,
    "It&rsquo;s a beautiful day at Montgomery Hill Park, where we meet Tyler the tourist, who is looking for Gavin the Guide.",
    casca,
    { image: "CASCA_talk.gif", position: leftSide },
    casca,
    "Hey, Gavin, where are you?",
    casper,
    { position: rightTop, image: "CASPER_talk.gif" },
    casca,
    { image: "CASCA_talk.gif" },
    casper,
    "Up here in the hills, Tyler!",
    casca,
    "Please come down here. It&rsquo;s easier to talk with you.",
    casper,
    { position: rightSide },
    casper,
    "OK. That better?",

    casca,
    "Much better, thanks!",

    label,
    "menu1",

    menu,
    [
      "So, what would you like to see?",
      "Dangerous animals",
      [jump, "wild"],
      "Not-so-dangerous animals",
      [jump, "tame"],
    ],

    label,
    "wild",

    scene,
    "hills2.jpg",
    /* script continues... */

    // sequence 1:
    casca,
    { image: "loving1.png" },
    casca,
    "Aww, that’s really nice.",

    // sequence 2:
    casca,
    { image: "loving1.png", say: "Aww, that’s really nice." },
  ];
}
