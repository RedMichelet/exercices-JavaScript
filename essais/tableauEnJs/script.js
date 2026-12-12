const body = document.querySelector("body");
const table = document.createElement("table");
const thead = document.createElement("thead");
const trh = document.createElement("tr");
const tbody = document.createElement("tbody");
const tfoot = document.createElement("tfoot");
const titre  = ["ID","NOM","PRENOM(S)"]
for (let i = 0; i < 3; i++) {
    let th = document.createElement("th");
    th.textContent = titre[i];
    th.style.border = "solid 1px #000";
    trh.appendChild(th);
}
let tr = [[]];
for (let i = 0; i < 3; i++) {
    tr[i] =  document.createElement("tr");
    for (let j = 0; j < 3; j++) {
        tr[i][j] = document.createElement("td");
        tr[i][j].style = "border: solid 1px #000; padding: 5px 10px";
        tr[i][j].textContent = `row ${i}; column ${j}`;

        tr[i].appendChild(tr[i][j]);
    }
        tbody.appendChild(tr[i]);

}

body.appendChild(table)
table.appendChild(thead);
thead.appendChild(trh);
table.appendChild(tbody);
table.appendChild(tfoot);
