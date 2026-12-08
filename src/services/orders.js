
const API_URL = import.meta.env.VITE_API_URL;

export async function createOrder(customer, items) {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      customer,
      items: items.map((item) => ({
        id: item.id,
        quantity: item.quantity
      }))
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Unable to place your order.');
  }

  return data.order;
}
