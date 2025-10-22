function canvas() {
    const conatiner = document.querySelector(".container");
    let canvas = [];

    for (i = 0; i < 16; i++) {
        canvas[i] = document.createElement("div");
        canvas[i].classList.add("rows")
        conatiner.appendChild(canvas[i]);
        for (j = 0; j < 16; j++) {
            canvas[i][j] = document.createElement("div");
            canvas[i][j].classList.add("canvas");
            canvas[i].appendChild(canvas[i][j]);
        }
    }

    return canvas;
}

function colorCanvas() {
    const canvas = document.querySelectorAll(".canvas");

    canvas.forEach((box) => {
        box.addEventListener("mouseover", (e) => {
            e.target.style.backgroundColor = "blue";
        })

    })
}
canvas();
colorCanvas();