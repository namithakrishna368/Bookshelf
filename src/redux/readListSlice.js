import { createSlice } from "@reduxjs/toolkit"

const initialState = []

const readListSlice = createSlice({
  name: "readList",
  initialState,
  reducers: {
    addToReadList: (state, action) => {
      const book = action.payload
      if (!state.find((b) => b.id === book.id)) {
        state.push(book)
      }
    },
    removeFromReadList: (state, action) => {
      return state.filter((b) => b.id !== action.payload)
    },
  },
})

export const { addToReadList, removeFromReadList } = readListSlice.actions
export default readListSlice.reducer
