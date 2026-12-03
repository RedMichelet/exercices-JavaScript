const body = document.querySelector("body");

const title = document.createElement("h1");
title.classList.add("titreDeMonPage");
title.textContent = "HELLO WORLD!";
title.classList.toggle("titre")
body.append(title);
