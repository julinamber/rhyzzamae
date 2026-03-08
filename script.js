document.addEventListener("DOMContentLoaded", function () {

    function flipCard(card) {
        card.classList.toggle("flip");
    }

    window.flipCard = flipCard;

    const dark = document.getElementById("darkMode");

    if (dark) {
        dark.addEventListener("click", function () {
            document.body.classList.toggle("dark");
        });
    }

});