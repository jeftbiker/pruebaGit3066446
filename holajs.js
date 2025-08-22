

  const miTitulo = document.querySelector("h1");
  miTitulo.textContent = "Hola";


  let miImage = document.querySelector("img");
  miImage.onclick = function () {
    let miSrc = miImage.getAttribute("src");
    if (miSrc === "./Assets/appa.jpg") {
      miImage.setAttribute("src", "./Assets/fragmento.jpg");
    } else {
      miImage.setAttribute("src", "./Assets/appa.jpg");
    }
  };
  