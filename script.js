// Shradha Bakers: script.js
// This one file is used by every page. Each part first checks
// that its element exists on the current page.


// ---------- 1. Mobile menu toggle ----------
// On phones the nav links are hidden. Clicking "Menu" adds or
// removes the class "open", and CSS shows or hides the links.

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle !== null && mainNav !== null) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");

        // Change the button text so the user knows what it will do
        if (mainNav.classList.contains("open")) {
            menuToggle.textContent = "Close";
        } else {
            menuToggle.textContent = "Menu";
        }
    });
}


// ---------- 2. Rotating announcement bar ----------
// Shows the next message every 3.5 seconds.
// The % operator takes the index back to 0 after the last message.

const announceText = document.getElementById("announce-text");
const announcements = [
    "100% eggless, always",
    "Custom cakes need 48 hours notice",
    "Cheesecakes, tarts and donuts are on Swiggy",
    "Happily homemade in Bhubaneswar since 2020"
];
let announceIndex = 0;

if (announceText !== null) {
    setInterval(function () {
        announceIndex = (announceIndex + 1) % announcements.length;
        announceText.textContent = announcements[announceIndex];
    }, 3500);
}


// ---------- 3. Menu filter (menu page only) ----------
// Each filter button has a value such as "tart".
// Each menu card has a matching class such as "menu-card tart".
// Cards that do not match get the class "hidden".

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

function showCategory(category) {
    for (const card of menuCards) {
        if (category === "all" || card.classList.contains(category)) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    }
}

for (const button of filterButtons) {
    button.addEventListener("click", function () {
        // Move the "active" style to the clicked button
        for (const otherButton of filterButtons) {
            otherButton.classList.remove("active");
        }
        button.classList.add("active");

        showCategory(button.getAttribute("value"));
    });
}
