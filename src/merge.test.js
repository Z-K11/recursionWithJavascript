import { mergeSort } from './app.js';

test('Returns an empty aray when given', () => {
  expect(mergeSort([])).toEqual([]);
});

test('Returns sorted array for 3 digits', () => {
  expect(mergeSort([1, 0])).toEqual([0, 1]);
});

test('Sorts random 8 digit array', () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
});
