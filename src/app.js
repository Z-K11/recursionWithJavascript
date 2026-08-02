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

// fibonnaci = 0,1,1,2,3,5,8,13
