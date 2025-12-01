const {MongoClient} = required("mongodb") //importa mongoclient desde el paquete de mongodb

const uri= "mongodb://127.0.0.1:27017";// Uri de conexion a mongo local
const client =new MongoClient(uri) //instanciar el cliente con la uri

let db = null //variable para cachear la instancia de la base de datos

//connectDB: conecta UNA SOLA VEZ y devuelve la instancia

async function connectDB(){
    if(db){  //si ya conectamos antes
        return db //devolvemos la instancia cacheada
    }

    await  client.connect() //abrimos la conexion hacia el servidor Mongo
    db = client.db("usuarios") //seleccionar la base llamada "usuarios"
    return db
}

module.export= {connectDB, client}; // exportamos connectDB y el cliente por si necesitamos cerrar la conexion