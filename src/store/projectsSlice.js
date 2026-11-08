import { createSlice } from "@reduxjs/toolkit";
import projects from "../data/projects";

const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();

const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    items: projects,
    allTags,
    activeFilter: "All",
  },
  reducers: {
    setFilter(state, action) {
      state.activeFilter = action.payload;
    },
  },
});

export const selectFilteredProjects = (state) => {
  const { items, activeFilter } = state.projects;
  if (activeFilter === "All") return items;
  return items.filter((p) => p.tags.includes(activeFilter));
};

export const { setFilter } = projectsSlice.actions;
export default projectsSlice.reducer;
