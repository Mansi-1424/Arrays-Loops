function findSecondSmallest() {
            let arr = [12, 52, 348, 520, 83, 101];

            if (arr.length < 2) {
                document.getElementById("result").innerText =
                    "Array must have at least two elements.";
                return;
            }

     let smallest = Infinity;
            let secondSmallest = Infinity;

            for (let i = 0; i < arr.length; i++) {
                if (arr[i] < smallest) {
                    secondSmallest = smallest;
                    smallest = arr[i];
                }
                else if (arr[i] > smallest && arr[i] < secondSmallest) {
                    secondSmallest = arr[i];
                }
            }

            document.getElementById("result").innerText =
                "Second Smallest Element is: " + secondSmallest;
        }