//lista de personas (roles)
const registros = [
    {user:'admin', pass:'admin123', rol:'Administrador', url:'admin.html'},
    {user:'usuario1', pass:'pass123', rol:'Cliente', url:'cliente.html'},
];

document.getElementById("btnIngresar").addEventListener("click",async (e) => {
    e.preventDefault()
    
    var inputUser = document.getElementById("inputUser").value.trim(); 
    var inputPass = document.getElementById("inputPass").value.trim();

    //depuracion
    console.log("inputUser");

    const usuarioAutenticado = registros.find(u=> u.user === inputUser && u.pass === inputPass);

    if(usuarioAutenticado){
        //depuracion
    console.log("inputUser");
        sessionStorage.setItem('sesionActiva', JSON.stringify(usuarioAutenticado));
        window.location.href = usuarioAutenticado.url
    }else{
        document.getElementById('mensaje').classList.remove('d-none');
    }
});

//funcion para saltarse el login
function saltarLoginSiAutenticado(){
    const sesion = Json.parse(sessionStorage.getItem('sesionActiva'));
    if (sesion){
        window.location.href = sesion.url
    }
}

