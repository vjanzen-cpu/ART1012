let environmentTitle = "The Misty Forest";

let environmentElements = ["purple moon", "silver moon", "forest background", "choice to move forward"];

let mainEntity = {
  name: "choice to move forward",
  type: "interactive",
  mood: "mysterious",
  isMoving: true,
  favoriteElement: environmentElements[1]
};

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

function askTime(whatTime) {
  let userTime = prompt("Type Day to brighten, or Night to darken:");

  if (userTime && userTime.toLowerCase() === whatTime.toLowerCase()) {
    $("body").css({
      "background-color": "rgba(255, 230, 140, 0.45)",
      "background-blend-mode": "overlay"
    });
    $("img").css("filter", "brightness(1.25)");
    $("#environment-output").html("<h3>Day</h3><p>The misty forest glows under a bright sky.</p>");
  } else {
    $("body").css({
      "background-color": "rgba(15, 25, 90, 0.85)",
      "background-blend-mode": "multiply"
    });
    $("img").css("filter", "brightness(0.5)");
    $("#environment-output").html("<h3>Night</h3><p>The forest turns cold and blue under the distant moons.</p>");
  }
}

$("#good-button").click(function() {
  askTime("Day");
});

$("#silvermoon").hover(
    function() {
        $("#silvermoon").css("transform", "scale(1.2)");
    },
    function() {
        $("#silvermoon").css("transform", "translateX(0) rotate(0)");
    }
);

$("#purplemoon").hover(
    function() {
        $("#purplemoon").css("transform", "scale(1.2)");
    },
    function() {
        $("#purplemoon").css("transform", "scale(1)");
    }
);

$(document).one("mousemove", function() {
    $("#introduction h2, #character h2").css("opacity", "1");
});

