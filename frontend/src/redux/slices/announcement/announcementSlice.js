import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  announcements: [],
  savedAnnouncements: [],
  isAnnouncementLoading: true,
  isSavedAnnouncementLoading: true,
};

const announcementsSlice = createSlice({
  name: "announcement",
  initialState,
  reducers: {
    replaceAnnouncements: (state, action) => {
      state.announcements = action.payload;
    },
    replaceSavedAnnouncements: (state, action) => {
      state.savedAnnouncements = action.payload;
    },
    addAnnouncement: (state, action) => {
      state.announcements = [action.payload, ...state.announcements];
    },
    addSavedAnnoucements: (state, action) => {
      state.savedAnnouncements = [action.payload, ...state.savedAnnouncements];
    },
    setIsAnnouncementLoading: (state, action) => {
      state.isAnnouncementLoading = action.payload;
    },
    setIsSavedAnnouncementLoading: (state, action) => {
      state.isSavedAnnouncementLoading = action.payload;
    },
    removeSavedAnnouncement: (state, action) => {
      state.savedAnnouncements = state.savedAnnouncements.filter(
        (announcement) => announcement._id !== action.payload
      );
    },
  },
});

export const announcementsActions = announcementsSlice.actions;
export default announcementsSlice.reducer;
