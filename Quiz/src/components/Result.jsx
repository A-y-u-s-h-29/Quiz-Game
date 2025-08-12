import React from 'react';
import './Result.css'

const Result = ({ score, total }) => {
  return (
    <div className="resultBox">
      <h1>Quiz Completed!</h1>
      <h2>Your Score: {score} / {total}</h2>
    </div>
  );
};

export default Result;
