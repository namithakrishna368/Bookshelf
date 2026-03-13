import { createSlice } from "@reduxjs/toolkit"

const initialState = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    img: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    description: "A novel set in the Roaring Twenties following the mysterious millionaire Jay Gatsby and his obsession with the beautiful Daisy Buchanan.",
  },
]

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.push(action.payload)
    },
    editBook: (state, action) => {
      const { id, updatedFields } = action.payload
      const index = state.findIndex((book) => book.id === id)
      if (index !== -1) {
        state[index] = { ...state[index], ...updatedFields }
      }
    },
    deleteBook: (state, action) => {
      return state.filter((book) => book.id !== action.payload)
    },
  },
})

export const { addBook, editBook, deleteBook } = bookSlice.actions
export default bookSlice.reducer
