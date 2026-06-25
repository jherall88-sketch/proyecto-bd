CREATE DATABASE empresa;

USE empresa;

CREATE TABLE empleados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    cargo VARCHAR(100)
);

CREATE TABLE proyectos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    presupuesto DECIMAL(10,2)
);

INSERT INTO empleados(nombre,cargo) VALUES
('Juan Perez','Gerente'),
('Maria Lopez','Analista');

INSERT INTO proyectos(nombre,presupuesto) VALUES
('Sistema Web',5000),
('App Movil',8000);