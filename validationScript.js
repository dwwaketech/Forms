// JavaScript code for form validation

// Prevent form from submitting
document.getElementById("myForm").addEventListener("submit", function(event) {

    // Retrieve the input field value
    let inputValue = document.getElementById("inputField").value;

    // Regular expression pattern for alphanumeric input
    let pattern = /^[a-z0-9]+$/i;

    // Check if the input value matches the pattern
    if (pattern.test(inputValue)) {

        // Valid input: display confirmation and submit the form
        alert("Success! Your input is valid.");

    } else {

        // Invalid input: display error message
        alert("Error: Input must contain only letters and numbers.");

        // Prevent the form from submitting
        event.preventDefault();
    }

});