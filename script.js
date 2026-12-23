
let container = document.getElementById("container");

let boxes = document.createElement("div");
boxes.className = "boxes";

container.appendChild(boxes);

let colors = ["Red", "Green", "Yellow", "Blue"];

colors.forEach(function(color) {

    let box = document.createElement("div");

    box.className = "box";
    box.innerText = color;

    box.addEventListener("mouseenter", function() {
        box.style.backgroundColor = color;
    });

    box.addEventListener("mouseleave", function() {
        box.style.backgroundColor = "white";
        box.style.color = "black";
    });

    boxes.appendChild(box);

});
