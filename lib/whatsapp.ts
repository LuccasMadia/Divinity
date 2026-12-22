// Site demonstrativo: o pedido de teste cai no WhatsApp do autor, o mesmo
// número publicado em luccasmadia.com.br. Único lugar onde ele aparece.
export const WHATSAPP_NUMBER = "5567998746300";

export function buildWhatsAppUrl(productName: string, size: string): string {
  const message = `Olá! Estou vendo o site demonstrativo Divinity e testei o pedido: ${productName}, tamanho ${size}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
