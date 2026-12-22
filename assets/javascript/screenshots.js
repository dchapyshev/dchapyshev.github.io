document.addEventListener("DOMContentLoaded", function () {
    var links = document.querySelectorAll("a.screenshot");
    if (!links.length)
        return;

    var dialog = document.createElement("dialog");
    var image = document.createElement("img");
    dialog.className = "screenshot-dialog";
    dialog.appendChild(image);
    document.body.appendChild(dialog);

    dialog.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("close", function () { image.removeAttribute("src"); });

    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (event.ctrlKey || event.metaKey || event.shiftKey)
                return;

            event.preventDefault();
            image.alt = link.querySelector("img").alt;
            image.src = link.href;
            dialog.showModal();
        });
    });
});
