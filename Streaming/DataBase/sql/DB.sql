CREATE DATABASE DB;
USE DB;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  senha VARCHAR(255)
);

CREATE TABLE midias (
    id INT PRIMARY KEY,
    nome NVARCHAR(200) NOT NULL,
    tipo NVARCHAR(10) NOT NULL CHECK (tipo IN ('Filme', 'Série')),
    sinopse NVARCHAR(MAX),
    elenco NVARCHAR(MAX),
    ano INT,
    diretor NVARCHAR(150),
    link NVARCHAR(255)
);