export interface RaioXPasso {
  numero: string;
  titulo: string;
  descricao: string;
}

/** Os 4 passos do Raio-X Radar — fonte única para a seção "Aqui, o link vem depois do que interessa." */
export const raioXPassos: RaioXPasso[] = [
  {
    numero: "01",
    titulo: "O Achado",
    descricao: "Produto, condição encontrada, loja e momento da verificação.",
  },
  {
    numero: "02",
    titulo: "Onde Faz Sentido",
    descricao: "Qual problema ou cenário de obra o equipamento pode ajudar a resolver.",
  },
  {
    numero: "03",
    titulo: "Olho Vivo",
    descricao: "Capacidade, voltagem, instalação, itens inclusos, garantia, peças e limitações que precisam ser confirmadas.",
  },
  {
    numero: "04",
    titulo: "A Condição Atual",
    descricao: "O link da loja ou marketplace para você conferir preço, frete e estoque naquele momento.",
  },
];
