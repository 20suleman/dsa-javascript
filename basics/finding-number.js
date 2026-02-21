//Write a function that searches for an element in an array. The function should take an array and a search element as arguments. It should return the index of the first matching element if found, or -1 if not found.
function searchElement(arr, searchElement) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == searchElement) {
      return i;
    }
  }
  return -1;
}
const arr = [1, 2, 3, 3, 5];
console.log(searchElement(arr, 3));