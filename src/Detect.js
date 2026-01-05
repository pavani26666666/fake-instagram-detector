import React, { useState } from 'react';

function Detect() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState('');

  const handleDetect = async () => {
    if (!inputText) return alert('Please enter account/comment/post text!');

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      });
      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      console.error('Error:', error);
      setResult('Error connecting to server');
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h3>Check if it is Fake or Real</h3>
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter Instagram username, comment, or post text"
        rows="4"
        cols="50"
        style={{ marginBottom: '10px', padding: '10px' }}
      />
      <br />
      <button onClick={handleDetect} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Detect
      </button>
      <h4>Result: {result}</h4>
    </div>
  );
}

export default Detect;
