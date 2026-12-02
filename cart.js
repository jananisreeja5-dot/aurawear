
/* =====================================
   AURA WEAR - PRODUCT & CHECKOUT
   IMAGE + QUANTITY + ORDER SUCCESS
===================================== */

(function () {

    /* =====================================
       1. PRODUCT PAGE - CART & WISHLIST
    ===================================== */

    document.addEventListener("click", function (event) {

        const card = event.target.closest(".aura-women-card");

        if (!card) return;

        const cartButton = event.target.closest(".aura-women-cart");
        const actionItem = event.target.closest(".aura-women-actions li");

        if (!cartButton && !actionItem) return;

        event.preventDefault();
        event.stopPropagation();

        const actionText = actionItem
            ? actionItem.innerText.toLowerCase()
            : "add to cart";

        const image = card.querySelector(".aura-img-one");
        const name = card.querySelector(".aura-women-info h3");
        const category = card.querySelector(".aura-women-category");
        const price = card.querySelector(".aura-women-price strong");

        if (!image || !name || !price) return;

        const product = {
            image: image.currentSrc || image.src,
            name: name.innerText.trim(),
            category: category ? category.innerText.trim() : "Fashion",
            price: price.innerText.trim(),
            description: "Premium quality fashion from Aura Wear."
        };

        // WISHLIST
        if (actionText.includes("wishlist")) {

            let wishlist = JSON.parse(
                localStorage.getItem("auraWishlist") || "[]"
            );

            if (!wishlist.some(item => item.name === product.name)) {
                wishlist.push(product);
            }

            localStorage.setItem(
                "auraWishlist",
                JSON.stringify(wishlist)
            );

            alert("Product added to your wishlist!");
            return;
        }

        // ADD TO CART / VIEW DETAILS
        if (
            cartButton ||
            actionText.includes("cart") ||
            actionText.includes("view details")
        ) {

            localStorage.setItem(
                "auraSelectedProduct",
                JSON.stringify(product)
            );

            window.location.href = "card.html";
        }

    }, true);


    /* =====================================
       2. CHECKOUT PAGE
    ===================================== */

    function initCheckout() {

        const form = document.getElementById("orderForm");

        if (!form) return;

        form.noValidate = true;

        // GET PRODUCT DETAILS
        const params = new URLSearchParams(window.location.search);

        let product = null;

        try {
            product = JSON.parse(
                localStorage.getItem("auraSelectedProduct") || "null"
            );
        } catch (error) {
            product = null;
        }

        // URL PRODUCT SUPPORT
        if (!product && params.get("name")) {

            product = {
                name: params.get("name"),
                price: params.get("price") || "0",
                image: params.get("image") || "",
                category: params.get("category") || "Fashion",
                description: "Premium quality fashion from Aura Wear."
            };

            localStorage.setItem(
                "auraSelectedProduct",
                JSON.stringify(product)
            );
        }


        /* =====================================
           3. DISPLAY PRODUCT IMAGE & DETAILS
        ===================================== */

        const imageElement = document.getElementById("productImage");
        const nameElement = document.getElementById("productName");
        const categoryElement = document.getElementById("productCategory");
        const priceElement = document.getElementById("productPrice");
        const detailsElement = document.getElementById("productDetails");

        if (product) {

            if (imageElement) {

                imageElement.src = product.image || "";
                imageElement.alt = product.name || "Selected Product";

                imageElement.style.display = "block";

                imageElement.onerror = function () {
                    console.error(
                        "Product image could not load:",
                        product.image
                    );
                };
            }

            if (nameElement) {
                nameElement.textContent = product.name || "";
            }

            if (categoryElement) {
                categoryElement.textContent = product.category || "Fashion";
            }

            if (priceElement) {
                priceElement.textContent = product.price || "";
            }

            if (detailsElement) {
                detailsElement.textContent = product.description || "";
            }

        } else {

            if (imageElement) {
                imageElement.removeAttribute("src");
                imageElement.alt = "No product selected";
            }
        }


        /* =====================================
           4. QUANTITY & PRICE CALCULATION
        ===================================== */

        const quantityInput = document.getElementById("quantity");
        const minusBtn = document.getElementById("qtyMinus");
        const plusBtn = document.getElementById("qtyPlus");

        const subtotalElement = document.getElementById("subtotal");
        const totalElement = document.getElementById("total");

        // EXTRACT PRODUCT PRICE
        const unitPrice = product
            ? Number(
                String(product.price).replace(/[^\d.]/g, "")
            ) || 0
            : 0;

        function calculateTotal() {

            if (!quantityInput) return 1;

            let quantity = parseInt(quantityInput.value, 10);

            if (isNaN(quantity) || quantity < 1) {
                quantity = 1;
            }

            if (quantity > 99) {
                quantity = 99;
            }

            quantityInput.value = quantity;

            const amount = unitPrice * quantity;

            const formattedAmount =
                "₹" + amount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });

            if (subtotalElement) {
                subtotalElement.textContent = formattedAmount;
            }

            if (totalElement) {
                totalElement.textContent = formattedAmount;
            }

            return quantity;
        }

        // PLUS BUTTON
        if (plusBtn && quantityInput) {

            plusBtn.addEventListener("click", function (event) {

                event.preventDefault();

                let quantity = parseInt(quantityInput.value, 10) || 1;

                if (quantity < 99) {
                    quantityInput.value = quantity + 1;
                }

                calculateTotal();
            });
        }

        // MINUS BUTTON
        if (minusBtn && quantityInput) {

            minusBtn.addEventListener("click", function (event) {

                event.preventDefault();

                let quantity = parseInt(quantityInput.value, 10) || 1;

                if (quantity > 1) {
                    quantityInput.value = quantity - 1;
                }

                calculateTotal();
            });
        }

        // MANUAL QUANTITY CHANGE
        if (quantityInput) {

            quantityInput.addEventListener("input", calculateTotal);
            quantityInput.addEventListener("change", calculateTotal);

        }

        // INITIAL PRICE
        calculateTotal();


        /* =====================================
           5. FORM VALIDATION
        ===================================== */

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            let isValid = true;
            let firstInvalidField = null;

            const requiredFields = [
                "firstName",
                "lastName",
                "email",
                "phone",
                "country",
                "state",
                "city",
                "pincode",
                "address",
                "size",
                "color",
                "quantity"
            ];

            // CLEAR OLD ERRORS
            requiredFields.forEach(function (id) {

                const field = document.getElementById(id);
                const error = document.getElementById(id + "Error");

                if (field) {
                    field.style.borderColor = "";
                }

                if (error) {
                    error.textContent = "";
                }
            });

            // CHECK REQUIRED FIELDS
            requiredFields.forEach(function (id) {

                const field = document.getElementById(id);
                const error = document.getElementById(id + "Error");

                if (!field) return;

                if (!String(field.value).trim()) {

                    isValid = false;

                    field.style.borderColor = "red";

                    if (error) {
                        error.textContent = "This field is required";
                        error.style.color = "red";
                    }

                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }
                }
            });


            // EMAIL VALIDATION
            const email = document.getElementById("email");

            if (email && email.value.trim()) {

                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email.value.trim())) {

                    isValid = false;
                    email.style.borderColor = "red";

                    const error = document.getElementById("emailError");

                    if (error) {
                        error.textContent = "Enter a valid email address";
                        error.style.color = "red";
                    }

                    if (!firstInvalidField) {
                        firstInvalidField = email;
                    }
                }
            }


            // PHONE VALIDATION
            const phone = document.getElementById("phone");

            if (phone && phone.value.trim()) {

                const phoneDigits = phone.value.replace(/\D/g, "");

                if (phoneDigits.length !== 10) {

                    isValid = false;
                    phone.style.borderColor = "red";

                    const error = document.getElementById("phoneError");

                    if (error) {
                        error.textContent = "Enter a valid 10-digit phone number";
                        error.style.color = "red";
                    }

                    if (!firstInvalidField) {
                        firstInvalidField = phone;
                    }
                }
            }


            // PINCODE VALIDATION
            const pincode = document.getElementById("pincode");

            if (pincode && pincode.value.trim()) {

                if (!/^\d{6}$/.test(pincode.value.trim())) {

                    isValid = false;
                    pincode.style.borderColor = "red";

                    const error = document.getElementById("pincodeError");

                    if (error) {
                        error.textContent = "Enter a valid 6-digit pincode";
                        error.style.color = "red";
                    }

                    if (!firstInvalidField) {
                        firstInvalidField = pincode;
                    }
                }
            }


            // PAYMENT VALIDATION
            const payment = document.querySelector(
                'input[name="payment"]:checked'
            );

            const paymentError = document.getElementById("paymentError");

            if (!payment) {

                isValid = false;

                if (paymentError) {
                    paymentError.textContent = "Please select a payment method";
                    paymentError.style.color = "red";
                }

            } else {

                if (paymentError) {
                    paymentError.textContent = "";
                }
            }


            // CHECK PRODUCT
            if (!product) {

                alert("Please select a product first!");
                return;
            }

            // STOP IF VALIDATION FAILS
            if (!isValid) {

                if (firstInvalidField) {
                    firstInvalidField.focus();
                }

                return;
            }


            /* =====================================
               6. PLACE ORDER SUCCESSFULLY
            ===================================== */

            const orderId =
                "AW-" + Math.floor(
                    10000000 + Math.random() * 90000000
                );

            const customerName =
                document.getElementById("firstName").value.trim() +
                " " +
                document.getElementById("lastName").value.trim();

            const quantity = calculateTotal();

            const finalTotal = unitPrice * quantity;

            const order = {

                orderId: orderId,
                customer: customerName,
                email: email.value.trim(),
                phone: phone.value.trim(),

                country: document.getElementById("country").value,
                state: document.getElementById("state").value,
                city: document.getElementById("city").value,
                pincode: pincode.value.trim(),
                address: document.getElementById("address").value.trim(),

                size: document.getElementById("size").value,
                color: document.getElementById("color").value,

                product: product,
                quantity: quantity,
                unitPrice: unitPrice,
                total: finalTotal,

                payment: payment.value,
                date: new Date().toLocaleString()

            };

            // SAVE ORDER
            try {

                localStorage.setItem(
                    "auraLastOrder",
                    JSON.stringify(order)
                );

            } catch (error) {

                alert("Unable to save your order. Please try again.");
                console.error(error);
                return;
            }


            /* =====================================
               7. SUCCESS POPUP
            ===================================== */

            const popup = document.getElementById("successPopup");

            const orderIdElement = document.getElementById("orderId");

            const customerElement =
                document.getElementById("successCustomer");

            if (orderIdElement) {
                orderIdElement.textContent = "Order ID: " + orderId;
            }

            if (customerElement) {
                customerElement.textContent = customerName;
            }

            if (popup) {

                popup.classList.add("active");
                popup.setAttribute("aria-hidden", "false");

            } else {

                alert(
                    "ORDER SUCCESSFUL!\nYour order ID: " + orderId
                );
            }

            // REMOVE SELECTED PRODUCT AFTER ORDER
            localStorage.removeItem("auraSelectedProduct");

        });


        /* =====================================
           8. POPUP CLOSE & CONTINUE SHOPPING
        ===================================== */

        const popup = document.getElementById("successPopup");

        const closeBtn = document.getElementById("popupClose");

        const continueBtn = document.getElementById("popupContinue");

        // CLOSE BUTTON
        if (closeBtn && popup) {

            closeBtn.addEventListener("click", function () {

                popup.classList.remove("active");
                popup.setAttribute("aria-hidden", "true");

            });
        }

        // CONTINUE SHOPPING
        if (continueBtn) {

            continueBtn.addEventListener("click", function () {

                window.location.href = "Product.html";

            });
        }

        // CLOSE WHEN CLICKING OUTSIDE POPUP
        if (popup) {

            popup.addEventListener("click", function (event) {

                if (event.target === popup) {

                    popup.classList.remove("active");
                    popup.setAttribute("aria-hidden", "true");

                }
            });
        }

    }


    /* =====================================
       9. RUN AFTER HTML LOADS
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", initCheckout);

    } else {

        initCheckout();

    }

})();
