const container = document.querySelector(".container");

function createGrid(gridSize) {
    for (let i = 0; i < gridSize * gridSize; i++) {
        const newDiv = document.createElement("div");
        newDiv.className = "square";

        newDiv.style.width = `${100 / gridSize}%`;
        newDiv.style.height = `${100 / gridSize}%`;

        newDiv.addEventListener("mouseover", () => {
            newDiv.style.backgroundColor = "black";
        });

        container.appendChild(newDiv);
    }
}

// Početni grid
createGrid(16);

const newGrid = document.querySelector(".btn");

newGrid.addEventListener("click", () => {
    const input = prompt("Enter number of squares per side:");

    // Korisnik kliknuo Cancel
    if (input === null) {
        return;
    }

    const gridSize = Number(input);

    if (gridSize >= 1 && gridSize <= 100) {
        container.innerHTML = "";
        createGrid(gridSize);
    } else {
        alert("Choose a number from 1 to 100.");
    }
});
