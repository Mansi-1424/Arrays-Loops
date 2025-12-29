// 1. Create an array
// const numbers = [10, 20, 30, 40, 50];
const numbers= [12, 15, 81, 20, 13, 10];

// 2. Select DOM elements
const firstPara = document.getElementById("first");
const lastPara = document.getElementById("last");
const button = document.getElementById("showBtn");

// 3. Add event listener
button.addEventListener("click", function () {
  // 4. Access array elements by index
  const firstElement = numbers[0];
  const lastElement = numbers[numbers.length - 1];

  // 5. Update DOM
  firstPara.textContent = "First element: " + firstElement;
  lastPara.textContent = "Last element: " + lastElement;
});
