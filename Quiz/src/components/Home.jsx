import React from 'react'
import './Home.css'
import { Navigate, useNavigate } from 'react-router-dom'
const Home = () => {
    const nevigate  = useNavigate();

    const handleStart=()=>{
        console.log("inside ")
        nevigate(`/quiz`)
    }

  return (
    <>
    <div className='quizBox'>
        <h1>10 Quiz Questions</h1>
        <button onClick={()=>handleStart()}>Start quiz now</button>
    </div>
    </>
  )
}

export default Home