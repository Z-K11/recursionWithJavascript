function fibonacci(n, currentIndex = 2, result = [0, 1]) {
  if (n === 1) {
    return [0];
  }
  if (n === currentIndex) {
    return [...result];
  }
  result.push(result[currentIndex - 2] + result[currentIndex - 1]);
  return fibonacci(n, currentIndex + 1, result);
}

function mergeSort(array, index = 0) {
  if (array.length === index - 1) return;
  else {
    for (let i = 0; i < array.length; i++) {
      if (array[i] > array[i + 1]) {
        let temp = array[i];
        array[i] = array[i + 1];
        array[i + 1] = temp;
      }
    }
    console.log(`array = ${array} , index = ${index}`);
    return mergeSort(array, index + 1);
  }
}
// fibonnaci = 0,1,1,2,3,5,8,13
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
