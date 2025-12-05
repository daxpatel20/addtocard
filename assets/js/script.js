let products = [
    {
        id: 1,
        name: "Meatigo Premium ",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 200,
        imgurl: "./assets/img/1.png",
    },
    {
        id: 2,
        name: "Muffets & Tuffets Whole",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 310,
        imgurl: "./assets/img/2.png",
    },
    {
        id: 3,
        name: "peanut butter",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 260,
        imgurl: "./assets/img/3.png",
    },
    {
        id: 4,
        name: "jowar stick",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 250,
        imgurl: "./assets/img/4.png",
    },
    {
        id: 5,
        name: "potato chips",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 100,
        imgurl: "./assets/img/5.png",
    },
    {
        id: 6,
        name: "mango drink",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 571,
        imgurl: "./assets/img/22.png",
    },
    {
        id: 7,
        name: "gold milk",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 580,
        imgurl: "./assets/img/7.png",
    },
    {
        id: 8,
        name: "long time milk",
        des: "Lollipop cake chocolate chocolate cake dessert jujubes. Shortbread sugar plum dessert powder cookie sweet",
        price: 140,
        imgurl: "./assets/img/8.png",
    },

]

let cartcount = document.getElementById("cartCount");


let cart = JSON.parse(localStorage.getItem("cart")) || [];

const prodducrtrow = document.getElementById("prodducrtrow");

function addToCart(productId) {

    const product = products.find((pro) => {
        return pro.id === productId;
    })

    product.quantity = 1;

    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))
    updateCartCount();



    Swal.fire("your order has been placed ");
}



function updateCartCount() {
    cartcount.innerHTML = cart.length;
}


products.forEach((pro, idx) => {
    prodducrtrow.innerHTML += `
<div class="swiper-slide">
    <div class="h-100">
        <div class="product-card p-4 rounded-4 h-100">

            <div class="product-image text-center">
                <img src="${pro.imgurl}" class="img-fluid product-img w-100" alt="...">
            </div>

            <div class="card-body mt-3">
                <h5 class="card-title fw-bold">${pro.name}</h5>
                <p class="card-text text-secondary">${pro.des}</p>
                <h4 class="price my-2">$${pro.price}</h4>

                <div class="d-flex justify-content-between align-items-center">
                    <a class="text-dark heart-btn"
                        onclick="toggleFavorite(${pro.id}, this)">
                        <i class="ri-heart-fill"></i>
                    </a>

                    <div>
                        <button class="btn btn-success" onclick="addToCart(${pro.id})">
                            <i class="ri-shopping-cart-fill"></i>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </div>
</div>
`
})


updateCartCount();

var swiper = new Swiper(".mySwiper", {
    loop: true,
    speed: 3000,
    slidesPerView: 3,       // Default for large screens
    spaceBetween: 30,
    freeMode: true,
    freeModeMomentum: false,
    autoplay: {
        delay: 0,
        disableOnInteraction: false
    },
    breakpoints: {

        0: {
            slidesPerView: 1,
            spaceBetween: 10
        },

        576: {
            slidesPerView: 2,
            spaceBetween: 20
        },

        768: {
            slidesPerView: 3,
            spaceBetween: 30
        },

        1200: {
            slidesPerView: 4,
            spaceBetween: 40
        }
    }
});
