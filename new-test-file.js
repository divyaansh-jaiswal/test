// New test file with different issues for AI reviewer

// Security issues
const password = 'hardcoded_password_123';
const apiKey = 'sk-1234567890abcdef';

// Code quality issues
var oldStyleVariable = 'should use const or let';
let unusedVariable = 'this is not used anywhere';

// Performance issues
function inefficientFunction() {
  const array = [];
  for (let i = 0; i < 10000; i++) {
    array.push(i); // Should use Array.from or spread operator
  }
  return array;
}

// Console statements
console.log('Debug information');
console.error('Error message');

// Eval usage (security risk)
const userInput = 'alert("xss")';
eval(userInput);

// Missing semicolons
const test1 = 'value1'
const test2 = 'value2'

// Unused function
function neverCalled() {
  return 'this function is never used';
}

// Export for testing
module.exports = {
  inefficientFunction,
  password,
  apiKey
};
