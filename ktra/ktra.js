
let form = document.querySelector("#data");
let saveEmail = document.querySelector("#email");
let savePwd = document.querySelector("#pwd");
let saveRePwd = document.querySelector("#repwd");

form.addEventListener("submit", function(event){

event.preventDefault();

const email = saveEmail.value;
const pwd = savePwd.value;
const repwd = saveRePwd.value;

console.log(`email: ${email}, password: ${pwd}, repassword: ${repwd}`);

});