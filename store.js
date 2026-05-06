if (document.readyState == 'loading') {
    document.addEventListener('DOMContentLoaded', ready)
} else {
    ready()
}

function ready() {
    var savedTotal = localStorage.getItem('savedTotal');
    var savedCount = localStorage.getItem('savedCount');

    if (savedTotal) {
        document.getElementsByClassName('cart-total-price')[0].innerText = '$' + savedTotal;
    }
    if (savedCount) {
        document.getElementsByClassName('cart-total-count')[0].innerText = savedCount;
    }
}
    var removeCartItemButtons = document.getElementsByClassName('btn-danger')
    for (var i = 0; i < removeCartItemButtons.length; i++) {
        var button = removeCartItemButtons[i]
        button.addEventListener('click', removeCartItem)
    }
    var quantityInputs = document.getElementsByClassName('cart-quantity-input')
    for (var i = 0; i < quantityInputs.length; i++) {
        var input = quantityInputs[i]
        input.addEventListener('change', quantityChanged)
    }
    var addToCartButtons = document.getElementsByClassName('btn-primary')
    for (var i = 0; i < addToCartButtons.length; i++) {
        var button = addToCartButtons[i]
        if (button.innerText === 'ADD TO CART') {
            button.addEventListener('click', addToCartClicked)
        }
    }
    var purchaseBtn = document.getElementsByClassName('btn-purchase')[0]
    if (purchaseBtn) {
        purchaseBtn.addEventListener('click', purchaseClicked)
    }
function purchaseClicked() {
    alert('Thank you for your purchase')
    var cartItems = document.getElementsByClassName('cart-items')[0]
    if (!cartItems) return;
    
    while (cartItems.hasChildNodes()) {
        cartItems.removeChild(cartItems.firstChild)
    }
    updateCartTotal()
}
function removeCartItem(event) {
    var confirmAction = confirm ("Are you sure you want to remove this item?")
    if (confirmAction){
         var buttonClicked = event.target
    buttonClicked.parentElement.parentElement.remove()
    updateCartTotal()
    }
}
function quantityChanged(event) {
    var input = event.target
    if (isNaN(input.value) || input.value <= 0) {
        var confirmDelet = confirm("Quantity will become zero do you want to remove this item from the cart?")
      if (confirmDelet){
        input.closest('.cart-row').remove();
      }
      else{
  input.value = 1
      }
      
    }
    updateCartTotal()
}
function addToCartClicked(event) {
    var button = event.target
    var shopItem = button.parentElement.parentElement
    var title = shopItem.getElementsByClassName('shop-item-title')[0].innerText
    var price = shopItem.getElementsByClassName('shop-item-price')[0].innerText
    var imageSrc = shopItem.getElementsByClassName('shop-item-image')[0].src
    addItemToCart(title, price, imageSrc)
    updateCartTotal()
}

function addItemToCart(title, price, imageSrc) {
    var cartRow = document.createElement('div')
    cartRow.classList.add('cart-row')
    var cartItems = document.getElementsByClassName('cart-items')[0]
    var cartItemNames = cartItems.getElementsByClassName('cart-item-title')
    for (var i = 0; i < cartItemNames.length; i++) {
        if (cartItemNames[i].innerText == title) {
            var row = cartItemNames[i].closest('.cart-row')
        var quantityInput = row.getElementsByClassName('cart-quantity-input')[0]
        quantityInput.value = parseInt(quantityInput.value) + 1
        updateCartTotal()
            return
        }
    }

    var cartRowContents = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${imageSrc}" width="100" height="100">
            <span class="cart-item-title">${title}</span>
        </div>
        <span class="cart-price cart-column">${price}</span>
        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" value="1">
            <button class="btn btn-danger" type="button">REMOVE</button>
        </div>`
    
    cartRow.innerHTML = cartRowContents
    cartItems.append(cartRow)
        cartRow.getElementsByClassName('btn-danger')[0].addEventListener('click', removeCartItem)
    cartRow.getElementsByClassName('cart-quantity-input')[0].addEventListener('change', quantityChanged)
}

function updateCartTotal() {
    var cartItemContainer = document.getElementsByClassName('cart-items')[0]
    if (!cartItemContainer) return;
    var cartRows = cartItemContainer.getElementsByClassName('cart-row')
    var total = 0
    var totalCount = 0
    for (var i = 0; i < cartRows.length; i++) {
        var cartRow = cartRows[i]
        var priceElement = cartRow.getElementsByClassName('cart-price')[0]
        var quantityElement = cartRow.getElementsByClassName('cart-quantity-input')[0]
        
        if (priceElement && quantityElement) {
            var price = parseFloat(priceElement.innerText.replace('$', ''))
            var quantity =parseInt(quantityElement.value) ;
            total = total + (price * quantity)
            totalCount=totalCount+quantity
        }

    }
    document.getElementsByClassName('cart-total-count') [0].innerText=totalCount;
    total = Math.round(total * 100) / 100
    document.getElementsByClassName('cart-total-price')[0].innerText = '$' + total
    localStorage.setItem('savedTotal', total);
    localStorage.setItem('savedCount', totalCount);
}