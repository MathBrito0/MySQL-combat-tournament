USE torneio_lutas;

INSERT INTO academia (nome_uniforme, mestre, cidade_unidade) VALUES
    ('Street Fighter Dojo', 'Gouken', 'Suzaku'),
    ('Lin Kuei Clan', 'Grandmaster', 'Earthrealm'),
    ('Kyokugenryu Karate', 'Takuma Sakazaki', 'Southdown');

INSERT INTO modalidade (nome_modalidade, tipo_ringue, pais_origem) VALUES
    ('1v1 Arcade Classic', 'Ringue Clássico', 'Japão'),
    ('1v1 Mortal Kombat', 'Arena Perigosa', 'Outworld');

INSERT INTO categoria_peso (nome, peso_minimo, peso_maximo) VALUES
    ('Peso Médio', 70.00, 84.00),
    ('Peso Pesado', 84.01, 105.00);

INSERT INTO torneio (nome, ano_torneio, data_inicio) VALUES
    ('Cross-Franchise World Tournament', 2026, '2026-12-15');

INSERT INTO arbitro (nome, numero_licenca, numero_registro) VALUES
    ('Juiz Oficial 01', 'LIC-01', 'REG-001');

INSERT INTO patrocinador (nome_marca, nome_representante, ramo_atuacao) VALUES
    ('Shadaloo Tech', 'M. Bison', 'Tecnologia e Armas'),
    ('Ashrah Gear', 'Representante Ashrah', 'Equipamentos');

INSERT INTO arena (nome, formato_arena, id_modalidade) VALUES
    ('SUzaku Castle', 'Plataforma Aberta', 1),
    ('Dead Pool', 'Arena Fechada', 2);

INSERT INTO lutador (nome, nickname, data_nascimento, graduacao_faixa, id_academia) VALUES
    ('Ryu', 'O Guerreiro Errante', '1964-07-21', 'Faixa Preta / Ansatsuken', 1),
    ('Sub-Zero', 'Grãomestre dos Lin Kuei', '1970-06-10', 'Mestre Criomante', 2),
    ('Ryo Sakazaki', 'Dragão Invencível', '1978-08-02', 'Faixa Preta Kyokugenryu', 3);

INSERT INTO pesagem (peso_relatado, status_peso, id_lutador) VALUES
    (78.50, 'Aprovado', 1),
    (82.00, 'Aprovado', 2),
    (76.00, 'Aprovado', 3);

INSERT INTO lutador_torneio (id_lutador, id_torneio) VALUES
    (1, 1),
    (2, 1),
    (3, 1);

INSERT INTO patrocinio_lutador (id_patrocinador, id_lutador) VALUES
    (1, 1),
    (2, 2);

INSERT INTO luta (id_torneio, id_arena, id_categoria, id_arbitro, id_vermelho, id_azul, id_vencedor) VALUES
    (1, 1, 1, 1, 1, 2, NULL);