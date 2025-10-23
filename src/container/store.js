
import { configureStore } from '@reduxjs/toolkit'
 import counterReducer from './reducer';
import employeeReducer from './EmployeeReducer';

 export default configureStore({
  reducer: {
       counter:counterReducer,
       employeeDetails:employeeReducer,
  },
})

// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from './reducer';
// // import EmployeeReducer from "../../../redux_concept/src/redux_container/employeeReducer";
// export default configureStore({
//     reducer:{
//         counter:counterReducer,
//         // employeeDetails:EmployeeReducer,
//     }
// });