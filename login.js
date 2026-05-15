const formulario = document.getElementById('formulario');
if (formulario){
formulario.addEventListener('submit', function(event){
    event.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const contraseña = parseInt(document.getElementById('password')).value;
    let bienvenida = '';    
    if(usuario === "Admin" && contraseña === "Imbpc2026"){
            bienvenida = '<p> "Usuario Correcto"'+'</p>';
        } else {
            bienvenida = '<p>Login inválido' + '</p>'
        }

        const Mensaje = document.getElementById('mensajeBienv');
        Mensaje.innerHTML = bienvenida;

/*    do{ 
        do{
/*            if(contraseña === "Imbpc2026"){
                alert("Contraseña correcta");
            }else{
                alert("Contraseña incorrecta");
            }
        }  while (contraseña == "Imbpc2026");
    } while (usuario == "Admin");
*/
    });
}