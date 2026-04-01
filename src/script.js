 let picture = document.querySelector("#image");
let button = document.querySelector(".button")
 function displayimage(){
    picture.style.display = "block";
    button.innerHTML = "Welcome to my page"
 }
 button.addEventListener("click", displayimage)

 let close = document.querySelector("#close");
 function closeimage(){
    picture.style.display = "none";
    button.innerHTML = "View"
 }
 close.addEventListener("click", closeimage)