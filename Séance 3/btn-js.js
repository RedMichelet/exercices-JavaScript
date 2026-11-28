
for (let i = 1; i <10 ; i++) {
    const btn_submit = document.createElement("button");
    btn_submit.setAttribute("id","btn_submit"+i)
    btn_submit.innerHTML = i;
    document.body.appendChild(btn_submit); 

}
