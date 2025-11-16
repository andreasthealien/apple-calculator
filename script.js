const appleOutput = document.getElementById("apple-output")
const inputText = document.getElementById("input-text")
const btn = document.getElementById("btn")

btn.addEventListener("click", () => {
    const amount = Math.floor(parseInt(inputText.value)/8)

    appleOutput.innerText=amount
});