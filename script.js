// Sorted array (important for binary search)
const numbers = [5, 10, 15, 20, 25, 30, 35];

// Your algorithm
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

// DOM
const input = document.getElementById("targetInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  const target = Number(input.value);
  const index = binarySearch(numbers, target);

  result.textContent =
    index !== -1
      ? `Found at index ${index}`
      : "Number not found";
});