export default function fibonacci(n, currentIndex = 2, result = [0, 1]) {
  if (n === 1) {
    return [0];
  }
  if (n === currentIndex) {
    return [...result];
  }
  result.push(result[currentIndex - 2] + result[currentIndex - 1]);
  return fibonacci(n, currentIndex + 1, result);
}

export function mergeSort(array) {
  // console.log(temp1.length, temp2.length);
  const l = array.length;
  if (l <= 1) return array;
  let temp1 = [];
  let temp2 = [];
  for (let i = 0; i < l; i++) {
    if (i < array.length / 2) {
      temp1.push(array.pop());
    } else {
      temp2.push(array.pop());
    }
  }
  temp1 = mergeSort(temp1);
  temp2 = mergeSort(temp2);
  let result = [];
  while (temp1.length > 0 && temp2.length > 0) {
    if (temp1[0] > temp2[0]) {
      result.push(temp2.shift());
    } else {
      result.push(temp1.shift());
    }
  }
  return result.concat(temp1, temp2);
}
// fibonnaci = 0,1,1,2,3,5,8,13
// mergeSort([1, 2]);

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
