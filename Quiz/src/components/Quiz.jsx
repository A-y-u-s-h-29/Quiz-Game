import React, { useEffect, useState } from 'react';
import { getdetail } from '../api/Api';
import he from 'he';
import _ from 'lodash';
import Result from './Result';
import './Quiz.css'

const Quiz = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(0);
  const [option, setOption] = useState([]);
  const [currectOpt, setCurrectOpt] = useState('');
  const [score, setScore] = useState(0); // ✅ Start from 0
  const [showResult, setShowResult] = useState(false); // ✅ To control when to show result
  const [selected ,setSelected] = useState();

  // Fetch quiz data
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await getdetail();
        setData(res.data.results);
      } catch (err) {
        console.error("Failed to fetch data", err);
      }
    };
    getData();
  }, []);

  // Shuffle options when question changes
  useEffect(() => {
    if (data.length > 0 && data[index]) {
      const current = data[index];
      setCurrectOpt(current.correct_answer);
      const allOptions = [current.correct_answer, ...current.incorrect_answers];
      setOption(_.shuffle(allOptions));
    }
  }, [data, index]);

  // Handle option click
  const handleClick = (opt) => {
    setSelected(opt)
    if (opt === currectOpt) {
      setScore((prev) => prev + 1);
    }
  };

  // Handle next button
  const handleButton = () => {
  if (index + 1 < data.length) {
    setIndex((prev) => prev + 1);
    setSelected(undefined); // ✅ Reset selected for next question
  } else {
    setShowResult(true); // ✅ Show result when all done
  }
};


  // Conditional rendering
  if (showResult) {
    return <Result score={score} total={data.length} />;
  }

  return (
    <div className="questionBox">
      {data.length > 0 && (
        <>
          <h1 className="question">{he.decode(data[index].question)}</h1>
          {option.map((opt, key) => (
          <button
            key={key}
            onClick={() => handleClick(opt)}
            className={`optionBut ${selected === opt ? 'selected' : ''}`}
            disabled={selected !== undefined}
          >
    •{he.decode(opt).replace(/^"|"$/g, '')}
  </button>
))}

          <button onClick={handleButton } className='nextBut'>Next</button>
        </>
      )}
    </div>
  );
};

export default Quiz;
