let form=document.querySelector(".formulariocontacto form");

form.addEventListener("submit",(event)=>{
    event.preventDefault();

    let nombre=document.getElementById("nombre").value;
    let telefono=document.getElementById("telefono").value;
    let correo=document.getElementById("correo").value;

    console.log("nombre: ",nombre);
    console.log("telefono: ",nombre);
    console.log("correo: ",nombre);
    
    alert("Hola: "+ nombre + "\nSu telefono es: "+telefono+"\nSu correo electrónico es: "+correo);
    
});

function contenedor(){
    alert("test");
    let contenido = documento.getElementById("contenidos");
    contenido.style.display = (contenido.style.display=="none"|| contenido.style.display == "")?"block":"none";
};
