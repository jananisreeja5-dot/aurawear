// form

const awcontactForm = document.getElementById("awcontactForm");
const awcontactSuccess = document.getElementById("awcontactSuccess");

const awcontactFields = [
    document.getElementById("awcontactName"),
    document.getElementById("awcontactPhone"),
    document.getElementById("awcontactEmail"),
    document.getElementById("awcontactSubject"),
    document.getElementById("awcontactMessage")
];

// FORM VALIDATION
function awcontactValidate(field) {

    const value = field.value.trim();
    const error = field.parentElement.querySelector(".awcontact-error");

    let message = "";

    if (!value) {
        message = "This field is required.";
    }

    else if (field.name === "name" &&
        !/^[a-zA-Z\s]{2,}$/.test(value)) {
        message = "Enter a valid name.";
    }

    else if (field.name === "phone" &&
        !/^(\+91[\s-]?)?[6-9]\d{9}$/.test(value)) {
        message = "Enter a valid 10-digit phone number.";
    }

    else if (field.name === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = "Enter a valid email address.";
    }

    else if (field.name === "message" && value.length < 10) {
        message = "Message must contain at least 10 characters.";
    }

    error.textContent = message;

    field.classList.toggle(
        "awcontact-invalid",
        Boolean(message)
    );

    return !message;
}


// REAL-TIME VALIDATION
awcontactFields.forEach(field => {

    field.addEventListener("blur", () => {
        awcontactValidate(field);
    });

    field.addEventListener("input", () => {

        if (field.classList.contains("awcontact-invalid")) {
            awcontactValidate(field);
        }

    });

    field.addEventListener("change", () => {
        awcontactValidate(field);
    });

});


// FORM SUBMISSION
awcontactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    awcontactFields.forEach(field => {

        if (!awcontactValidate(field)) {
            isValid = false;
        }

    });

    if (!isValid) {
        return;
    }

    const button = awcontactForm.querySelector(".awcontact-submit-btn");
    const buttonText = button.querySelector("span");

    button.disabled = true;
    buttonText.textContent = "Sending...";

    // DEMO SUCCESS MESSAGE
    setTimeout(() => {

        awcontactSuccess.classList.add("show");

        awcontactForm.reset();

        awcontactFields.forEach(field => {

            field.classList.remove("awcontact-invalid");

            field.parentElement.querySelector(
                ".awcontact-error"
            ).textContent = "";

        });

        button.disabled = false;
        buttonText.textContent = "Send Message";

        setTimeout(() => {
            awcontactSuccess.classList.remove("show");
        }, 4000);

    }, 1000);

});
