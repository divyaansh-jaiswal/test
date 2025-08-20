import React from 'react';

const TestComponent = () => {
  const unusedVariable = 'this will trigger a warning';
  
  console.log('This will trigger a console warning');
  
  return (
    <div>
      <h1>Test Component</h1>
      <button onClick={() => alert('This is not recommended')}>
        Click me
      </button>
      <p>This is a test component for AI reviewer</p>
    </div>
  );
};

export default TestComponent;
