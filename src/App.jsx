import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([]);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res=>res.json())
    .then(data=>setData(data))
  }, [])

  return (
    <div>
      <h4>user name</h4>
      {data.map((d)=>(
        <p key={d.id}>{d.name}</p>
      ))}
    </div>
  )
}

export default App
