
// Change Message Example
function changeMessage() {
    document.getElementById("message").innerText =
        "Great! JavaScript is working successfully.";
}

// Counter Example
let count = 0;

function increaseCounter() {
    count++;

    document.getElementById("counter").innerText = count;
}

function resetCounter() {
    count = 0;

    document.getElementById("counter").innerText = count;
}
