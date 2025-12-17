import { sumEvenNumbers } from "./tasks/task1.js";
import { isEmptyString } from "./tasks/task2.js";
import { areStringsEqual } from "./tasks/task3.js";
import { getLastElement } from "./tasks/task4.js";
import { makeTriple } from "./tasks/task5.js";

console.log("Task 1:", sumEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("Task 2:", isEmptyString(""));
console.log("Task 2:", isEmptyString("Hello"));
console.log("Task 3:", areStringsEqual("abc", "abc"));
console.log("Task 3:", areStringsEqual("abc", "def"));
console.log("Task 4:", getLastElement([1, 2, 3]));
console.log("Task 4:", getLastElement(["a", "b", "c"]));
console.log("Task 5:", makeTriple(1, 2, 3));
console.log("Task 5:", makeTriple("a", "b", "c"));
