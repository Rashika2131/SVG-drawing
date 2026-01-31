const svg = document.getElementById("canvas");
const clearBtn = document.getElementById("clearBtn");

let drawing = false;     
let currentLine = null;   
let points = [];          


svg.addEventListener("mousedown", (e) => {
    drawing = true;
    points = [];

    currentLine = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    currentLine.setAttribute("fill", "none");
    currentLine.setAttribute("stroke", "black"); 
    currentLine.setAttribute("stroke-width", "3");
    svg.appendChild(currentLine);

    addPoint(e);
});
svg.addEventListener("mousemove", (e) => {
    if (!drawing) return;
    addPoint(e);
});
svg.addEventListener("mouseup", () => drawing = false);
svg.addEventListener("mouseleave", () => drawing = false);
function addPoint(e) {
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    points.push(`${x},${y}`);
    currentLine.setAttribute("points", points.join(" "));
}
clearBtn.addEventListener("click", () => {
    svg.innerHTML = "";
});