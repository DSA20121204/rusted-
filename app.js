function ff() {
  var x = document.getElementById("ww").value;
  if (x.trim() === "") {
    alert("Escribe un nombre de usuario");
    return;
  }

  document.getElementById("q").style.display = "none";

  var saludo = document.getElementById("www1");
  saludo.style.display = "block";
  saludo.innerText = "hola, " + x + " bienvenido a la guia de rusted warfare";

  document
    .querySelectorAll(".do")
    .forEach(
      function(el) {
        el.style.display = "block";
      },
    );
  document
    .querySelectorAll(".dsa")
    .forEach(
      (cam, index) => {
        cam.style.display = "inline-block";
        
      },
    );
    document.querySelectorAll('.x').forEach((value, index) => {
      value.style.display = "block";
    })
}
function meca() {
  document
    .querySelectorAll(".do")
    .forEach(
      function(it) {
        it.style.display = "none";
      },
    );
  document
    .querySelectorAll(".meca")
    .forEach(
      function(value) {
        value.style.display = "block";
      },
    );
  document
    .querySelectorAll(".Omodos")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".ktop")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
}
function terrestre() {
  document
    .querySelectorAll(".do")
    .forEach(
      (value, index) => {
        value.style.display = "block";
      },
    );
  document
    .querySelectorAll(".meca")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".Omodos")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".ktop")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
}
function Omodos() {
  document
    .querySelectorAll(".Omodos")
    .forEach(
      (value, index) => {
        value.style.display = "block";
      },
    );
  document
    .querySelectorAll(".do")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".meca")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".ktop")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
}
function ztop() {
  document
    .querySelectorAll(".ktop")
    .forEach(
      (value, index) => {
        value.style.display = "block";
      },
    );
  document
    .querySelectorAll(".meca")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".do")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
  document
    .querySelectorAll(".Omodos")
    .forEach(
      (value, index) => {
        value.style.display = "none";
      },
    );
}




