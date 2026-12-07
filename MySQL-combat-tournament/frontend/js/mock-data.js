const MOCK_DATA = {
  academias: [
    { id: 1, nome_uniforme: "Street Fighter Dojo", mestre: "Gouken", cidade_unidade: "Suzaku" },
    { id: 2, nome_uniforme: "Lin Kuei Clan", mestre: "Grandmaster", cidade_unidade: "Earthrealm" },
    { id: 3, nome_uniforme: "Kyokugenryu Karate", mestre: "Takuma Sakazaki", cidade_unidade: "Southtown" }
  ],
  lutadores: [
    {
      id: 1,
      nome: "Ryu",
      nickname: "The Wandering Warrior",
      graduacao_faixa: "Faixa Preta / Ansatsuken",
      id_academia: 1,
      peso_relatado: 78.5,
      status_peso: "Aprovado",
      patrocinadores: ["Shadaloo Tech"],
      atributos: { hp: 85, ataque: 82, defesa: 80 },
      idleFrames: [
        "assets/sprites/ryu_idle_1.png",
        "assets/sprites/ryu_idle_2.png",
        "assets/sprites/ryu_idle_3.png",
        "assets/sprites/ryu_idle_4.png"
      ]
    },
    {
      id: 2,
      nome: "Sub-Zero",
      nickname: "Grandmaster of Lin Kuei",
      graduacao_faixa: "Mestre Criomante",
      id_academia: 2,
      peso_relatado: 82.0,
      status_peso: "Aprovado",
      patrocinadores: ["Ashrah Gear"],
      atributos: { hp: 90, ataque: 78, defesa: 86 }
    },
    {
      id: 3,
      nome: "Ryo Sakazaki",
      nickname: "Invincible Dragon",
      graduacao_faixa: "Faixa Preta Kyokugenryu",
      id_academia: 3,
      peso_relatado: 76.0,
      status_peso: "Aprovado",
      patrocinadores: [],
      atributos: { hp: 82, ataque: 88, defesa: 74 },
      idleFrames: [
        "assets/sprites/ryo-1.png",
        "assets/sprites/ryo-2.png",
        "assets/sprites/ryo-3.png",
        "assets/sprites/ryo-4.png"
      ]
    }
  ],
  lutas: [
    {
      id: 1,
      torneio: "Cross-Franchise World Tournament (2026)",
      arena: "Suzaku Castle — 1v1 Arcade Classic",
      categoria: "Peso Médio (70.00 - 84.00 kg)",
      arbitro: "Juiz Oficial 01",
      id_vermelho: 1,
      id_azul: 2,
      id_vencedor: 1
    },
    {
      id: 2,
      torneio: "Cross-Franchise World Tournament (2026)",
      arena: "Dead Pool — Komabat Mortal 1v1",
      categoria: "Peso Médio (70.00 - 84.00 kg)",
      arbitro: "Juiz Oficial 01",
      id_vermelho: 3,
      id_azul: 2,
      id_vencedor: null
    }
  ]
};