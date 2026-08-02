// Adicionar item no carrinho
export async function addItem(userCart, item) {
  userCart.push(item);
}

// Deletar item do carrinho
export async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

// Calcular o total do carrinho
export async function calculateTotal(userCart) {
  console.log("\nShopee cart total is:");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);

  console.log(`💵 Total: ${result}`);
}

// Remover um item - diminui um item
export async function removeItem(userCart, item) {
  //1. encontrar o índice do item
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  //2. caso não encontre o item
  if (indexFound == -1) {
    console.log("item não encontrado");
    return;
  }

  //3. Item > 1 subtrair um item
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  //4. Item = 1 deletar o item
  if (userCart[indexFound].quantity == 1) {
    userCart.splice(indexFound, 1);
    return;
  }
}

export async function displayCart(userCart) {
  console.log("\nShopee cart list:");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal = ${item.subtotal()}`,
    );
  });
}
