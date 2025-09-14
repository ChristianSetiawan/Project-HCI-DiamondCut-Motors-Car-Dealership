let imagecontainer = document.querySelector(".slider-container .image-container");
let images = document.querySelectorAll(".slider-container .image-container .image");
let previous = document.getElementById("previous");
let next = document.getElementById("next");

let active = 0;
let lengthImage = images.length - 1;

next.onclick = function(){
    if(active + 1 > lengthImage){
        active = 0;
    }else{
        active = active + 1;
    }
    reloadSlider();
}

previous.onclick = function(){
    if(active - 1 < 0){
        active = lengthImage;
    }else{
        active = active - 1
    }
    reloadSlider();
}

let changeSlider = setInterval(()=> {next.click()}, 5000);

function reloadSlider() {
    let checkLeft = images[active].offsetLeft;
    imagecontainer.style.left = -checkLeft + "px";

    clearInterval(changeSlider);
    changeSlider = setInterval(()=> {next.click()}, 5000);
}

function terminateOverlay(){
    document.getElementById("open-overlay").style.display = "flex"
    document.getElementById("open-nav").style.display = "none"
}

function openOverlay(){
    document.getElementById("open-overlay").style.display = "none"
    document.getElementById("open-nav").style.display = "flex"
}