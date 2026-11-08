import { configureStore } from "@reduxjs/toolkit";

import uiReducer from "./uiSlice";
import projectsReducer from "./projectsSlice";
import contactReducer from "./contactSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    projects: projectsReducer,
    contact: contactReducer,
  },
});
