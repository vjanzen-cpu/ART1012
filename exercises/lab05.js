function askTime(whatTime) {
  let userTime = prompt("Day or Night?");

  if (userTime && userTime.toLowerCase() === whatTime.toLowerCase()) {
    $("body").removeClass("night-mode").addClass("day-mode");
    $("#output").html("<h3>Day</h3><p>The misty forest glows under bright light.</p>");
  } else {
    $("body").removeClass("day-mode").addClass("night-mode");
    $("#output").html("<h3>Night</h3><p>The forest turns cold and dark under the distant moons.</p>");
  }
}

$("#good-button").click(function () {
  askTime("Day");
});