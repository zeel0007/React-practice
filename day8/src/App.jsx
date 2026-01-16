import React from 'react'
import axios from 'axios'

const App = () => {

  async function getData(){
  const res = await axios.get('https://picsum.photos/v2/list?page=2&limit=100');
  console.log(res);
    console.log("data aa gya")
  }
  return (
    <div>
      <button onClick={getData}> get data</button>
    </div>
  )
}

export default App