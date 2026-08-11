import { privacyNotice } from "../config/site.config";

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

/** Fonte única do FAQ visível na página (SPEC.md, seção 6 e 12 — sem JSON-LD FAQPage). */
export const faq: FaqItem[] = [
  {
    pergunta: "É realmente gratuito?",
    resposta: "Sim. Você não paga para entrar nem para permanecer no grupo.",
  },
  {
    pergunta: "Quem pode enviar mensagens?",
    resposta:
      "Somente os administradores publicam. O grupo foi criado para receber achados e análises curtas, não conversa paralela.",
  },
  {
    pergunta: "Quantas mensagens vou receber?",
    resposta:
      "Não publicamos apenas para preencher calendário. Entram ofertas e achados que mereçam atenção. Você também pode silenciar as notificações quando quiser.",
  },
  {
    pergunta: "As ofertas são exclusivas?",
    resposta:
      "Não prometemos exclusividade quando ela não existe. O valor do Radar está em encontrar, selecionar e explicar rapidamente a oportunidade. Preço, frete e estoque podem mudar.",
  },
  {
    pergunta: "O Radar vende os equipamentos?",
    resposta:
      "Não. A compra é feita diretamente na loja ou marketplace indicado. Pagamento, entrega, garantia e suporte são responsabilidade do vendedor escolhido.",
  },
  {
    pergunta: "Os links são de afiliado?",
    resposta:
      "Alguns podem ser. O Radar pode receber comissão por compras elegíveis, sem alterar o preço para o comprador. Esse tipo de link é sempre identificado.",
  },
  {
    pergunta: "Meu número fica visível?",
    resposta: privacyNotice,
  },
];
