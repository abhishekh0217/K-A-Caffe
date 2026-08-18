/* =========================================
   K&A CAFE TABLE
   MENU + CART + WHATSAPP ORDER
========================================= */


/* ================= CART DATA ================= */

let cart = [];


/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("mobile-open");

}


/* ================= MENU FILTER ================= */

function filterMenu(category, button) {

    const cards =
        document.querySelectorAll(".food-card");

    const buttons =
        document.querySelectorAll(".category");


    buttons.forEach(btn => {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    cards.forEach(card => {

        const itemCategory =
            card.dataset.category;


        if (
            category === "all" ||
            itemCategory === category
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


/* ================= ADD TO CART ================= */

function addToCart(button) {

    const card =
        button.closest(".food-card");


    const name =
        card.dataset.name;

    const price =
        Number(card.dataset.price);


    const existingItem =
        cart.find(item => item.name === name);


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }


    updateCart();


    // Small visual feedback

    const oldText =
        button.innerText;

    button.innerText = "Added ✓";


    setTimeout(() => {

        button.innerText = oldText;

    }, 1000);

}


/* ================= UPDATE CART ================= */

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

    });


    cartCount.innerText = count;

    cartTotal.innerText =
        "₹" + total;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div>🛒</div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add something delicious
                    from our menu.
                </p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;


        const div =
            document.createElement("div");


        div.className = "cart-item";


        div.innerHTML = `

            <div>

                <h4>
                    ${item.name}
                </h4>

                <div class="cart-item-price">
                    ₹${item.price}
                </div>


                <div class="quantity-controls">

                    <button
                        onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>

            </div>


            <div style="text-align:right">

                <strong style="color:#c9a96a">
                    ₹${itemTotal}
                </strong>

                <br>

                <button
                    class="remove-item"
                    onclick="removeItem(${index})">

                    Remove

                </button>

            </div>

        `;


        cartItems.appendChild(div);

    });

}


/* ================= CHANGE QUANTITY ================= */

function changeQuantity(index, amount) {

    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


/* ================= REMOVE ITEM ================= */

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


/* ================= OPEN CART ================= */

function openCart() {

    document
        .getElementById("cartPanel")
        .classList.add("show");


    document
        .getElementById("cartOverlay")
        .classList.add("show");

}


/* ================= CLOSE CART ================= */

function closeCart() {

    document
        .getElementById("cartPanel")
        .classList.remove("show");


    document
        .getElementById("cartOverlay")
        .classList.remove("show");

}


/* ================= CHECKOUT ================= */

function openCheckout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty. Please add some food first."
        );

        return;

    }


    let total = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });


    document
        .getElementById("checkoutTotal")
        .innerText = "₹" + total;


    closeCart();


    document
        .getElementById("checkoutModal")
        .classList.add("show");


    document.body.style.overflow = "hidden";

}


function closeCheckout() {

    document
        .getElementById("checkoutModal")
        .classList.remove("show");


    document.body.style.overflow = "auto";

}


/* ================= WHATSAPP ORDER ================= */

document
    .getElementById("orderForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById("orderName")
                .value.trim();


        const phone =
            document
                .getElementById("orderPhone")
                .value.trim();


        const orderType =
            document
                .getElementById("orderType")
                .value;


        const request =
            document
                .getElementById("orderRequest")
                .value.trim();


        if (!/^[0-9]{10}$/.test(phone)) {

            alert(
                "Please enter a valid 10 digit mobile number."
            );

            return;

        }


        let message =

`🍽️ *NEW ORDER — K&A CAFE TABLE*

━━━━━━━━━━━━━━

👤 *Customer:* ${name}

📱 *Mobile:* ${phone}

🍴 *Order Type:* ${orderType}

━━━━━━━━━━━━━━

*ITEMS*

`;


        let total = 0;


        cart.forEach(item => {

            const itemTotal =
                item.price * item.quantity;


            total += itemTotal;


            message +=
                `• ${item.name} × ${item.quantity} — ₹${itemTotal}\n`;

        });


        message +=

`
━━━━━━━━━━━━━━

💰 *TOTAL: ₹${total}*

${request ? `📝 *Special Request:* ${request}\n` : ""}

📍 *K&A CAFE TABLE*
Chaukaghat, Varanasi

Thank you ❤️`;


        const whatsappURL =
            "https://wa.me/919277060493?text=" +
            encodeURIComponent(message);


        window.open(
            whatsappURL,
            "_blank"
        );


        // Clear cart after order

        cart = [];

        updateCart();

        closeCheckout();

    });


/* ================= BOOKING ================= */

const bookingModal =
    document.getElementById("bookingModal");


function openBooking() {

    bookingModal.classList.add("show");

    document.body.style.overflow = "hidden";


    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    document
        .getElementById("date")
        .min = today;

}


function closeBooking() {

    bookingModal.classList.remove("show");

    document.body.style.overflow = "auto";

}


/* ================= RESERVATION ================= */

document
    .getElementById("bookingForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById("name")
                .value.trim();


        const phone =
            document
                .getElementById("phone")
                .value.trim();


        const date =
            document
                .getElementById("date")
                .value;


        const time =
            document
                .getElementById("time")
                .value;


        const guests =
            document
                .getElementById("guests")
                .value;


        const request =
            document
                .getElementById("request")
                .value.trim();


        if (!/^[0-9]{10}$/.test(phone)) {

            alert(
                "Please enter a valid 10 digit mobile number."
            );

            return;

        }


        const formattedDate =
            new Date(date + "T00:00:00")
                .toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "long",
                        year: "numeric"
                    }
                );


        const message =

`✨ *TABLE RESERVATION*

*K&A CAFE TABLE*

━━━━━━━━━━━━━━

👤 *Name:* ${name}

📱 *Mobile:* ${phone}

📅 *Date:* ${formattedDate}

⏰ *Time:* ${time}

👥 *Guests:* ${guests}

${request ? `📝 *Special Request:* ${request}` : ""}

━━━━━━━━━━━━━━

📍 Chaukaghat, Varanasi

❤️ Where Every Table Becomes a Memory.`;


        const whatsappURL =
            "https://wa.me/919277060493?text=" +
            encodeURIComponent(message);


        window.open(
            whatsappURL,
            "_blank"
        );

        closeBooking();

    });


/* ================= ESC CLOSE ================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeCart();
            closeCheckout();
            closeBooking();

        }

    }
);


/* ================= MOBILE NAV CLOSE ================= */

document
    .querySelectorAll("#navMenu a")
    .forEach(link => {

        link.addEventListener(
            "click",
            function() {

                document
                    .getElementById("navMenu")
                    .classList
                    .remove("mobile-open");

            }
        );

    });


/* ================= INITIAL CART ================= */

updateCart();