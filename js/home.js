
// var name = JSON.parse(localStorage.getItem("userContainer"))
// console.log(name);

var currentUser = JSON.parse(localStorage.getItem("currentUser"));


document.getElementById("h_1").innerHTML="Welcome," + currentUser.name



// JSON.parse(localStorage.getItem