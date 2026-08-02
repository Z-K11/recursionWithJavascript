import fibonacci from './app.js';

test('prints successful series upto for 1st digit', () => {
  expect(fibonacci(1)).toEqual([0]);
});

test('Prints series upto 2 digits', () => {
  expect(fibonacci(2)).toEqual([0, 1]);
});
test('prints series upto 4 digits', () => {
  expect(fibonacci(4)).toEqual([0, 1, 1, 2]);
});
test('Prints correct sequence upto 8 digits', () => {
  expect(fibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
