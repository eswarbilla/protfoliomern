import Navbar from "./components/navbar"
import {Routes, Route} from 'react-router-dom'
import Register from "./components/Register"
import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import AddProject from "./components/AddProject"
import UpdatePortfolio from "./components/UpdatePortfolio"
import CreatePortfolio from "./components/CreatePortfolio"

function App() {
  
  // async function getData() {
  //   const response = await fetch("http://localhost:5004/login")
  //   console.log(response)
  // }
  // getData()

  // async function getData2() {
  //   const response = await fetch("http://localhost:5004/register")
  //   console.log(response)
  // }
  // getData2()

  return (
    <div className="flex flex-col h-full items-center ">
    <Navbar />
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/add-project" element={<AddProject />} />
      <Route path="/updatePortfolio" element={<UpdatePortfolio />} />
      <Route path="/create-portfolio" element={<CreatePortfolio />} />
    </Routes>
    </div>
  )
}

export default App