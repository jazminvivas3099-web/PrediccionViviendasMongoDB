// Contar
db.viviendas.countDocuments()

// Sumar
db.viviendas.aggregate([{ $group:{ _id:null, totalVentas:{ $sum:"$precio_venta" } } }])

// Promediar
db.viviendas.aggregate([{ $group:{ _id:null, promedioPrecio:{ $avg:"$precio_venta" } } }])
