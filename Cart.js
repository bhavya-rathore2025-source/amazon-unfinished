export let Cart = JSON.parse(localStorage.getItem('cart'))
if (!Cart) {
  Cart = [
    {
      productNAME: 'Intermediate Size Basketball',
      productID: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '1',
    },
    {
      productNAME: 'Adults Plain Cotton T-Shirt - 2 Pack',
      productID: '83d4ca15-0f35-48f5-b7a3-1ea210004f2e',
      quantity: 2,
      deliveryOptionId: '2',
    },
  ]
}
/*[
  {
    productNAME: 'Intermediate Size Basketball',
    productID: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1,
  },
  {
    productNAME: 'Adults Plain Cotton T-Shirt - 2 Pack',
    productID: '83d4ca15-0f35-48f5-b7a3-1ea210004f2e',
    quantity: 2,
  },
]*/
export function inputElement(button) {
  let value
  document.querySelectorAll('.inputAmount').forEach((input) => {
    if (input.dataset.inputId === button.dataset.productId) {
      if (input.value === '') {
        value = 1
      } else {
        value = input.value
        value = Number(value)
      }
    }
  })
  return value
}
export function deleteProduct(buttonid) {
  let newCart = []
  Cart.forEach((product) => {
    if (product.productID !== buttonid) {
      newCart.push(product)
    }
  })
  Cart = newCart
}
let cartQuantity = []
export function cartQuantityupdate(productid1, newQunatity) {
  Cart.forEach((product) => {
    if (product.productID === productid1) {
      product.quantity = Number(newQunatity)
      localStorage.setItem('cart', JSON.stringify(Cart))
    }
  })
}
