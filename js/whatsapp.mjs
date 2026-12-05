// WhatsApp booking links. Every link on the page is one of these messages,
// so the clinic can tell where a conversation started.

export const PHONE = "5583998715790";

export const MESSAGES = {
  pedido: "Olá! Tenho um pedido de exame e gostaria de agendar.",
  duvida: "Olá! Gostaria de tirar uma dúvida sobre exames.",
  volante: "Olá! Gostaria de agendar um exame volante.",
};

export const EXAM_MESSAGES = {
  ultrassom: "Olá! Gostaria de agendar uma ultrassonografia.",
  eco: "Olá! Gostaria de agendar um ecocardiograma.",
  eletro: "Olá! Gostaria de agendar um eletrocardiograma.",
  cistocentese: "Olá! Gostaria de agendar uma cistocentese guiada.",
  raiox: "Olá! Gostaria de agendar um raio-X volante.",
};

export function whatsappLink(text) {
  return `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(text)}`;
}
