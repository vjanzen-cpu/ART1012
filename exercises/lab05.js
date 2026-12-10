function askNumber(whatNumber) {
    let userNumber = prompt("Guess 1-10?");

    if (userNumber == whatNumber) {
        $("#output").html("You guessed it!");
    }
    else {
        $("#output").html("Wrongggggg :P");
    }
}

$("#good-button").click(function () {
    askNumber(5);
});