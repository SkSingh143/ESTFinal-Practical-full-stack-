import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [name,setName] = useState("")
  const [email,setemail] = useState("")
 const [load,setLoad] = useState(false)
  function work() {
    setLoad(true)
  }

  return (
    
      <>
      <div>
        <div>
          <label >Enter Username
          <input type="text" 
          value={name}
          onChange={(e)=>setName(e.target.value)}
          onClick={()=>setLoad(false)}/>
          </label></div>
        <div><label >Enter Password
          <input type="email" 
          value={email}
          onChange={(e)=>setemail(e.target.value)}
          onClick={()=>setLoad(false)}/>
          </label></div>
        <div><button onClick={work}>Submit</button></div>
      </div>
      { load && <div >
          <pre> <h1>User Data </h1>
                Name: {name} <br />
                Email : {email}
                </pre>
        
      </div>

      }
      </>
  )
}

export default App
