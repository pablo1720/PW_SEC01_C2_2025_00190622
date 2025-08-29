document.addEventListener("DOMContentLoaded", () => {
const elementh1 = document.querySelector("#title >h1");
const elementh2 = document.querySelector("#description");
const btnCambiar = document.querySelector("#content");
const btnSubir = document.getElementById('btnSubirImagen');
const imagenPrevisualizada = document.getElementById('imagenPrevisualizada');


    btnCambiar.input = "file";
        btnSubir.addEventListener('change', function(event) {
      const archivo = event.target.files[0]; 
      if (archivo) {
        const lector = new FileReader();

        lector.onload = function(e) {
          imagenPrevisualizada.src = e.target.result; 
          imagenPrevisualizada.style.display = 'block'; 
        }
        lector.readAsDataURL(archivo); 
      }
    });


  function changeFlow(){
    btnCambiar.style.display = "flex";
    btnCambiar.style.flexFlow = "column";
  }

  function changeText() {
    elementh1.innerHTML = "Nuevo Título";
  }

  function changeColor(){
    elementh2.style.color = "red"; 
  }

  function uploadImage(){

  }

  setTimeout(() => {
    elementh1.innerHTML = "Cambio automático del texto";
  }, 5000);

    document.querySelector(".div2 button:nth-child(1)").onclick =
    changeFlow;
    document.querySelector(".div2 button:nth-child(2)").onclick =
    changeText;
    document.querySelector(".div2 button:nth-child(3)").onclick =
    changeColor;
    document.querySelector(".div2 button:nth-child(4)").onclick = 
    uploadImage;
    
});