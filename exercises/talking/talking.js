// A says
let messagesA = ["how are u", "sorry to hear that", "what color would u like it to be"];
let counterA = 0;

// B says
let messagesB = ["terrible", "color of the background sucks", "not this one"];
let counterB = 0;

$("#character-a").click(function () {
    if (counterA !== counterB || counterA >= messagesA.length) {
        return;
    }

    $("#chat").append("<p class=\"message-A\">Jake: " + messagesA[counterA] + "</p>");
    counterA = counterA + 1;
    $("#turn-message").text("Click Finn to reply.");
});

$("#character-b").click(function () {
    if (counterB >= counterA || counterB >= messagesB.length) {
        return;
    }

    $("#chat").append("<p class=\"message-B\">Finn: " + messagesB[counterB] + "</p>");
    counterB = counterB + 1;

    if (counterB === messagesB.length) {
        $("#turn-message").text("Choose a background color.");
        $("#answers").css("display", "flex");
    } else {
        $("#turn-message").text("Click Jake to reply.");
    }
});

$("#answer-green").click(function () {
    $("body").css("background-color", "lightgreen");
    $("#turn-message").text("The background is now green.");
});

$("#answer-pink").click(function () {
    $("body").css("background-color", "lightpink");
    $("#turn-message").text("The background is now pink.");
});
