const menu =
document.querySelector(".menu-toggle");

const nav =
document.querySelector(".nav-links");

menu.addEventListener("click",()=>{

nav.classList.toggle("active");

});

document.querySelectorAll(".nav-links a")
.forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("active");

});

});

const header =
document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow=

"0 5px 20px rgba(0,0,0,.1)";

}

else{

header.style.boxShadow="none";

}

});

const slider = document.querySelector(".slider");

const next = document.querySelector(".next");

const prev = document.querySelector(".prev");

let current = 0;

const slideWidth = 325;

next.addEventListener("click", () => {

    const slides = document.querySelectorAll(".slide");

    if(current < slides.length - 3){

        current++;

        slider.style.transform =
        `translateX(-${current * slideWidth}px)`;

    }

});

prev.addEventListener("click", () => {

    if(current > 0){

        current--;

        slider.style.transform =
        `translateX(-${current * slideWidth}px)`;

    }

});

setInterval(() => {

    const slides = document.querySelectorAll(".slide");

    if(current >= slides.length - 3){

        current = -1;

    }

    current++;

    slider.style.transform =
    `translateX(-${current * slideWidth}px)`;

},4000);

const cartIcon = document.querySelector(".cart-icon");

const cartSidebar = document.querySelector(".cart-sidebar");

const closeCart = document.querySelector(".close-cart");

const overlay = document.querySelector(".cart-overlay");

cartIcon.addEventListener("click",()=>{

    cartSidebar.classList.add("active");

    overlay.classList.add("active");

});

closeCart.addEventListener("click",()=>{

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

});

overlay.addEventListener("click",()=>{

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

});

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-footer span");
const cartCount = document.querySelector(".cart-count");
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existing = cart.find(item => item.name === name);

        if(existing){

            existing.qty++;

        }else{

            cart.push({

                name,
                price,
                qty:1

            });

        }

        saveCart();

        renderCart();

    });

});
function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

}

function renderCart(){

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        count += item.qty;

        cartItems.innerHTML += `

        <div class="cart-product">

            <h4>${item.name}</h4>

            <p>$${item.price}</p>

            <div class="cart-controls">

                <button class="minus" data-index="${index}">−</button>

                <span>${item.qty}</span>

                <button class="plus" data-index="${index}">+</button>

                <button class="remove" data-index="${index}">✕</button>

            </div>

        </div>

        `;

    });

    cartTotal.textContent = "$" + total;

    cartCount.textContent = count;

    updateButtons();

}

function updateButtons(){

    document.querySelectorAll(".plus").forEach(button=>{

        button.onclick=()=>{

            cart[button.dataset.index].qty++;

            saveCart();

            renderCart();

        }

    });

    document.querySelectorAll(".minus").forEach(button=>{

        button.onclick=()=>{

            const item = cart[button.dataset.index];

            item.qty--;

            if(item.qty<=0){

                cart.splice(button.dataset.index,1);

            }

            saveCart();

            renderCart();

        }

    });

    document.querySelectorAll(".remove").forEach(button=>{

        button.onclick=()=>{

            cart.splice(button.dataset.index,1);

            saveCart();

            renderCart();

        }

    });

}
renderCart();

const contactForm = document.querySelector(".contact form");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    contactForm.reset();

});