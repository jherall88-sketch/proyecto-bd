db = db.getSiblingDB("empresa_nosql");

db.clientes.insertMany([
    {nombre:"Carlos", ciudad:"Cochabamba"},
    {nombre:"Ana", ciudad:"La Paz"},
    {nombre:"Pedro", ciudad:"Santa Cruz"},
    {nombre:"Luis", ciudad:"Oruro"},
    {nombre:"Maria", ciudad:"Potosi"},
    {nombre:"Jorge", ciudad:"Tarija"},
    {nombre:"Sofia", ciudad:"Beni"},
    {nombre:"Elena", ciudad:"Pando"},
    {nombre:"Miguel", ciudad:"Chuquisaca"},
    {nombre:"Lucia", ciudad:"Cochabamba"}
]);