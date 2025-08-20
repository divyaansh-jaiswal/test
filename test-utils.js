// Test utility functions with intentional issues

var globalVariable = 'should use const or let';

function testFunction() {
  console.log('Another console statement');
  
  // Unused variable
  const unusedVar = 'this is not used';
  
  // Eval usage (security issue)
  eval('console.log("eval is dangerous")');
  
  // Missing semicolon
  const test = 'value'
  
  return 'test';
}

// Function with too many parameters
function complexFunction(param1, param2, param3, param4, param5, param6) {
  return param1 + param2;
}

module.exports = {
  testFunction,
  complexFunction
};
