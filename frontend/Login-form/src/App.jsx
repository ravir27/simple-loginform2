import { useState } from "react"
function App() {
  
  const [user,setuser] = useState("")
  const [pass,setpass] = useState("")

  function handleuser(evt){
    setuser(evt.target.value)
  }
  function handlepass(evt){
    setpass(evt.target.value)
  }

  return (
    <form action="http://localhost:3000/login" method="post">
      <table>
        <tr>
          <td>User Name:</td>
          <td><input onChange={handleuser} name="username" placeholder='username'></input></td>
        </tr>
         <tr>
          <td>Password :</td>
          <input onChange={handlepass} name="password" placeholder='password'></input>
        </tr>
      <tr><td></td><td><input type='submit'></input></td></tr>
      
      
      </table>
    </form>
  )
}

export default App
