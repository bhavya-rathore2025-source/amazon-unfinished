import { Cart, inputElement } from './Cart.js'
import { products } from './javascript-amazon-project-main/data/products.js'
import { updateQuantity } from './utils.js'

/*function updateQuantity() {
  let cartQuantity = 0
  Cart.forEach((product) => {
    cartQuantity += product.quantity
  })
  return cartQuantity
}*/

let html = ''

products.forEach((product) => {
  html += `
    <div style="border-right: solid;">
      <div><img class="showCaseImages" src="javascript-amazon-project-main/${product.image}" alt=""></div>
        <div style="height: 55px; width: 185px;">
          <p class="showCaseText">${product.name}</p></div>
          <div style="margin-top: 0px;">
                <img class="showCaseRatings" src="javascript-amazon-project-main/images/ratings/rating-${product.rating.stars * 10}.png" alt="">
                <p class="ratingText">${product.rating.count}</p>
                <p class="amountText">$${(product.priceCents / 100).toFixed(2)}</p>
          </div>
            <input data-input-id='${product.id}' class="inputAmount" type="number">
            <button class="addToButton" data-product-name='${product.name}' data-product-id='${product.id}'>Add to Cart</button>
    </div>
  `
})

let matchingItem
document.querySelector('.productsBody').innerHTML = html
addToCart()

export function addToCart() {
  document.querySelectorAll('.addToButton').forEach((buttonElement) => {
    buttonElement.addEventListener('click', () => {
      Cart.forEach((item) => {
        if (item.productID === buttonElement.dataset.productId) {
          matchingItem = item
        }
      })
      let quantity1 = inputElement(buttonElement)
      if (matchingItem) {
        matchingItem.quantity += quantity1
        matchingItem = false
      } else {
        Cart.push({
          productNAME: buttonElement.dataset.productName,
          productID: buttonElement.dataset.productId,
          quantity: quantity1,
          deliveryOptionId: '1',
        })
      }

      document.querySelector('.cartQuantity').innerHTML = updateQuantity()

      console.log(Cart)
      localStorage.setItem('cart', JSON.stringify(Cart))
    })
  })
}
document.querySelector('.cartQuantity').innerHTML = updateQuantity()
