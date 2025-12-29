


let numbers = [12, 5, 8, 3, 10];
console.log(findSecondSmallest(numbers)); 


function findSecondSmallest(arr) {
  if (arr.length < 2) {
    return "Array must have at least two elements";
  }

  let smallest = Infinity;
  let secondSmallest = Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      secondSmallest = smallest;
      smallest = arr[i];
    } else if (arr[i] > smallest && arr[i] < secondSmallest) {
      secondSmallest = arr[i];
    }
  }

  return secondSmallest === Infinity
    ? "No second smallest element"
    : secondSmallest;
}


