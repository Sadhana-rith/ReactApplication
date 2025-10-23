import { createSlice } from '@reduxjs/toolkit'

export const employeeSlice = createSlice({
  name: 'employee',
  initialState: {
    details:[]
  },
  reducers: {
    addEmployee:(state,action)=>{
       // console.log(action);   
       console.log("from reducer");
       console.log(action.payload.newObj);
      state.details.push(action.payload.newObj);
   },
    
   
   updateEmployee: (state, action) => {
            console.log("UPdate employee-----Reducer");
const { empId, name, department } = action.payload.empData;

const index = state.details.findIndex(  emp => emp.empId === empId);
// console.log("Index")
// console.log(index);

if (index !== -1) {
        //console.log(state.details[index]);
        state.details[index] = { ...state.details[index], name, department };
        //console.log("Edited");
      }
   },

deleteEmployee: (state, action) => {
 console.log("Delete employee-----Reducer");
 state.details.splice(action.payload.itemIndex, 1);
        console.log("Deleted");
      
   }

}
})

// Action creators are generated for each case reducer function
export const { addEmployee,updateEmployee,deleteEmployee} = employeeSlice.actions

export default employeeSlice.reducer

