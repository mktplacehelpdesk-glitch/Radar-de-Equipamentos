export interface FaqItem {
  pergunta: string;
  resposta: string;
}

/** Fonte única do FAQ visível na página (SPEC.md, seção 6 e 12 — sem JSON-LD FAQPage). */
export const faq: FaqItem[] = [
  {
    pergunta: "O canal é gratuito?",
    resposta: "Sim. Seguir o Radar de Equipamentos no WhatsApp não tem nenhum custo.",
  },
  {
    pergunta: "É um grupo? Vou receber muitas mensagens?",
    resposta:
      "Não. É um canal de transmissão: só a equipe do Radar publica, e você não vê nem recebe mensagens de outros seguidores. As notificações são controladas direto nas configurações do canal, como em qualquer canal do WhatsApp.",
  },
  {
    pergunta: "Meu número fica visível?",
    resposta:
      "Seu número não fica visível para outros seguidores. Administradores que já têm você salvo nos contatos podem ver seu perfil e número.",
  },
  {
    pergunta: "O Radar publica apenas ofertas?",
    resposta:
      "Não. A curadoria prioriza contexto, comparativos e critérios de decisão. Produtos aparecem quando fazem sentido nesse contexto — não como lista contínua de ofertas.",
  },
  {
    pergunta: "Com que frequência vocês publicam?",
    resposta:
      "Inicialmente, três vezes por semana — segundas, quartas e sextas. Conteúdos extras entram fora desse ritmo apenas quando surge alguma novidade realmente relevante para quem segue o canal.",
  },
  {
    pergunta: "O canal vende equipamentos?",
    resposta:
      "Não. O Radar não realiza a venda dos equipamentos. Alguns conteúdos podem indicar links de terceiros ou afiliados, sempre identificados. Compra, pagamento, entrega e garantia são tratados na plataforma ou com o vendedor responsável.",
  },
];
