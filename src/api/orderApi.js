export async function submitOrder(order) {
  // Демо-обработчик. Здесь можно подключить POST /api/orders.
  await new Promise(resolve => setTimeout(resolve, 450));
  return { accepted: Boolean(order.name && order.email && order.phone) };
}
