// var fullNameInput = document.getElementById("fullName")
// var userNameInput = document.getElementById("userName")
// var emailInput = document.getElementById("email")
// var passInput = document.getElementById("password")


// function validatName(){
//     var rejexName = /^(?:[A-Z][a-z]{2,}\s){2}[A-Z][a-z]{2,}$/
//     var name = fullNameInput.value
//     var alertName = document.getElementById("alretName")
//     if (name == ""){
//         alertName.classList.replace("d-block","d-none")   
//         fullNameInput.classList.remove("is-valid")
//         fullNameInput.classList.remove("is-invalid")     
    // }
//     if (rejexName.test(name)==true){
//         fullNameInput.classList.add("is-valid")
//         fullNameInput.classList.remove("is-invalid")
//         alertName.classList.replace("d-block","d-none")  
        
//         return true
//     }else{
//         alertName.classList.replace("d-none","d-block")
//         fullNameInput.classList.add("is-invalid")
//         fullNameInput.classList.remove("is-valid")
//         return false
//     }    
// }
// // /////////////////////////////////


// function validatUserName(){
//     var rejexUserName = /^[a-z0-9_]{4,}$/
//     var userName = userNameInput.value
//     var alretUserName = document.getElementById("alretUserName")
//     if (userName == ""){
//         alretUserName.classList.replace("d-block","d-none")   
//         userNameInput.classList.remove("is-valid")
//         userNameInput.classList.remove("is-invalid")  
//     }
//     if (rejexUserName.test(userName)== true){
//         userNameInput.classList.add("is-valid")
//         userNameInput.classList.remove("is-invalid")
//         alretUserName.classList.replace("d-block","d-none")
//         return true   
        
//     }else{
//         alretUserName.classList.replace("d-none","d-block")
//         userNameInput.classList.add("is-invalid")
//         userNameInput.classList.remove("is-valid")
//         return false
//     }    
// }
// // ////////////////////////////////////////


// function validatEmail(){
//     var rejexEmail =/^[a-zA-Z0-9](?:[a-zA-Z0-9._+-]{0,63}[a-zA-Z0-9])?@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/
//     var email = emailInput.value
//     if (email==""){
//         emailInput.classList.remove("is-valid")
//         emailInput.classList.remove("is-invalid")
//         alretEmail.classList.replace("d-block","d-none")
//     }
//     var alretEmail = document.getElementById("alretEmail")
//     if (rejexEmail.test(email)==true){
//         emailInput.classList.add("is-valid")
//         emailInput.classList.remove("is-invalid")
//         alretEmail.classList.replace("d-block","d-none")
//         return true
        
//     }else{
//         emailInput.classList.add("is-invalid")
//         emailInput.classList.remove("is-valid")
//         alretEmail.classList.replace("d-none","d-block")
//         return false
//     }
// }

// // ///////////////////////////////////////////////////////


// function validatPass(){
//     var rejexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!%*?&]{8,}$/
//     var passWord = passInput.value
//     var alertPass = document.getElementById("alretPass")
//     if (passWord==""){
//     passInput.classList.remove("is-invalid")
//     passInput.classList.remove("is-valid")
//     alertPass.classList.replace("d-block","d-none") 
//     }
//     if (rejexPass.test(passWord)==true){
//         console.log("match");
//         passInput.classList.add("is-valid")
//         passInput.classList.remove("is-invalid")
//         alertPass.classList.replace("d-block","d-none")
//         return true
//     }else{
//         console.log("no");
//         passInput.classList.add("is-invalid")
//         passInput.classList.remove("is-valid")
//         alertPass.classList.replace("d-none","d-block")
//         return false   
//     }     
// }
//  var allusers = JSON.parse(localStorage.getItem("userContainer")) || [];

// function addUser(){
//     if (validatName()==true && validatUserName()==true && validatEmail()==true && validatPass()==true){
//         var user={
//             name : fullNameInput.value,
//             userName : userNameInput.value,
//             email : emailInput.value,
//             passWord: passInput.value
//         }
//         allusers.push(user)
//         clearInput()
//         console.log(allusers);
//         localStorage.setItem("userContainer" , JSON.stringify(allusers))
//         alert("Account created successfully!");
//         setTimeout(function() {
//         window.location.href = "login.html";
//         }, 1000);
//     }
// }

// function clearInput(){
//     fullNameInput.value = ""
//     userNameInput.value = ""
//     emailInput.value = ""
//     passInput.value = ""
//     fullNameInput.classList.remove("is-valid")
//     userNameInput.classList.remove("is-valid")
//     emailInput.classList.remove("is-valid")
//     passInput.classList.remove("is-valid")
// }


// //////////////////////////////
var fullNameInput = document.getElementById("fullName");
var userNameInput = document.getElementById("userName");
var emailInput = document.getElementById("email");
var passInput = document.getElementById("password");

function validatAllForm(element){
    var val = element.value;
    var id = element.id;
    var rejex = {
        fullName : /^(?:[A-Z][a-z]{2,}\s){1}[A-Z][a-z]{2,}$/,
        userName : /^[a-z0-9_]{4,}$/,
        email : /^[a-zA-Z0-9](?:[a-zA-Z0-9._+-]{0,63}[a-zA-Z0-9])?@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/,
        password : /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{8,}$/
    };

    if (rejex[id].test(val)){
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        element.previousElementSibling.classList.replace("d-block","d-none");
        return true;
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        element.previousElementSibling.classList.replace("d-none","d-block");
        return false;
    }     
}

var allusers = JSON.parse(localStorage.getItem("userContainer")) || [];

function addUser(){

    if ( validatAllForm(fullNameInput) && 
         validatAllForm(userNameInput) &&
         validatAllForm(emailInput) &&
         validatAllForm(passInput)) {

        var emailExists = allusers.some(function(user){
            return user.email.toLowerCase() === emailInput.value.toLowerCase();
        });

        if (emailExists) {
            alert("This email is already registered! Please try another one.");
            emailInput.classList.add("is-invalid");
            return;
        }

        var user = {
            name : fullNameInput.value,
            userName : userNameInput.value,
            email : emailInput.value,
            passWord: passInput.value
        };

     
        allusers.push(user);
        localStorage.setItem("userContainer", JSON.stringify(allusers));

        clearInput();
        alert("Account created successfully!");
        setTimeout(function() {
            window.location.href = "login.html";
        }, 1000);
    }
}

function clearInput(){
    fullNameInput.value = "";
    userNameInput.value = "";
    emailInput.value = "";
    passInput.value = "";

    fullNameInput.classList.remove("is-valid");
    userNameInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");
    passInput.classList.remove("is-valid");
}