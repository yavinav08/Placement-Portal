import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  jafData: null,
  error: null,
};

const jafSlice = createSlice({
  name: "JAF",
  initialState,
  reducers: {
    setLoading(state) {
      state.loading = !state.loading;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    updateJAF(state, action) {
      state.jafData = { ...state.jafData, ...action.payload };
    },
    setJAF(state, action) {
      state.jafData = action.payload;
    },
    setSalary(state, action) {
      const { programme, key, value } = action.payload;
      //update job salary details
      if (!programme) {
        state.jafData.salary = { ...state.jafData.salary, [key]: value };
        return;
      }

      let newData = state.jafData.salary;

      if(!newData){
        newData = {
          details : [],
          salary_structure : "",
        }
      }
      const programmeIndex = newData.details?.findIndex(
        (el) => el.programme === programme
      );
      if (programmeIndex !== undefined && programmeIndex !== -1) {
        newData.details[programmeIndex][key] = value;
      } else {
        if (newData.details) {
          newData.details = [...newData.details, { programme, [key]: value }];
        } else {
          newData["details"] = [{ programme, [key]: value }];
        }
      }
      state.jafData.salary = newData;
    },
    setSelectionProcess(state, action) {
      state.jafData.selection_process = {
        ...state.jafData.selection_process,
        ...action.payload,
      };
    },
    setBondContract(state, action){
      state.jafData.bond_contract = {
        ...state.jafData.bond_contract,
        ...action.payload,
      };
    },
    setSchoolEligiblity(state, action){
      state.jafData.eligibility = {
        ...state.jafData.eligibility,
        ...action.payload,
      }
    }
    
  },
});

export const {
  setLoading,
  setError,
  updateJAF,
  setBondContract,
  setSalary,
  setSelectionProcess,
  setJAF,
  setSchoolEligiblity
} = jafSlice.actions;
export default jafSlice.reducer;
