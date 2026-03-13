import { useState } from "react"
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()


  return (
    <div className="flex items-center justify-center min-h-screen bg-[#b3d9d9]">
      <div className="text-center w-full max-w-md">
        <h1 className="text-6xl font-thin text-gray-700 mb-6">ShelfSpace</h1>


        <div className="flex justify-center mb-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3145/3145765.png"
            alt="Bookshelf"
            className="w-72 h-auto" />
        </div>

        <form

          className="bg-white shadow-md rounded-md px-8 py-6">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-green-400" />
          <button
            type="submit"
            className="w-full bg-green-700 text-white font-semibold py-2 rounded-md hover:bg-green-800 transition"
            onClick={(e) => {
              e.preventDefault()
              if (username && password) {
                navigate("/Navbar")
              } else {
                alert("Please enter username and password!")
              }
            }}
          > Sign In</button>
        </form>
      </div>
    </div>
  )
}

export default Login
