let environmentTitle = "The Misty Forest";

let environmentElements = ["purple moon", "silver moon", "forest background", "choice to move forward"];

let mainEntity = {
  name: "choice to move forward",
  type: "interactive",
  mood: "mysterious",
  isMoving: true,
  favoriteElement: environmentElements[1]
};

let clickCount = 0;

$("#show-title").click(function() {
  $("#environment-output").html("<h2>" + environmentTitle + "</h2>");
});

$("#forward-arrow").click(function() {
  $("#environment-output").html("<p>You can't move forward.</p>");
});

$("#show-location").click(function() {
  $("#environment-output").html("<p>You find a silent meadow tucked under looming trees.</p>");
});

$("#purplemoon").click(function() {
  $("#environment-output").html("<p>follow my lights</p>");
});

$("#silvermoon").click(function() {
  $("#environment-output").html("<p>won't you come towards me?</p>");
});