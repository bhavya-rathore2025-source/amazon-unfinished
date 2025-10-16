import { Cart, deleteProduct, cartQuantityupdate } from './Cart.js'
import { products } from './javascript-amazon-project-main/data/products.js'
import { updateQuantity } from './utils.js'
import { deliveryOption } from './deleviery_option.js'
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js'

function renderOrder() {
  let html1
  //to get whole information about product by mathing cart id with product id
  Cart.forEach((cartProduct) => {
    let matchingItem
    products.forEach((product) => {
      if (cartProduct.productID === product.id) {
        matchingItem = product
      }
    })
    //geting the delivery option and date of delivery
    let dee
    deliveryOption.forEach((option) => {
      if (option.id === cartProduct.deliveryOptionId) {
        dee = option
      }
    })

    let deliveryString = dateWithDayJS(dee)

    //generating html for products in checkout page
    html1 += `<div class="cart-item-container element-${matchingItem.id}">
            <div class="delivery-date">
              Delivery date: ${deliveryString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image" src="javascript-amazon-project-main/${matchingItem.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingItem.name}
                </div>
                <div class="product-price">
                  $${(matchingItem.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label quantity-${matchingItem.id}" data-quan-id='${matchingItem.id}'>${
      cartProduct.quantity
    }</span>
                  </span>


                  <span class="update-quantity-link link-primary update-link update-${matchingItem.id}" data-update-id='${matchingItem.id}' >
                    Update
                  </span>
                  <input class='inputContain hide input-${matchingItem.id}' data-input-id='${matchingItem.id}'>
                  <span class='save-link hide save-${matchingItem.id}' data-save-id='${matchingItem.id}'>save</span>


                  <span class="delete-quantity-link link-primary " data-but-id='${matchingItem.id}'>
                    Delete
                  </span>
                </div>
              </div>
              <div class="delivery-options">
              <div class="delivery-options-title">
                    Choose a delivery option:
                    
              </div> 
              ${DeliveryHtml(matchingItem, cartProduct, dee)}
              
            </div>  
            </div>
          </div>`

    document.querySelector('.checkoutCenter').innerHTML = updateQuantity()
  })
  document.querySelector('.order-summary').innerHTML = html1
  //delivery option generator
  function DeliveryHtml(matchingItem, cartProduct, dee) {
    console.log(matchingItem.id)
    let html = ''
    deliveryOption.forEach((option) => {
      let deliveryString = dateWithDayJS(option)
      let price
      let isChecked = option.id === cartProduct.deliveryOptionId
      if (option.priceCents === 0) {
        price = 'Free'
      } else {
        price = option.priceCents / 100
      }

      html += `<div class="delivery-options">    
                <input type="radio" ${isChecked ? 'checked' : ''} class="delivery-option-input" name="delivery-option-${matchingItem.id}"
                data-option-id='${matchingItem.id}' data-del-id='${option.id}'>
                <div>
                  <div class="delivery-option-date">
                    ${deliveryString}
                  </div>
                  <div class="delivery-option-price">
                    $${price} - Shipping
                   </div>
                </div>
              </div>
                  `
    })

    return html
  }
  //function for save and update links
  function hideLink(id) {
    document.querySelector(`.save-${id}`).classList.remove('hide')
    document.querySelector(`.update-${id}`).classList.add('hide')
    document.querySelector(`.input-${id}`).classList.remove('hide')
  }
  function showLink(id) {
    document.querySelector(`.update-${id}`).classList.remove('hide')
    document.querySelector(`.save-${id}`).classList.add('hide')
    document.querySelector(`.input-${id}`).classList.add('hide')
  }
  //delete button
  document.querySelectorAll('.delete-quantity-link').forEach((deleteLink) => {
    let buttonid = deleteLink.dataset.butId

    deleteLink.addEventListener('click', () => {
      deleteProduct(buttonid)

      localStorage.setItem('cart', JSON.stringify(Cart))
      renderOrder()
      checkoutHeader()
      orderSummary()
    })
  })
  //functions for save link and update link
  document.querySelectorAll('.update-link').forEach((link) => {
    link.addEventListener('click', () => {
      hideLink(link.dataset.updateId)
    })
  })

  document.querySelectorAll('.save-link').forEach((link) => {
    link.addEventListener('click', () => {
      showLink(link.dataset.saveId)
      update_quantity(link.dataset.saveId)
      orderSummary()
      checkoutHeader()
    })
  })
  //function for updating cart quantity
  function update_quantity(id) {
    Cart.forEach((product) => {
      if (product.productID === id) {
        let newQunatity = document.querySelector(`.input-${id}`).value
        cartQuantityupdate(id, newQunatity)
        renderOrder()
      }
    })
  }
  //changing delivery option
  document.querySelectorAll('.delivery-option-input').forEach((option) => {
    option.addEventListener('click', () => {
      Cart.forEach((product) => {
        if (product.productID === option.dataset.optionId) {
          product.deliveryOptionId = option.dataset.delId
        }
      })
      localStorage.setItem('cart', JSON.stringify(Cart))
      renderOrder()
      orderSummary()
    })
  })
}
renderOrder()
orderSummary()
//payment summary
function orderSummary() {
  let orderHtml
  let totalPrice = 0
  let totalQuantity = 0
  let totalDeliveryPrice = 0
  Cart.forEach((cartProduct) => {
    totalQuantity += cartProduct.quantity
    if (cartProduct.deliveryOptionId === '1') {
      totalDeliveryPrice += 0
    } else if (cartProduct.deliveryOptionId === '2') {
      totalDeliveryPrice += 4.99
    } else if (cartProduct.deliveryOptionId === '3') {
      totalDeliveryPrice += 9.99
    }
    products.forEach((product) => {
      if (cartProduct.productID === product.id) {
        totalPrice += product.priceCents * cartProduct.quantity
      }
    })
  })
  totalPrice = (totalPrice / 100).toFixed(2)
  totalPrice = Number(totalPrice)
  totalDeliveryPrice = Number(totalDeliveryPrice)
  let taxamo = (0.1 * (totalPrice + totalDeliveryPrice)).toFixed(2)
  let btax = (totalPrice + totalDeliveryPrice).toFixed(2)
  console.log(taxamo, btax)
  let tx = Number(taxamo) + Number(btax)
  console.log(tx)
  orderHtml = `
  <div class="payment-summary-title">
                      Order Summary
                  </div>

                  <div class="payment-summary-row">
                      <div>Items (${totalQuantity}):</div>
                      <div class="payment-summary-money">$${totalPrice}</div>
                  </div>

                  <div class="payment-summary-row">
                      <div>Shipping &amp; handling:</div>
                      <div class="payment-summary-money">$${totalDeliveryPrice}</div>
                  </div>

                  <div class="payment-summary-row subtotal-row">
                      <div>Total before tax:</div>
                      <div class="payment-summary-money">$${(totalPrice + totalDeliveryPrice).toFixed(2)}</div>
                  </div>

                  <div class="payment-summary-row">
                      <div>Estimated tax (10%):</div>
                      <div class="payment-summary-money">$${(0.1 * (Number(totalPrice) + Number(totalDeliveryPrice))).toFixed(2)}</div>
                  </div>

                  <div class="payment-summary-row total-row">
                      <div>Order total:</div>
                      <div class="payment-summary-money">$${tx.toFixed(2)}</div>
                  </div>

                  <button class="place-order-button button-primary">
                      Place your order
                  </button>`
  document.querySelector('.payment-summary').innerHTML = orderHtml
}
checkoutHeader()
function checkoutHeader() {
  document.querySelector('.checkoutCenter').innerHTML = updateQuantity()
}
function dateWithDayJS(option) {
  let today = dayjs()
  let totalDays = option.deliverDays
  let deliveryDate = today.add(totalDays, 'days')
  if (deliveryDate.format('dddd') === 'Saturday') {
    deliveryDate = today.add(totalDays + 2, 'days')
  } else if (deliveryDate.format('dddd') === 'Sunday') {
    deliveryDate = today.add(totalDays + 1, 'days')
  }
  let returnElement = deliveryDate.format('dddd, MMMM D')
  return returnElement
}
