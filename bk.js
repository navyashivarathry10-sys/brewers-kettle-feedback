
const form = document.getElementById("feedbackForm");

const scriptURL = "https://script.google.com/macros/s/AKfycbzxqBF1F45vhy2g7WCKL5oCzBwia5po6P59FAPseKjRk0Q9jbpz5w_-CUTa-evHGjZ9MQ/exec";

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const feedback = {
        company: document.getElementById("company").value,
        drink: document.getElementById("drink").value,
        favourite: document.getElementById("favourite").value,
        taste: document.getElementById("taste").value,
        rating: document.getElementById("rating").value,
        remarks: document.getElementById("remarks").value
    };

    const button = form.querySelector("button");
    button.disabled = true;
    button.textContent = "Submitting...";

    try {
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(feedback)
        });

        alert("Thank you! Please check your Google Sheet for the response.");
        form.reset();

    } catch (error) {
        alert("Something went wrong. Please try again.");
        console.error(error);

    } finally {
        button.disabled = false;
        button.textContent = "Submit Feedback";
    }
});
