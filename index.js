const user = document.querySelector(".username");
const pass = document.querySelector(".password");
const bn = document.querySelector(".bn");

bn.addEventListener("click", function () {
     const usernameValue = user.value;
     const passwordValue = pass.value;

if (usernameValue == "appclickict" && passwordValue == "appclick1234") {
     alert ("login sucessful");
} else {
     alert("wrong passwort or username");
}
});


const welcome = document.querySelector("#newspan");
   const btnNew = document.querySelector("#newbtn");
 

  btnNew.addEventListener("click", function(){
    welcome.replaceWith("Welcome!");
   });