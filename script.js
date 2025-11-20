/* ===== LOGIN PAGE VALIDATION (login.html) ===== */
function validateLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPassword").value.trim();

    const emailErr = document.getElementById("loginEmailError");
    const passErr = document.getElementById("loginPasswordError");

    emailErr.textContent = "";
    passErr.textContent = "";

    let valid = true;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        emailErr.textContent = "Email is required";
        valid = false;
    } else if (!pattern.test(email)) {
        emailErr.textContent = "Enter a valid email";
        valid = false;
    }

    if (!pass) {
        passErr.textContent = "Password is required";
        valid = false;
    } else if (pass.length < 6) {
        passErr.textContent = "Minimum 6 characters";
        valid = false;
    }

    if (valid) {
        alert("Login successful (demo). Redirecting to home page.");
        window.location.href = "home.html";
    }
}

/* ===== SIMPLE ADD TO CART (customer-products) ===== */
function addToCart(productName) {
    alert(productName + " added to cart (demo).");
}

/* ===== CONTACT FORM VALIDATION (customer-contact) ===== */
function validateContact(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const msg = document.getElementById("contactMessage").value.trim();

    const nameErr = document.getElementById("contactNameError");
    const emailErr = document.getElementById("contactEmailError");
    const msgErr = document.getElementById("contactMessageError");

    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";

    let valid = true;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
        nameErr.textContent = "Name is required";
        valid = false;
    }

    if (!email) {
        emailErr.textContent = "Email is required";
        valid = false;
    } else if (!pattern.test(email)) {
        emailErr.textContent = "Enter a valid email";
        valid = false;
    }

    if (!msg) {
        msgErr.textContent = "Message is required";
        valid = false;
    } else if (msg.length < 10) {
        msgErr.textContent = "Minimum 10 characters";
        valid = false;
    }

    if (valid) {
        alert("Message sent successfully (demo).");
        event.target.reset();
    }
}

/* ===== ADMIN PRODUCT AVAILABILITY TOGGLE (admin-products) ===== */
function toggleAvailability(index) {
    const statusSpan = document.getElementById("status-" + index);
    const button = document.getElementById("btn-" + index);

    if (!statusSpan || !button) return;

    if (statusSpan.textContent === "Available") {
        statusSpan.textContent = "Out of Stock";
        statusSpan.style.color = "#ff4444";
        button.textContent = "Mark Available";
    } else {
        statusSpan.textContent = "Available";
        statusSpan.style.color = "#0ff";
        button.textContent = "Mark Out of Stock";
    }
}
