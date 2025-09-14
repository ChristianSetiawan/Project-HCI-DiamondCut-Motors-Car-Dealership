let imagecontainer = document.querySelector(".carousel .image-container");
let image = document.querySelectorAll(".carousel .image-container .image");

let active = 0;
let lengthImage = image.length - 1;

let next = function(){
    if(active + 1 > lengthImage){
        active = 0;
    }else{
        active = active + 1;
    }
    reloadSlider();
}

let changeSlider = setInterval(next, 5000);

function reloadSlider() {
    let checkLeft = image[active].offsetLeft;
    imagecontainer.style.left = -checkLeft + "px";

    clearInterval(changeSlider);
    changeSlider = setInterval(next, 5000);
}

function terminateOverlay(){
    document.getElementById("open-overlay").style.display = "flex"
    document.getElementById("open-nav").style.display = "none"
}

function openOverlay(){
    document.getElementById("open-overlay").style.display = "none"
    document.getElementById("open-nav").style.display = "flex"
}