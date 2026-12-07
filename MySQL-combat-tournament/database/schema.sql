CREATE DATABASE IF NOT EXISTS torneio_lutas;
USE torneio_lutas;

CREATE TABLE academia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_uniforme VARCHAR(100) NOT NULL,
    mestre VARCHAR(100) NOT NULL,
    cidade_unidade VARCHAR(100) NOT NULL
);

CREATE TABLE modalidade (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_modalidade VARCHAR(100) NOT NULL,
    tipo_ringue VARCHAR(100) NOT NULL,
    pais_origem VARCHAR(100) NOT NULL
);

CREATE TABLE categoria_peso (
    id INT AUTO_INCREMENT PRIMARY KEY;
    nome VARCHAR(100) NOT NULL,
    peso_minimo DECIMAL(6,2) NOT NULL,
    peso_maximo DECIMAL(6,2) NOT NULL
);

CREATE TABLE torneio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    ano_torneio INT NOT NULL,
    data_inicio DATE NOT NULL
);

CREATE TABLE arbitro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    numero_licenca VARCHAR(50) NOT NULL,
    numero_registro VARCHAR(50) NOT NULL
);

CREATE TABLE patrocinado (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_marca VARCHAR(100) NOT NULL,
    nome_representante VARCHAR(100) NOT NULL,
    ramo_atuacao VARCHAR(100) NOT NULL
);

CREATE TABLE arena (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    formato_arena VARCHAR(100) NOT NULL,
    id_modalidade INT NOT NULL,
    FOREIGN KEY (id_modalidade) REFERENCES modalidade(id)
);

CREATE TABLE lutador (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    formato_arena VARCHAR(100) NOT NULL,
    id_modalidade INT NOT NULL,
    FOREIGN KEY (id_modalidade) REFERENCES modalidade(id)
);

CREATE TABLE lutador (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    nickname VARCHAR(100),
    data_nascimento DATE NOT NULL,
    graduacao_faixa VARCHAR(80) NOT NULL,
    id_academia INT NOT NULL,
    FOREIGN KEY (id_academia) REFERENCES academia(id)
);

CREATE TABLE pesagem (
    id INT AUTO_INCREMENT PRIMARY KEY,
    peso_relatado DECIMAL(6,2) NOT NULL,
    status_peso VARCHAR(50) NOT NULL,
    id_lutador INT NOT NULL,
    FOREIGN KEY (id_lutador) REFERENCES lutador(id)
);

CREATE TABLE luta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_torneio INT NOT NULL,
    id_arena INT NOT NULL,
    id_categoria INT NOT NULL,
    id_arbitro INT NOT NULL,
    id_vermelho INT NOT NULL,
    id_azul INT NOT NULL,
    id_vencedor INT,
    FOREIGN KEY (id_torneio) REFERENCES torneio(id),
    FOREIGN KEY (id_arena) REFERENCES arena(id),
    FOREIGN KEY (id_categoria) REFERENCES categoria_peso(id),
    FOREIGN KEY (id_arbitro) REFERENCES arbitro(id),
    FOREIGN KEY (id_vermelho) REFERENCES lutador(id),
    FOREIGN KEY (id_azul) REFERENCES lutador(id),
    FOREIGN KEY (id_vencedor) REFERENCES lutador(id),
);

CREATE TABLE lutador_torneio (
    id_lutador INT NOT NULL,
    id_torneio INT NOT NULL,
    PRIMARY KEY (id_lutador, id_torneio),
    FOREIGN KEY (id_lutador) REFERENCES lutador(id),
    FOREIGN KEY (id_torneio) REFERENCES torneio(id)
);

CREATE TABLE patrocinio_lutador (
    id_patrocinador INT NOT NULL,
    id_lutador INT NOT NULL,
    PRIMARY KEY (id_patrocinador, id_lutador),
    FOREIGN KEY (id_patrocinador) REFERENCES patrocinador(id),
    FOREIGN KEY (id_lutador) REFERENCES lutador(id)
);