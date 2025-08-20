import React, { useState, useEffect } from 'react';

const NewComponent = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Missing dependency in useEffect
  useEffect(() => {
    fetchData();
  }, []); // Should include fetchData in dependencies

  // Inline styles (should be avoided)
  const inlineStyle = {
    color: 'red',
    fontSize: '16px',
    backgroundColor: '#f0f0f0'
  };

  // Console statements
  console.log('Component rendered');
  console.warn('This is a warning');

  // Alert usage (security concern)
  const handleClick = () => {
    alert('Button clicked!');
  };

  // Unused variable
  const unusedState = useState('not used');

  // Inline function (performance issue)
  const handleSubmit = () => {
    // This should be memoized
    setData({ submitted: true });
  };

  // Missing error handling
  const fetchData = async () => {
    setLoading(true);
    const response = await fetch('/api/data');
    const result = await response.json();
    setData(result);
    setLoading(false);
  };

  return (
    <div style={inlineStyle}>
      <h1>New Test Component</h1>
      <button onClick={handleClick}>
        Click me (triggers alert)
      </button>
      <button onClick={handleSubmit}>
        Submit
      </button>
      {loading && <p>Loading...</p>}
      {data && <p>Data loaded: {JSON.stringify(data)}</p>}
    </div>
  );
};

export default NewComponent;
