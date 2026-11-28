
document.addEventListener("DOMContentLoaded", function () {

    // 1. Smart POS Product Search
    const posSearch = document.querySelector("#posSearch");

    if (posSearch) {
        posSearch.addEventListener("input", function () {

            document.querySelectorAll("#posProducts .product-tile")
                .forEach(function (item) {

                    item.classList.toggle(
                        "hidden",
                        !item.innerText.toLowerCase()
                            .includes(posSearch.value.toLowerCase())
                    );

                });
        });
    }


    // 2. Wishlist Product Search
    const wishlistSearch = document.querySelector("#wishlistSearch");

    if (wishlistSearch) {
        wishlistSearch.addEventListener("input", function () {

            document.querySelectorAll("#wishlistGrid .feature-card")
                .forEach(function (item) {

                    item.classList.toggle(
                        "hidden",
                        !item.innerText.toLowerCase()
                            .includes(wishlistSearch.value.toLowerCase())
                    );

                });
        });
    }


    // 3. Customer Search
    document.querySelectorAll("[data-filter-table]")
        .forEach(function (search) {

            search.addEventListener("input", function () {

                const table = document.querySelector(
                    search.dataset.filterTable
                );

                if (!table) return;

                table.querySelectorAll("tbody tr")
                    .forEach(function (row) {

                        row.classList.toggle(
                            "hidden",
                            !row.innerText.toLowerCase()
                                .includes(search.value.toLowerCase())
                        );

                    });
            });
        });


    // 4. Add and Remove Wishlist
    document.querySelectorAll("[data-wishlist]")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                const added = button.dataset.added === "true";

                button.dataset.added = String(!added);

                button.textContent = added
                    ? "♡ Add to wishlist"
                    : "♥ Added to wishlist";

                button.classList.toggle("button-primary", !added);

            });
        });


    // 5. Smart POS Cart
    const cart = {};

    const cartLines = document.querySelector("#cartLines");
    const subtotalEl = document.querySelector("#cartSubtotal");
    const totalEl = document.querySelector("#cartTotal");

    function money(amount) {
        return "৳" + amount.toFixed(2);
    }


    // Display Cart
    function renderCart() {

        if (!cartLines) return;

        const items = Object.values(cart);

        if (items.length === 0) {

            cartLines.innerHTML =
                '<div class="empty-state">Your cart is empty.<br>Choose a product to get started.</div>';

        } else {

            cartLines.innerHTML = items.map(function (item) {

                return `
                    <div class="cart-line">

                        <div>
                            <strong>${item.name}</strong>

                            <small>${money(item.price)} each</small>

                            <div class="qty-controls">

                                <button data-action="minus"
                                    data-name="${item.name}">−</button>

                                <span>${item.qty}</span>

                                <button data-action="plus"
                                    data-name="${item.name}">+</button>

                                <button data-action="remove"
                                    data-name="${item.name}">×</button>

                            </div>
                        </div>

                        <strong>
                            ${money(item.price * item.qty)}
                        </strong>

                    </div>
                `;

            }).join("");
        }

        const subtotal = items.reduce(function (sum, item) {

            return sum + item.price * item.qty;

        }, 0);

        if (subtotalEl) {
            subtotalEl.textContent = money(subtotal);
        }

        if (totalEl) {
            totalEl.textContent = money(subtotal);
        }
    }


    // Add Product to Cart
    document.querySelectorAll("[data-product-name]")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                const name = button.dataset.productName;
                const price = Number(button.dataset.productPrice);

                if (!cart[name]) {

                    cart[name] = {
                        name: name,
                        price: price,
                        qty: 0
                    };

                }

                cart[name].qty++;

                renderCart();

            });
        });


    // Increase, Decrease and Remove Product
    if (cartLines) {

        cartLines.addEventListener("click", function (event) {

            const button = event.target.closest("button[data-action]");

            if (!button) return;

            const name = button.dataset.name;
            const item = cart[name];

            if (!item) return;

            if (button.dataset.action === "plus") {
                item.qty++;
            }

            if (button.dataset.action === "minus") {
                item.qty--;
            }

            if (button.dataset.action === "remove" || item.qty <= 0) {
                delete cart[name];
            }

            renderCart();

        });
    }


    // 6. Complete Checkout
    const checkout = document.querySelector("#checkoutButton");

    if (checkout) {

        checkout.addEventListener("click", function () {

            const items = Object.values(cart);

            if (items.length === 0) {

                alert("Your cart is empty. Please add a product first.");

                return;
            }

            const total = items.reduce(function (sum, item) {

                return sum + item.price * item.qty;

            }, 0);

            const receipt = items.map(function (item) {

                return `${item.name} x ${item.qty} = ${money(item.price * item.qty)}`;

            }).join("\n");

            alert(
                "DEMO RECEIPT\n\n" +
                receipt +
                "\n\nTotal: " + money(total) +
                "\n\nNo real payment was processed."
            );

            Object.keys(cart).forEach(function (key) {

                delete cart[key];

            });

            renderCart();

        });
    }

});
