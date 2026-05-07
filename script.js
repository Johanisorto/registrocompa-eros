document.getElementById("foto").addEventListener("change", function(event){

    const archivo = event.target.files[0];

    if(archivo){

        const lector = new FileReader();

        lector.onload = function(e){
            document.getElementById("preview").src = e.target.result;
        }

        lector.readAsDataURL(archivo);
    }
});

document.getElementById("miFormulario").addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("mensaje").innerHTML =
    "Datos guardados correctamente.";
});