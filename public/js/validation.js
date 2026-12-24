const form = document.querySelector("#listingForm");

if (form) {

    const inputs = form.querySelectorAll("input, textarea");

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

        error.innerText = message;

        if (message !== "") {
            input.classList.add("invalid");
        }
        else {
            input.classList.remove("invalid");
        }

        return input.validity.valid;
    }

    inputs.forEach((input) => {

        input.addEventListener("blur", () => {
            validateField(input);
        });

        input.addEventListener("input", () => {
            validateField(input);
        });

    });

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
}


const reviewForm = document.querySelector("#reviewForm");

if (reviewForm) {

    const comment = reviewForm.querySelector("#comment");
    const error = reviewForm.querySelector(".error");

    function validateComment() {

        if (comment.value.trim() === "") {
            error.innerText = "Please enter a comment.";
            comment.classList.add("invalid");
            return false;
        }

        error.innerText = "";
        comment.classList.remove("invalid");

        return true;
    }

    comment.addEventListener("blur", validateComment);

    comment.addEventListener("input", validateComment);

    reviewForm.addEventListener("submit", (event) => {

        if (!validateComment()) {
            event.preventDefault();
        }

    });
}