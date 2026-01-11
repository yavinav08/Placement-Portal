import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    announcements: [],
    profile: null,
    eligibleJobs: [],
    currJobs: [],
    prevJobs: [],
    preferenceList: [],
    isHomeLoading: true,
    isEligibleJobsLoading: true,
    isCurrJobsLoading: true,
    isPrevJobsLoading: true,
    isPreferenceListLoading: true,
};

const studentSlice = createSlice({
    name: 'student',
    initialState,
    reducers: {
        setAnnouncements: (state, action) => {
            state.announcements = action.payload;
        },
        setProfile: (state, action) => {
            state.profile = action.payload;
        },
        setEligibleJobs: (state, action) => {
            state.eligibleJobs = action.payload
        },
        setCurrJobs: (state, action) => {
            state.currJobs = action.payload
        },
        setPrevJobs: (state, action) => {
            state.prevJobs = action.payload
        },
        setPreferenceList: (state, action) => {
            state.preferenceList = action.payload
        },
        setIsHomeLoading: (state, action) => {
            state.isHomeLoading = action.payload;
        },
        setIsEligibleJobsLoading: (state, action) => {
            state.isEligibleJobsLoading = action.payload;
        },
        setIsCurrJobsLoading: (state, action) => {
            state.isCurrJobsLoading = action.payload;
        },
        setIsPrevJobsLoading: (state, action) => {
            state.isPrevJobsLoading = action.payload;
        },
        setIsPreferenceListLoading: (state, action) => {
            state.isPreferenceListLoading = action.payload;
        },
    }
});

export const studentActions = studentSlice.actions;
export default studentSlice.reducer;