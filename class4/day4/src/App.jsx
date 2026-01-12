import React, { useState } from 'react'

const App = () => {
  const [marks, setmMrks] = useState([60,55,89,12,29])

  function graceStudent(){
      const newMarks = marks.map(function(elem){
        return elem+5;
      })
      setmMrks(newMarks);
  }
  return (
    <div>
      {marks.map((elem)=>{
        return <h1>{elem}</h1>
      })}
      <button onClick={graceStudent}>click</button>
    </div>
  )
}

export default App