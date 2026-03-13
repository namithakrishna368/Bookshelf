import { useState } from "react"
import Navbar from "../components/Navbar"
import { useDispatch, useSelector } from "react-redux"
import { addToReadList } from "../redux/readListSlice"
import { editBook, deleteBook } from "../redux/bookSlice"
import toast from "react-hot-toast"

function Dashboard() {
  const books = useSelector((state) => state.books)
  const dispatch = useDispatch()

  const [editingBook, setEditingBook] = useState(null)

  const handleAddToReadList = (book) => {
    dispatch(addToReadList(book))
    toast.success(`📖 '${book.title}' added to ReadList!`)
  }

  const handleEditBook = (book) => {
    setEditingBook(book)
  }

  const handleDeleteBook = (bookId) => {
    dispatch(deleteBook(bookId))
    toast.success("🗑️ Book deleted!")
  }

  const handleSaveEdit = () => {
    if (
      !editingBook.title.trim() ||
      !editingBook.author.trim() ||
      !editingBook.description.trim()
    ) {
      toast.error("All fields are required!")
      return
    }

    dispatch(editBook({ id: editingBook.id, updatedFields: editingBook }))
    toast.success("✏️ Book updated successfully!")
    setEditingBook(null)
  }

  return (
    <div>
      <Navbar />

      <div className="pt-28 pb-12 px-4 sm:px-8 bg-[#0a0a0a] min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b border-white/5 pb-8">
            <h1 className="text-6xl font-black text-white tracking-tighter uppercase italic">Explore Books</h1>
            <div className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs">Total: {books.length} VOLUMES</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {books.map((book) => (
              <div
                key={book.id}
                className="glass-card rounded-3xl overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={book.img || "https://via.placeholder.com/150"}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-sm font-bold italic leading-tight">"{book.description?.substring(0, 80)}..."</p>
                  </div>
                </div>
                <div className="p-8">
                  <h2 className="text-white text-2xl font-black tracking-tight line-clamp-1 mb-1 uppercase">{book.title}</h2>
                  <p className="text-teal-400 text-xs font-black uppercase tracking-[0.3em]">by {book.author}</p>

                  <div className="flex flex-col gap-2 mt-4">
                    <button
                      onClick={() => handleAddToReadList(book)}
                      className="btn-primary w-full text-sm"
                    >
                      Add to ReadList
                    </button>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditBook(book)}
                        className="btn-secondary flex-1 text-sm py-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBook(book.id)}
                        className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-xl text-sm font-semibold transition flex-1"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {editingBook && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-[60] p-4">
          <div className="bg-[#171717] p-10 rounded-[2.5rem] w-full max-w-lg shadow-violet-large border border-white/5">
            <h2 className="text-4xl font-black mb-8 text-center text-white tracking-tighter uppercase italic">Modify Record</h2>

            <div className="space-y-5">
              <div>
                <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Entry Title</label>
                <input
                  type="text"
                  placeholder="BOOK TITLE"
                  value={editingBook.title}
                  onChange={(e) => setEditingBook({ ...editingBook, title: e.target.value })}
                  className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
                />
              </div>
              <div>
                <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Vocal Author</label>
                <input
                  type="text"
                  placeholder="AUTHOR NAME"
                  value={editingBook.author}
                  onChange={(e) => setEditingBook({ ...editingBook, author: e.target.value })}
                  className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
                />
              </div>
              <div>
                <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Cover Repository</label>
                <input
                  type="text"
                  placeholder="IMAGE URL"
                  value={editingBook.img}
                  onChange={(e) => setEditingBook({ ...editingBook, img: e.target.value })}
                  className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700"
                />
              </div>
              <div>
                <label className="text-xs font-black text-zinc-500 ml-2 uppercase tracking-[0.2em] mb-2 block">Abstract</label>
                <textarea
                  placeholder="DESCRIPTION"
                  value={editingBook.description}
                  onChange={(e) => setEditingBook({ ...editingBook, description: e.target.value })}
                  className="w-full bg-black border border-white/5 px-6 py-4 rounded-xl focus:ring-2 focus:ring-violet-500 transition-all font-bold text-white placeholder-zinc-700 h-32 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setEditingBook(null)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="btn-primary flex-1"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
