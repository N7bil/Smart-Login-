// var loginEmailEl = document.getElementById("loginEmail");
// var loginPassEl  = document.getElementById("loginPass");
// var allusers = JSON.parse(localStorage.getItem("userContainer")) || [];


// function logIn() {
//   var loginEmailInput = loginEmailEl.value;
//   var loginPassInput  = loginPassEl.value.trim();

//   var foundUser = false;

//   for (var i = 0; i < allusers.length; i++) {
//     if (allusers[i].email === loginEmailInput && allusers[i].passWord === loginPassInput) {
//       foundUser = true;
//       break;
//     }
//   }


//   if (foundUser) {
//     alert("Login successful!");
//     setTimeout(function() {
//         window.location.href = "home.html";
//         }, 1000);
//   } else {
//     alert("Invalid email or password!");
//   }
// }

var loginEmailEl = document.getElementById("loginEmail");
var loginPassEl  = document.getElementById("loginPass");
var allusers = JSON.parse(localStorage.getItem("userContainer")) || [];

function setFieldValid(el) {
  el.classList.add("is-valid");
  el.classList.remove("is-invalid");
  if (el.previousElementSibling && el.previousElementSibling.classList.contains("alret")) {
    el.previousElementSibling.classList.replace("d-block","d-none");
  }
}
function setFieldInvalid(el) {
  el.classList.add("is-invalid");
  el.classList.remove("is-valid");
  if (el.previousElementSibling && el.previousElementSibling.classList.contains("alret")) {
    el.previousElementSibling.classList.replace("d-none","d-block");
  }
}

function logIn() {
  var loginEmailInput = loginEmailEl.value.toLowerCase();
  var loginPassInput  = loginPassEl.value;

  if (!loginEmailInput) {
    setFieldInvalid(loginEmailEl);
    alert("Please enter your email.");
    return;
  } else {
    setFieldValid(loginEmailEl);
  }
  if (!loginPassInput) {
    setFieldInvalid(loginPassEl);
    alert("Please enter your password.");
    return;
  } else {
    setFieldValid(loginPassEl);
  }

  var userIndex = allusers.findIndex(function(u){
    return (u.email || "").toLowerCase() === loginEmailInput;
  });

  if (userIndex === -1) {
    alert("This email is not registered. Please sign up first.");
    setFieldInvalid(loginEmailEl);
    return;
  }

  var user = allusers[userIndex];

  if (user.passWord === loginPassInput) {
    localStorage.setItem("currentUser", JSON.stringify({
      name: user.name,
      email: user.email,
      userName: user.userName
    }));
    alert("Login successful!");
    setTimeout(function() {
      window.location.href = "home.html";
    }, 800);
  } else {
    alert("Incorrect password. Please try again.");
    setFieldInvalid(loginPassEl);
  }
}

