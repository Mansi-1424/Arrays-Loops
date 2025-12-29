let arr = [10, 20, 30];

function addAtBeginning() {
    let value = document.getElementById("inputValue").value;

    if (value === "") {
        document.getElementById("result").innerText =
            "Please enter a value.";
        return;
    }

    arr.unshift(Number(value));

    document.getElementById("result").innerText =
        "Updated Array: [" + arr.join(", ") + "]";
}


