document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Core State Triggers
    const masterPlay = document.getElementById("master-play");
    const heartBtn = document.getElementById("heart-btn");
    const trackTitle = document.getElementById("current-title");
    const trackArtist = document.getElementById("current-artist");
    const miniDisplayImg = document.querySelector(".mini-img");

    // 2. Play/Pause Action Router
    if (masterPlay) {
        masterPlay.addEventListener("click", () => {
            if (masterPlay.classList.contains("fa-circle-play")) {
                masterPlay.classList.remove("fa-circle-play");
                masterPlay.classList.add("fa-circle-pause");
                console.log("Playing state activated.");
            } else {
                masterPlay.classList.remove("fa-circle-pause");
                masterPlay.classList.add("fa-circle-play");
                console.log("Playback suspended.");
            }
        });
    }

    // 3. Heart Toggle Favorite Feature
    if (heartBtn) {
        heartBtn.addEventListener("click", () => {
            heartBtn.classList.toggle("fa-regular");
            heartBtn.classList.toggle("fa-solid");
            heartBtn.classList.toggle("liked");
        });
    }

    // 4. Track Card Selection Map Updates
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.addEventListener("click", () => {
            // Read target properties from DOM node
            const targetTitle = card.querySelector("h3").innerText;
            const targetDesc = card.querySelector("p").innerText;
            const cardImg = card.querySelector(".placeholder-img");

            // Render details inside the bottom persistent player wrapper
            trackTitle.innerText = targetTitle;
            trackArtist.innerText = "Selected Album Track";

            // Dynamically match bottom artwork gradient properties to chosen card
            miniDisplayImg.className = "mini-img " + cardImg.classList[1];

            // Auto-trigger toggle icon matching execution parameters
            if (masterPlay && masterPlay.classList.contains("fa-circle-play")) {
                masterPlay.classList.remove("fa-circle-play");
                masterPlay.classList.add("fa-circle-pause");
            }
        });
    });

    // 5. Sidebar Active Item Class Switcher
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            document.querySelector(".nav-item.active")?.classList.remove("active");
            item.classList.add("active");
        });
    });
});