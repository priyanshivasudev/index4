/*let heading = document.getElementById("heading");
console.dir(heading);

let innerell = document.querySelectorAll('#heading');
console.dir(innerell);

console.log(document.body.lastChild);

let div = document.querySelector("div");
console.dir(div);

let divs = document.querySelectorAll(".box");

para.getattribute("class");
para.setattribute("class" , "newclass");

let idx = 1;
for (div of divs){
    div.innerText = `new value ${idx}`;
    idx++;
} */

let heading = document.querySelector("h1");
console.log(heading);

let id = heading.getAttribute("id");
console.log(id);

let para = document.querySelector('p');
console.log(para.setAttribute("class","newclass"));

let div = document.querySelector('.box');
div.style.backgroundColor = "brown";
div.innertext = "changes in a box";

let newbtn = document.createElement("input");
newbtn.innertext = "search here";
console.log(newbtn);
heading.after(newbtn);

let newpara = document.createElement("p");
newpara.innerHTML = "<i> adding an element form javascript";
document.querySelector("body").append(newpara);

let text = document.querySelector(".text");
text.classList.add("content");
