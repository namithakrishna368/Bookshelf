import { useSelector, useDispatch } from "react-redux"
import { removeFromReadList } from "../redux/readListSlice"
import Navbar from "../components/Navbar"
import toast from "react-hot-toast"

function ReadListPage() {
  const dispatch = useDispatch()
  const readList = useSelector((state) => state.readList)

  const handleRemove = (id) => {
    dispatch(removeFromReadList(id))
    toast.success("❌ Removed from ReadList")
  }

  return (
    <div>
      <Navbar />
      <div className="pt-28 pb-12 px-4 sm:px-8 bg-[#0a0a0a] min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b border-white/5 pb-8">
            <h1 className="text-6xl font-black text-white tracking-tighter uppercase italic">My ReadList</h1>
            <div className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs">{readList.length} VOLUMES SAVED</div>
          </div>

          {readList.length === 0 ? (
            <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-20 text-center border border-white/5 shadow-2xl">
              <div className="text-8xl mb-6 drop-shadow-white-glow">📚</div>
              <h3 className="text-3xl font-black text-white mb-2 uppercase italic">Registry Empty</h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Initialize your collection to begin tracking</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {readList.map((book) => (
                <div key={book.id} className="glass-card rounded-3xl overflow-hidden group">
                  <div className="relative h-64 overflow-hidden border-b border-white/5">
                    <img src={book.img} alt={book.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                  </div>
                  <div className="p-8">
                    <h2 className="text-white text-2xl font-black tracking-tight line-clamp-1 mb-1 uppercase">{book.title}</h2>
                    <p className="text-teal-400 text-xs font-black uppercase tracking-[0.3em]">by {book.author}</p>

                    <button
                      onClick={() => handleRemove(book.id)}
                      className="w-full mt-6 bg-red-950/30 text-red-500 hover:bg-red-600 hover:text-white px-4 py-4 rounded-xl text-xs font-black uppercase tracking-widest border border-red-900/30 transition-all duration-300"
                    >
                      Purge from List
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ReadListPage
