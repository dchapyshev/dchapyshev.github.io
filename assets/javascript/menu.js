// Opens and closes the navigation menu on narrow screens.
document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".navbar-toggler");
    var menu = document.getElementById(button.getAttribute("aria-controls"));

    button.addEventListener("click", function () {
        button.setAttribute("aria-expanded", menu.classList.toggle("show"));
    });
});
