//const fs = require('fs')
/* 
console.log("1. Voy a leer el archivo")
const data = fs.readFileSync('./mi-archivo.txt', 'utf-8')
console.log("3. termine de leer el archivo, el contenido es ", data )
console.log("4. ahora puedo seguir con otra cosa") */




//modo asincronico (no bloqueante)



/* const fs = require('fs/promises')

console.log("1. voy a leer el archivo")
fs.readFile(('./mi-archivo.txt', 'utf-8'))
.then(data=>{
    console.log("2. mientras se lee el archivo, yo sigo haciendo cosas")
})
 */




//1 importamos los metodos desde fs
/* import {readFile, writeFile} from 'fs/promises'

async function procesarArchivo(){
    try{
        console.log("1. empezando a leer el archivo")
        const contenidoOriginal= await readFile('mi-archivo.txt','utf-8')
        console.log("2. archivo leido con exito")

        const contenidoModificado= contenidoOriginal.toUpperCase()+ '\nProceso echo con asincronia'
        await writeFile('salida.txt', contenidoModificado)
    }catch(error){
        console.error("exploto todo")
    }
}

procesarArchivo() */

//para que funcione, sacar el type: "module" de package, o importar el modulo de crypto
/* const crypto = require('crypto')

const contraseñaOriginal= "pasword123"

const hash= crypto.createHash("sha256")
                    .update(contraseñaOriginal)
                    .digest('hex')

                    console.log('has: ',hash) */


