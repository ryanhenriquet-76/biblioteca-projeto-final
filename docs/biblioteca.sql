DROP DATABASE IF EXISTS biblioteca;

CREATE DATABASE IF NOT EXISTS biblioteca;

USE biblioteca;

CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(1000) NOT NULL
);

CREATE TABLE autores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    nacionalidade VARCHAR(50),
    data_nascimento DATE
);

CREATE TABLE editoras (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cnpj CHAR(14) UNIQUE,
    telefone VARCHAR(20),
    cidade VARCHAR(80)
);

CREATE TABLE livros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(150) NOT NULL,
    isbn VARCHAR(13) UNIQUE,
    ano_publicacao SMALLINT,
    genero VARCHAR(50),
    quantidade INT NOT NULL DEFAULT 1,
    autor_id INT NOT NULL,
    editora_id INT NOT NULL,
    FOREIGN KEY (autor_id) REFERENCES autores(id),
    FOREIGN KEY (editora_id) REFERENCES editoras(id)
);

CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cpf CHAR(11) NOT NULL UNIQUE,
    email VARCHAR(150),
    telefone VARCHAR(20),
    endereco VARCHAR(200)
);

CREATE TABLE emprestimos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cliente_id INT NOT NULL,
    livro_id INT NOT NULL,
    data_emprestimo DATE NOT NULL,
    data_prevista_devolucao DATE NOT NULL,
    data_devolucao DATE,
    status ENUM('ativo', 'devolvido') NOT NULL DEFAULT 'ativo',
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (livro_id) REFERENCES livros(id)
);

INSERT INTO autores (nome, nacionalidade, data_nascimento) VALUES
('Machado de Assis', 'Brasileira', '1839-06-21'),
('Clarice Lispector', 'Brasileira', '1920-12-10'),
('George Orwell', 'Britânica', '1903-06-25'),
('J. R. R. Tolkien', 'Britânica', '1892-01-03');

INSERT INTO editoras (nome, cnpj, telefone, cidade) VALUES
('Companhia das Letras', '55789390000112', '(11) 3707-3500', 'São Paulo'),
('Rocco', '42444703000159', '(21) 3525-2000', 'Rio de Janeiro'),
('HarperCollins Brasil', '05430575000147', '(21) 3175-1030', 'Rio de Janeiro');

INSERT INTO livros (titulo, isbn, ano_publicacao, genero, quantidade, autor_id, editora_id) VALUES
('Dom Casmurro', '9788535910667', 1899, 'Romance', 3, 1, 1),
('Memórias Póstumas de Brás Cubas', '9788535911664', 1881, 'Romance', 2, 1, 1),
('A Hora da Estrela', '9788532508126', 1977, 'Romance', 2, 2, 2),
('1984', '9788535914849', 1949, 'Distopia', 4, 3, 1),
('O Senhor dos Anéis', '9788595084759', 1954, 'Fantasia', 1, 4, 3);

INSERT INTO clientes (nome, cpf, email, telefone, endereco) VALUES
('Ana Souza', '12345678901', 'ana.souza@email.com', '(11) 98888-1111', 'Rua das Flores, 120'),
('Bruno Oliveira', '98765432100', 'bruno.oli@email.com', '(11) 97777-2222', 'Av. Brasil, 455'),
('Carla Mendes', '45678912300', 'carla.mendes@email.com', '(11) 96666-3333', 'Rua XV de Novembro, 78');
