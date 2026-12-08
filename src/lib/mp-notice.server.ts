import { fulfillLicense } from "@/lib/license.server";
import { confirmPayment, normalizePaymentId } from "@/lib/mp.functions";
import { getProduct } from "@/lib/products";

/**
 * Aviso de Mercado Pago (webhook). Del aviso solo se usa el número: el pago se
 * vuelve a leer de la API de Mercado Pago, así que un aviso falso no entrega nada.
 */
export async function handlePaymentNotice(rawId: string) {
  const paymentId = normalizePaymentId(rawId);
  if (!paymentId) return;
  const result = await confirmPayment(paymentId, "");
  if (!result.ok || !result.unlocked) return;
  if (getProduct(result.productId)?.kind !== "license") return;
  await fulfillLicense({
    paymentId: result.paymentId || paymentId,
    productId: result.productId,
    account: result.account,
    payerEmail: result.email,
  });
}
