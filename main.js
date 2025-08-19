let mainGrid = document.querySelector(".main-grid");
let newSketchButton = document.querySelector(".new-sketch-button");


let defaultGridSide = 16;


function createGrid(gridSide){
    mainGrid.innerHTML = "";
    for (let i = 0; i < gridSide * gridSide; i++){
        let newSquare = document.createElement("div");
        newSquare.classList.add("paint-square");
        newSquare.style.width = `${960/gridSide}px`;
        newSquare.style.height = `${960/gridSide}px`;

        mainGrid.appendChild(newSquare);
        





    }

}

createGrid(defaultGridSide);

function createUserGrid(){
    let enteredGridSize = 101;
    while (enteredGridSize > 100 || enteredGridSize <= 0){
        enteredGridSize = Number(prompt("Enter grid size(0-100): "));

    }
    createGrid(enteredGridSize);

    

    
    

    
    


}

newSketchButton.addEventListener("click", createUserGrid);
