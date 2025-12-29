let arr = [10, 20, 30];

function addUsingPush() {
    let value = document.getElementById("inputValue").value;

    if (value === "") {
        document.getElementById("result").innerText =
            "Please enter a value.";
        return;
    }

    arr.push(Number(value));

    document.getElementById("result").innerText =
        "Updated Array: [" + arr.join(", ") + "]";
}
