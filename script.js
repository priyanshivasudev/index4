let btn1 = document.querySelector("#btn1");
let a = 0;

btn1.onclick = (e) => {
    console.log('button was clicked');
    a++;
    console.log(a);
    alert('hello');
}

let div = document.querySelector("div");

/*div.onmouseover = () => {
    console.log('hovering on div');
}*/

div.addEventListener("mouseover" , () => {
    console.log('hovering on div');
});

const handler = (evt) => {
    console.log('part two');
    console.log(evt.type); };

div.removeEventListener("click" , handler );

let mode = document.querySelector("#btn2");
let currmode = "light";

mode.addEventListener("click", () => {
    if ( currmode === "light"){
        currmode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
        document.querySelector("#btn1").classList.add(button7);
    }else{
        currmode = "light";
        document.querySelector("body").style.backgroundColor = "white";
        document.querySelector("#btn1").style.backgroundColor = "skyBlue";
    }
})