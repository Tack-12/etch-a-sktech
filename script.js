function canvas() {
    const conatiner = document.querySelector(".container");
    const button = document.querySelector(".btn");
    let size = 0;
    let canvas = [];
    const MAX_SIZE = 960;

    button.addEventListener("click",()=>{

        while(conatiner.firstElementChild){
            conatiner.removeChild(conatiner.lastChild);
        }

        do{
        size = prompt("Enter the number of boxes upto 100 boxes :) ");
        }while(size>100);

        size_box= (960/size) + "px"; 
        console.log(size_box);

        for (i = 0; i < size; i++) {
        canvas[i] = document.createElement("div");
        canvas[i].classList.add("rows")
        conatiner.appendChild(canvas[i]);
        for (j = 0; j < size; j++) {
            canvas[i][j] = document.createElement("div");
            canvas[i][j].classList.add("canvas");
            canvas[i][j].style.width = size_box;
            canvas[i][j].style.height = size_box;

            canvas[i].appendChild(canvas[i][j]);
        }        
    }
    colorCanvas();
    })

    return canvas;
}

function colorCanvas() {
    const canvas = document.querySelectorAll(".canvas");

    canvas.forEach((box) => {
        box.addEventListener("mouseover", (e) => {
            e.target.style.backgroundColor = "red";
        })
    })
}
canvas();
