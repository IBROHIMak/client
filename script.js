
var API_URL = "http://localhost:5000";
var tabLogin = document.getElementById("tab-login");
var tabRegister = document.getElementById("tab-register");
var actionBtn = document.getElementById("action-btn");
var altBtn = document.getElementById("alt-btn");
var msg = document.getElementById("msg");
var form = document.getElementById("form");

var mode = "login"; 

tabLogin.addEventListener("click", function(){
  mode = "login";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  document.getElementById("action-btn").innerText = "Kirish";
});

tabRegister.addEventListener("click", function(){
  mode = "register";
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  document.getElementById("action-btn").innerText = "Ro‘yxatdan o‘tish";
});

document.getElementById("action-btn").addEventListener("click", function(){
  var username = document.getElementById("inp-username").value.trim();
  var password = document.getElementById("inp-password").value.trim();

  if (!username || !password) {
    showMessage("Iltimos, username va parol kiriting", false);
    return;
  }

  showMessage("Iltimos kuting...");

  if (mode === "login") {
    fetch(API_URL + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, password: password })
    }).then(function(res){ return res.json(); })
      .then(function(data){
        if (data.message) showMessage(data.message, true);
        else if (data.error) showMessage(data.error, false);
        else showMessage("Serverdan noma'lum javob", false);
      }).catch(function(err){
        showMessage("Tarmoq xatosi: " + err.message, false);
      });
  } else {
    fetch(API_URL + "/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: username, password: password })
    }).then(function(res){ return res.json(); })
      .then(function(data){
        if (data.message) showMessage(data.message, true);
        else if (data.error) showMessage(data.error, false);
        else showMessage("Serverdan noma'lum javob", false);
      }).catch(function(err){
        showMessage("Tarmoq xatosi: " + err.message, false);
      });
  }
});

function showMessage(text, ok) {
  msg.innerText = text;
  msg.classList.remove("ok", "err");
  if (ok === true) msg.classList.add("ok");
  if (ok === false) msg.classList.add("err");
  setTimeout(function(){ if (msg.innerText === text) msg.innerText = ""; }, 6000);
}

(function ensureIds(){
  if (!document.getElementById("inp-username")) {
    var el = document.querySelector(".input input");
    if (el) el.id = "inp-username";
  }
  if (!document.getElementById("inp-password")) {
    var pw = document.querySelectorAll(".input input")[1];
    if (pw) pw.id = "inp-password";
  }
})();