let Time = document.getElementById("Time");
setInterval(() => {
  let time = new Date();
  Time.innerHTML = time.toLocaleString();
}, 1000);

let username = document.getElementById("username");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let cAddress = document.getElementById("cAddress");
let password = document.getElementById("password");
let submit = document.getElementById("submit");


submit.addEventListener("click", () => {
  if (username.value === "") {
    alert("Name");
  } else if (email.value === "") {
    alert("Email");
  } else if (phone.value === "") {
    alert("Number");
  } else if (cAddress.value === "") {
    alert("Address");
  } else if (password.value === "") {
    alert("Messege");
  } else {
    alert("Done");
  }
});
