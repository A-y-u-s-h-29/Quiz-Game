import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './components/Home'
import Quiz from './components/Quiz'
const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/quiz" element={<Quiz/>} />
    </Routes>
    </>
  )
}

export default App