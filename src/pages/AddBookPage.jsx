import { useState } from "react"
import { useDispatch } from "react-redux"
import { addBook } from "../redux/bookSlice"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import toast from "react-hot-toast"

function AddBookPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [book, setBook] = useState({ title: "", author: "", description: "", img: "" })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!book.title || !book.author || !book.description) {
      toast.error("Please fill all required fields!")
      return
    }
    const newBook = { id: Date.now(), ...book }
    dispatch(addBook(newBook))
    toast.success("✅ Book added successfully!")
    navigate("/dashboard")
  }

  return (
    <div>
      <Navbar />
      <div className="pt-32 pb-12 px-4 sm:px-6 flex justify-center bg-[#0a0a0a] min-h-screen">
        <form onSubmit={handleSubmit} className="bg-[#171717] p-10 rounded-[2.5rem] shadow-2xl border border-white/5 w-full max-w-lg h-fit">
          <div className="text-center mb-10 border-b border-white/5 pb-8">
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase italic mb-2">New Entry</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs">Expand the collection</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Entry Title</label>
              <input
                type="text"
                placeholder="BOOK TITLE"
                value={book.title}
                onChange={(e) => setBook({ ...book, title: e.target.value })}
                className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
              />
            </div>
            <div>
              <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Vocal Author</label>
              <input
                type="text"
                placeholder="AUTHOR NAME"
                value={book.author}
                onChange={(e) => setBook({ ...book, author: e.target.value })}
                className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
              />
            </div>
            <div>
              <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Cover Repository</label>
              <input
                type="text"
                placeholder="IMAGE URL"
                value={book.img}
                onChange={(e) => setBook({ ...book, img: e.target.value })}
                className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
              />
            </div>
            <div>
              <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Abstract</label>
              <textarea
                placeholder="DESCRIPTION"
                value={book.description}
                onChange={(e) => setBook({ ...book, description: e.target.value })}
                className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700 h-32 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full mt-10 py-5 text-xl shadow-violet-vivid"
          >
            ADD TO COLLECTION
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddBookPage
