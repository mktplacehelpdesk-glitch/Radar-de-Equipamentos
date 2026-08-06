export interface Quadro {
  slug: string;
  nome: string;
  descricao: string;
}

/** Os 6 quadros editoriais do canal — fonte única para a seção "O que entra no Radar". */
export const quadros: Quadro[] = [
  {
    slug: "equipamento-em-foco",
    nome: "Equipamento em Foco",
    descricao: "Aplicações, limitações e para qual obra ou operação cada equipamento realmente serve.",
  },
  {
    slug: "checklist-radar",
    nome: "Checklist Radar",
    descricao: "O que verificar antes de comprar ou colocar um equipamento em operação.",
  },
  {
    slug: "decisao-de-obra",
    nome: "Decisão de Obra",
    descricao: "Comprar, alugar, adaptar o que você já tem ou buscar outra solução: critérios para decidir.",
  },
  {
    slug: "fora-do-radar",
    nome: "Fora do Radar",
    descricao: "Especificações inconsistentes, promessas genéricas e detalhes que o anúncio prefere não mostrar.",
  },
  {
    slug: "radar-do-setor",
    nome: "Radar do Setor",
    descricao: "Notícias, números e mudanças que afetam quem compra, usa ou indica equipamentos.",
  },
  {
    slug: "pergunta-do-radar",
    nome: "Pergunta do Radar",
    descricao: "Enquetes rápidas para entender o que interessa e o que trava a decisão de quem segue o canal.",
  },
];
