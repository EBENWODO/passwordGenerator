function generatePassword() {
    console.log("Button clicked");
    const letters = document.getElementById("lettersquantity").value;
    const symbols = document.getElementById("symbolsquantity").value;
    const numbers = document.getElementById("numbersquantity").value;

    fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            letters: letters,
            symbols: symbols,
            numbers: numbers
        })
    })
    .then(res => res.json())
    .then(data => {
        document.querySelector(".passw").innerText = "Your Password is: " + data.password;
    });
}
