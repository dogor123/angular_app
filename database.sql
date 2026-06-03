-- Crear la base de datos
CREATE DATABASE angular_bd;
GO

USE angular_bd;
GO

-- Crear la tabla
CREATE TABLE Personas (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    correo NVARCHAR(100) NULL,
    telefono NVARCHAR(20) NULL
);
GO

-- Crear el usuario
CREATE LOGIN personas_user WITH PASSWORD = '123456';
GO

CREATE USER personas_user FOR LOGIN personas_user;
GO

-- Dar permisos
GRANT SELECT, INSERT, UPDATE, DELETE ON Personas TO personas_user;
GO