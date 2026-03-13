import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../redux/authSlice"
import toast from "react-hot-toast"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logout())
    toast.success("Logged out successfully")
    navigate("/login")
  }

  return (
    <nav className="glass-nav fixed w-full z-50 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/dashboard" className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
              <span className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center text-white text-xl shadow-violet-soft">S</span>
              SHELFSPACE
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              <Link to="/dashboard" className="text-slate-500 hover:text-slate-800 font-semibold transition py-2 border-b-2 border-transparent hover:border-slate-400">Home</Link>
              <Link to="/readlist" className="text-slate-500 hover:text-slate-800 font-semibold transition py-2 border-b-2 border-transparent hover:border-slate-400">ReadList</Link>
              <Link to="/addbook" className="text-slate-500 hover:text-slate-800 font-semibold transition py-2 border-b-2 border-transparent hover:border-slate-400">Add Book</Link>

              <div className="h-6 w-[1px] bg-slate-100 mx-2"></div>

              <button
                onClick={handleLogout}
                className="text-slate-400 hover:text-red-500 font-semibold transition flex items-center gap-2"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-zinc-400 hover:bg-white/5 focus:outline-none transition-all"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full transition-all duration-300 ease-in-out ${isOpen ? "top-20 opacity-100" : "top-[-400px] opacity-0"} z-[-1]`}>
        <div className="bg-black/95 backdrop-blur-2xl border-b border-white/5 shadow-2xl px-4 pt-2 pb-6 space-y-2">
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block text-zinc-300 hover:bg-violet-600/10 hover:text-white px-4 py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition">Home</Link>
          <Link to="/readlist" onClick={() => setIsOpen(false)} className="block text-zinc-300 hover:bg-violet-600/10 hover:text-white px-4 py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition">ReadList</Link>
          <Link to="/addbook" onClick={() => setIsOpen(false)} className="block text-zinc-300 hover:bg-violet-600/10 hover:text-white px-4 py-3 rounded-xl font-bold uppercase tracking-widest text-sm transition">Add Book</Link>
          <div className="pt-4 border-t border-white/5 mt-2">
            <button
              onClick={() => { handleLogout(); setIsOpen(false); }}
              className="w-full text-center bg-red-50 text-red-600 hover:bg-red-100 px-4 py-3 rounded-xl font-bold transition"
            >
              Logout ({user?.username})
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
