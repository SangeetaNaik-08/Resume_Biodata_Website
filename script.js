
$(document).ready(function() {

    // Display welcome message
    alert("Welcome to My Personal Website!");

    // Change heading color when clicked
    $("h2").click(function() {
        $(this).css("color", "red");
    });

    // Display current year
    $("footer").append(
        "<p>Current Year: " +
        new Date().getFullYear() +
        "</p>"
    );

});
