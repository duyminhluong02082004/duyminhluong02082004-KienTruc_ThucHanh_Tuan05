const { sum } = require("./math");

test("sum(2, 3) should be 5", () => {
  expect(sum(2, 3)).toBe(5);
});