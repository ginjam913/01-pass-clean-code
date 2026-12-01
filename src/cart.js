function total(items) {
  if (!Array.isArray(items)) throw new TypeError('items must be an array');
  return items.reduce((sum, item) => {
    const itemTotal = Math.round(item.price * 100) * item.quantity;
    return sum + itemTotal;
  }, 0) / 100;
}
