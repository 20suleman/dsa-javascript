//Write a function that returns the largest number in an array.
function largestNumber(arr) {
    let largest = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;

}
console.log(largestNumber([1, 2, 3, 4, 5])); // Output: 5