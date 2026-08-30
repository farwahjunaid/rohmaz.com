function orderPerfume(perfumeName) {
    alert(
        "Thank you for choosing ROHMAAZ!\n\n" +
        "Your selected perfume: " + perfumeName +
        "\n\nWe will contact you soon."
    );
}

function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your message has been received by ROHMAAZ."
    );

    event.target.reset();
}