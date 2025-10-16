import { Cart } from './Cart.js'
export function updateQuantity() {
  let cartQuantity = 0
  Cart.forEach((product) => {
    cartQuantity += product.quantity
  })
  return cartQuantity
}
