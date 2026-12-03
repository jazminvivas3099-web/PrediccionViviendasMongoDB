db.viviendas.find(
{ ubicacion: "Norte" }
)

db.viviendas.find(
{ precio_venta: { $gt: 350000 } }
)
