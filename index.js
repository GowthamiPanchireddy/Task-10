document.getElementById("btn").addEventListener("click", function () {
    const inputText = document.getElementById("textInput").value;

    const wordCount = inputText.trim().split(/\s+/).filter(Boolean).length;

    const letterCount = inputText.replace(/[^a-zA-Z]/g, "").length;

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `Words: <strong>${wordCount}</strong><br>Letters: <strong>${letterCount}</strong>`;
});

