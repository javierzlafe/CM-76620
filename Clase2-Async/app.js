/* fetch('data.json')
.then(response=> response.json())
.then(data=> console.log('datos recibidos'))
.catch(error=> console.error('hubo un error ', error))
.finally( ()=>{
    console.log("la operacion finalizo, leo se comio todas las facturas")
}) */


/* const usuario={
    nombre: "lucas gimenez",
    edad: 25
}


const usuarioConPais={
    ...usuario,
    pais:"Arg"
}

console.log(usuario)
console.log(usuarioConPais)
 */


/* const producto={ id:1, nombre:'laptop', precio:1500, stock:50}
const {id, ...detalles}= producto

console.log('id del producto ',id)
console.log('detalles restantes', detalles) */



/* const arrayAnidado= [1,2, [3,4, [5,6,[7,8]]]]

const arrayPlano= arrayAnidado.flat(3)

console.log(arrayPlano) */



/* const boton= document.getElementById("btn")
boton.addEventListener('click',()=>{
    import('./miModulo')
    .then(modulo=>{
        modulo.saludar()
    })
    .catch(err=> console.log('error al cargar el saludo', err))
}) */

/* 
nullish()= ??
OR=  || */


/* const cantidad=0

const cantidadConOR= cantidad || 10

const cantidadConNullish= cantidad?? 10

console.log(cantidadConOR) //10
console.log(cantidadConNullish)// 0 */



/* class CuentaBancaria{
    #saldo=0

    constructor(saldoInicial){
        this.#saldo = saldoInicial
    }

    depositar(monto){
        if(monto>0){
            this.#saldo += monto
        }
    }
 consultarSaldo(){
    return this.#saldo
 }

}



const miCuenta= new CuentaBancaria(1000)
miCuenta.depositar(500)

console.log('saldo actual', miCuenta.consultarSaldo())
console.log(miCuenta.#saldo)
 */


function sumarAsync(a,b){
    return new Promise(  (resolve,reject)=>{
        setTimeout( ()=>{
            if(typeof a !== 'number' || typeof b !== 'number'){
                return reject('Error: ambos argumentos deben ser numericos')
            }
            const resultado= a+b
            if(resultado>0){
                resolve(resultado)
            }else{
                reject('error: el resultado debe ser positivo')
            }
        },3500 )
    }   )
}




async function realizarCalculos(){
console.log('iniciando calculos')

try{
    console.log('calculando 10+5...')
    let resultado1= await sumarAsync(10,5)
    console.log('primer resultado ', resultado1)
    //otra llamada que va a a fallar

    console.log('calculando 5 + (-10)')
    let resultado2 = await sumarAsync(5,-10)
    console.log(resultado2)
} catch(error){
console.log("error capturado", error)
}finally{
    console.log("calculos finalizados")
}

}



realizarCalculos()