// Seleccionar la base de datos
use PrediccionViviendas;

// 1. Crear e insertar documentos en la segunda colección 'zonas'
db.zonas.insertMany([
  { ubicacion: "Norte", estrato: 5, impuesto_predial: "1.2%" },
  { ubicacion: "Sur", estrato: 3, impuesto_predial: "0.7%" },
  { ubicacion: "Centro", estrato: 4, impuesto_predial: "0.9%" }
]);

// 2. Consulta JOIN ($lookup) uniendo la colección 'viviendas' con 'zonas'
db.viviendas.aggregate([
  {
    $lookup: {
      from: "zonas",
      localField: "ubicacion",
      foreignField: "ubicacion",
      as: "info_zona"
    }
  },
  { $limit: 5 }
]);
