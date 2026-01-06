IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'catalogo_midias')
BEGIN
    CREATE DATABASE catalogo_midias;
END;
GO

USE catalogo_midias;
GO

IF OBJECT_ID('midias', 'U') IS NOT NULL
    DROP TABLE midias;
GO

CREATE TABLE midias (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nome NVARCHAR(200) NOT NULL,
    tipo NVARCHAR(10) NOT NULL CHECK (tipo IN ('Filme', 'Série')),
    sinopse NVARCHAR(MAX),
    elenco NVARCHAR(MAX),
    ano INT,
    diretor NVARCHAR(150),
    link NVARCHAR(255)
);