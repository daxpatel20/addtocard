let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContainer = document.getElementById("cart-container");
let finalTotal = document.getElementById("Total");
let lsTotal = document.getElementById("lsTotal");
let cartcount = document.getElementById("cartcount");


const updateQuantity = (idx, value) => {
  cart[idx].quantity += value;

  if (cart[idx].quantity < 1) {
    removeproducts(idx);
  } else {
    saveLocal();
    displayCart();
  }
};


function updateCartCount() {
  cartcount.innerHTML = cart.length;
}


function clrCart() {
  localStorage.removeItem("cart");
  cart = [];
  displayCart();
  updateCartCount();
}


function saveLocal() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


function removeproducts(idx) {
  cart.splice(idx, 1);
  saveLocal();
  displayCart();
  updateCartCount();
}


function displayCart() {
  let subTotal = 0;
  cartContainer.innerHTML = "";

  let cartTotals = document.querySelector(".cart-totals");
  cartTotals.style.display = cart.length === 0 ? "none" : "block";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="text-center py-5">
        <h2 class="text-muted">Your cart is empty</h2>
        <p>Please add some products.</p>
        <a href="./index.html" class="custom-btn btn-14 mt-3">BACK</a>
      </div>
    `;
    return;
  }

  cart.forEach((product, idx) => {
    let totalPrice = product.price * product.quantity;
    subTotal += totalPrice;

    cartContainer.innerHTML += `
      <div class="row align-items-center my-3 p-3 border rounded shadow-sm flex-wrap">

        <div class="col-12 col-sm-3 col-md-2 text-center mb-2 mb-md-0">
          <img src="${product.imgurl}" class="img-fluid rounded">
        </div>

        <div class="col-12 col-sm-3 col-md-2 text-center mb-2 mb-md-0">
          <h5>${product.name}</h5>
        </div>

        <div class="col-12 col-sm-3 col-md-2 text-center mb-2 mb-md-0">
          <h5>$${product.price}</h5>
        </div>

        <div class="col-12 col-sm-3 col-md-2 text-center mb-2 mb-md-0">
          <div class="d-flex justify-content-center align-items-center flex-wrap">
            <button class="border-0 bg-body-secondary fw-bold button mb-1"
                    onclick="updateQuantity(${idx}, -1)">
              <i class="ri-subtract-line"></i>
            </button>

            <span class="fw-bold mx-2 mb-1">${product.quantity}</span>

            <button class="border-0 bg-body-secondary fw-bold button mb-1"
                    onclick="updateQuantity(${idx}, 1)">
              <i class="ri-add-line"></i>
            </button>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-md-2 text-center mb-2 mb-md-0">
          <h4 class="text-success">$${totalPrice}</h4>
        </div>

        <div class="col-12 col-sm-6 col-md-2 text-center mb-2 mb-md-0">
          <button class="btn btn-danger btn-lg" onclick="removeproducts(${idx})">
            <i class="ri-delete-bin-5-line"></i>
          </button>
        </div>

      </div>
    `;
  });

  finalTotal.innerHTML = `$${subTotal}`;
  lsTotal.innerHTML = `$${subTotal}`;
  updateCartCount();
}



document.addEventListener("DOMContentLoaded", () => {
  displayCart();
  updateCartCount();
});
