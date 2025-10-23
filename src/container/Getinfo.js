import React from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { increment,decrement } from './reducer';
import { useNavigate } from 'react-router-dom';
import EmployeeInformation from './EmployeeInformation';
import EmployeeReducer from './EmployeeReducer';

// import '/style.css';
// import './.css';



 const GetInfo=()=>{

    const count=useSelector((state) => state.counter.count);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    return(

        <div id="parent">
            <div id="child">
                <h3>Number of Employees attendig the meeting :</h3>
                <div class="con"><button aria-label="increment value" onClick={()=>{dispatch(increment())}}> + </button></div>
                <div class="con"><span>{count}</span></div>
                <div class="con"><button aria-label="decrement value" onClick={()=>{dispatch(decrement())}}> - </button></div>
            </div>
            <button onClick={()=>navigate('./EmployeeInformation')}>Register Employee</button>
        </div>
    )
    
}
export default GetInfo;