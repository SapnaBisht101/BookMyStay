
const form = document.querySelector("#listingForm");

const inputs = form.querySelectorAll("input, textarea");

// Function to validate individual fields
function validateField(input) {

    const error = input.parentElement.querySelector(".error");

    let message = "";

    if (input.validity.valueMissing) {
        message = "This field is required";
    }

    else if (input.validity.typeMismatch) {
        message = "Please enter a valid URL";
    }

    else if (input.validity.rangeUnderflow) {
        message = "Price cannot be negative";
    }

    // Display error message
    error.innerText = message;

    // Add/remove invalid class
    if (message !== "") {
        input.classList.add("invalid");
    }
    else {
        input.classList.remove("invalid");
    }

    return input.validity.valid;
}


// Validate when user leaves a field
inputs.forEach((input) => {

    input.addEventListener("blur", () => {
        validateField(input);
    });

    // Remove error as user corrects the input
    input.addEventListener("input", () => {
        validateField(input);
    });

});


// Validate entire form before submission
form.addEventListener("submit", (event) => {

    let isValid = true;

    inputs.forEach((input) => {

        if (!validateField(input)) {
            isValid = false;
        }

    });

    if (!isValid) {
        event.preventDefault();
    }

});
