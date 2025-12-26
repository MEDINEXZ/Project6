import { useState } from 'react'
import './App.css'
import LocalStorageCounter from "./LocalStorageCounter";
import PokemonList from "./PokemonList";
import Debounce from "./Debounce";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LocalStorageCounter />
      <PokemonList />
      <Debounce />
    </>
  )
}

export default App
