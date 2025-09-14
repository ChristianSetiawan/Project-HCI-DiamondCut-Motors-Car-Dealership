function validateAll(){
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm-password");
    let valid = true;
    let check = false;
    if(document.getElementById("check-box").checked){
        check = true;
    }

    if(username.value.trim() === ""){
        document.getElementById("username-span").innerHTML="Username must be filled!";
        valid = false;
    }else{
        document.getElementById("username-span").innerHTML="";
    }

    if(email.value.trim() === ""){
        document.getElementById("email-span").innerHTML="Email must be filled!";
        valid = false;
    }else if(!email.value.includes("@")){
        document.getElementById("email-span").innerHTML="Email invalid! (email must contain @)";
        valid = false;
    }else{
        document.getElementById("email-span").innerHTML="";
    }

    if(password.value.trim() === ""){
        document.getElementById("password-span").innerHTML="Password must be filled!";
        valid = false;
    }else{
        document.getElementById("password-span").innerHTML="";
    }

    if(confirmPassword.value.trim() === ""){
        document.getElementById("confirm-span").innerHTML="Confirm password must be filled!";
        valid = false;
    }else if(password.value !== confirmPassword.value){
        document.getElementById("confirm-span").innerHTML="Password do not match!";
        valid = false;
    }
    else{
        document.getElementById("confirm-span").innerHTML="";
    }

    if(!check){
        document.getElementById("checkbox-span").innerHTML="Must be checked!";
        valid = false;
    }else{
        document.getElementById("checkbox-span").innerHTML="";
    }
    
    return valid;
}

document.getElementById("forms").addEventListener("submit", function(event){
    if(validateAll() === false){
        event.preventDefault();
    }
});

function terminateOverlay(){
    document.getElementById("open-overlay").style.display = "flex"
    document.getElementById("open-nav").style.display = "none"
}

function openOverlay(){
    document.getElementById("open-overlay").style.display = "none"
    document.getElementById("open-nav").style.display = "flex"
}