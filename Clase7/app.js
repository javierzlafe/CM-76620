/* 
instalo mongo db
instalo mongo sh
abro terminal, escribo mongosh
si aparece mensaje en verde, todo ok


comandos:


show dbs => muestra las bases actuales
db => muestra la base actual  
use nombreDeTuBase => selecciona la base de datos que queres usar
show collections => para ver las colecciones
exit => salir del sistema
clear => limpiar consola


db.usuarios.insertMany([{},{},{}]) => agrega muchos objetos
 db.usuarios.insertOne({nombre:"denis", edad:28}) => agrega un solo objeto
db.usuarios.find() => me muestra todos los usuarios
db.usuarios.find({edad:30}) => filtra especificamente por edad
db.usuarios.find().sort({edad:1}) => ordena por edad


$set  cambia un valor
$inc suma o resta numeros
$unset borrar un campo
$rename cambia el nombre de un campo
$push agrega  un campo al final
$addToSet agregar evitando duplicados
$pull saca los elementos del array
 */


