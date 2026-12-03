const body = document.querySelector("body");
const tabNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const dblTab = tabNumber.concat(tabNumber);

dblTab.forEach(element => {
const div = document.createElement("div");
div.dataset.cardContent = element;

body.appendChild(div);
});