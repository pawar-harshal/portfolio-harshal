import { createSlice } from "@reduxjs/toolkit";

// Small cross-cutting UI flags that more than one component needs to
// read: whether the CI/CD-style preloader has finished (gates the
// hero's entrance animation) and whether the mobile nav drawer is
// open. Theme itself lives in useTheme (it has to run before React
// mounts to avoid a flash), this slice just mirrors it for anything
// that wants to read it without prop-drilling.
const uiSlice = createSlice({
  name: "ui",
  initialState: {
    preloaderDone: false,
    mobileMenuOpen: false,
  },
  reducers: {
    setPreloaderDone(state, action) {
      state.preloaderDone = action.payload;
    },
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
  },
});

export const { setPreloaderDone, setMobileMenuOpen, toggleMobileMenu } = uiSlice.actions;
export default uiSlice.reducer;
