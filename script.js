
// NEON TOKYO - INTERACTIVE FEATURES

// 1. POPUP MESSAGE

const toast = document.getElementById("toast");

function showMessage(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// 2. GAME SEARCH

const search = document.getElementById("search");
const gameCards = document.querySelectorAll(".game-card");

search.addEventListener("input", function() {

    const value = search.value.toLowerCase();

    gameCards.forEach(card => {

        const gameName = card.querySelector("h3")
            .textContent.toLowerCase();

        card.style.display = gameName.includes(value)
            ? "block"
            : "none";

    });

});


// 3. GAME CATEGORY FILTERS

const filters = document.querySelectorAll(".filter");

filters.forEach(button => {

    button.addEventListener("click", function() {

        filters.forEach(filter => {
            filter.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.category;

        gameCards.forEach(card => {

            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.style.display = matches ? "block" : "none";

        });

        search.value = "";

    });

});


// 4. FAVORITE GAMES

const favorites = document.querySelectorAll(".favorite");

favorites.forEach(button => {

    button.addEventListener("click", function() {

        this.classList.toggle("liked");

        if (this.classList.contains("liked")) {
            this.textContent = "♥";
            showMessage("Added to your favourites! ♥");
        } else {
            this.textContent = "♡";
            showMessage("Removed from favourites.");
        }

    });

});


// 5. PLAY BUTTONS

const playButtons = document.querySelectorAll(".play-btn");

playButtons.forEach(button => {

    button.addEventListener("click", function() {

        const game = this.dataset.game;

        showMessage("Launching " + game + "... 🎮");

    });

});


// 6. DAILY MISSION

const claimButton = document.getElementById("claim");

claimButton.addEventListener("click", function() {

    this.textContent = "REWARD CLAIMED ✓";

    this.disabled = true;

    showMessage("+500 XP! Mission completed! ✨");

});


// WELCOME MESSAGE

console.log("NEON TOKYO SYSTEM ONLINE.");
