let toggleBtn = document.getElementById("toggle-btn");
let body = document.body;

// Event listener for button click
toggleBtn.addEventListener("click", function () {
    // Toggle between light and dark mode classes
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");

    // Change button text accordingly
    if (body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "Switch to Light Mode";
    } else {
        toggleBtn.textContent = "Switch to Dark Mode";
    }
});
