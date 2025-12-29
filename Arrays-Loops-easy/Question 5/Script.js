let arr = [10, 20, 30, 40];

function checkValue() {
    let value = document.getElementById("inputValue").value;

    if (value === "") {
        document.getElementById("result").innerText =
            "Please enter a value.";
        return;
    }

    let exists = arr.includes(Number(value));

    document.getElementById("result").innerText =
        exists
            ? "Value exists in the array."
            : "Value does not exist in the array.";
}
