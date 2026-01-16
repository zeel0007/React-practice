import React, { useEffect, useState } from 'react'
import axios, { all } from 'axios'

const App = () => {
  const [allPokemom, setallPokemom] = useState([])

  const getdata = async()=>{
    const response = await axios.get('https://pokeapi.co/api/v2/pokemon');

   setallPokemom(response.data.results);
  }
  useEffect(function(){
    getdata()
  },[allPokemom])
  return (
    <div>
      <button onClick={getdata}>click</button>
      {allPokemom.map(function(elem,idx){
        return <h1 key={idx}>{elem.name}</h1>
      })}
    </div>
  )
}

export default App