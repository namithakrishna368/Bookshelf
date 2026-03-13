import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { login } from "../redux/authSlice"
import toast from "react-hot-toast"

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard")
    }
  }, [isAuthenticated, navigate])

  const handleLogin = (e) => {
    e.preventDefault()

    // Simple mock logic: allow anything as long as password is 'admin' or '1234'
    if (username.trim() && (password === "admin" || password === "1234")) {
      dispatch(login({ username }))
      toast.success(`Welcome back, ${username}!`)
      navigate("/dashboard")
    } else if (!username.trim()) {
      toast.error("Please enter a username")
    } else {
      toast.error("Invalid password! (Try 'admin' or '1234')")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#0a0a0a] to-violet-950 px-4 py-12 relative overflow-hidden">
      {/* Decorative Blur Circles */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] animate-pulse delay-700"></div>

      <div className="relative z-10 w-full max-w-lg">
        <div className="bg-black/40 backdrop-blur-3xl border border-white/5 shadow-black-glow rounded-[3rem] p-8 sm:p-14 transition-all duration-300 hover:border-violet-500/30">
          <div className="text-center mb-12">
            <h1 className="text-7xl font-black text-white tracking-tighter mb-2 drop-shadow-2xl text-center italic uppercase">
              SHELFSPACE
            </h1>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Your Personal Digital Sanctuary</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="group">
              <label className="block text-xs font-black text-zinc-500 mb-3 ml-2 uppercase tracking-[0.2em] transition group-focus-within:text-violet-400 text-left">
                IDENTIFIER
              </label>
              <input
                type="text"
                placeholder="USERNAME"
                className="w-full bg-black border border-white/5 text-white placeholder-zinc-800 px-6 py-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-black transition-all duration-200 font-bold"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="group">
              <label className="block text-xs font-black text-zinc-500 mb-3 ml-2 uppercase tracking-[0.2em] transition group-focus-within:text-violet-400 text-left">
                ACCESS KEY
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-black border border-white/5 text-white placeholder-zinc-800 px-6 py-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-600 focus:bg-black transition-all duration-200 font-bold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="mt-4 text-[10px] text-zinc-600 ml-2 text-left uppercase font-bold tracking-widest">Hint: <code className="bg-white/5 px-2 py-0.5 rounded text-violet-400 font-mono">admin</code> / <code className="bg-white/5 px-2 py-0.5 rounded text-violet-400 font-mono">1234</code></p>
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-5 text-xl mt-6 shadow-violet-vivid"
            >
              INITIALIZE SESSION
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-slate-400 text-sm">
              Don't have an account? <span className="text-slate-600 font-bold cursor-pointer hover:underline">Request access</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
