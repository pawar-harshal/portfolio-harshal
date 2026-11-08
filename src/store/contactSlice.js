import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { sendContactMessageService } from "../utils/apiHelper";

export const sendContactMessage = createAsyncThunk(
  "contact/sendContactMessage",
  async (values, { rejectWithValue }) => {
    try {
      return await sendContactMessageService(values);
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || "Failed to send message.");
    }
  },
);

const contactSlice = createSlice({
  name: "contact",
  initialState: {
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    resetContactStatus(state) {
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendContactMessage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(sendContactMessage.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(sendContactMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { resetContactStatus } = contactSlice.actions;
export default contactSlice.reducer;
