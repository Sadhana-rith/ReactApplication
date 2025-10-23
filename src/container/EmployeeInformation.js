import React,{useEffect, useRef, useState} from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { increment,decrement } from './reducer';

import {addEmployee,updateEmployee,deleteEmployee}  from './EmployeeReducer';// import '/style.css';
// import './.css';



 const  EmployeeInformation=()=>{

const [show,setShow]=useState(false);
const [showUpdate,setShowUpdate]=useState(false);

const changeButton=useRef();


const [empData,setEmpdata]=useState({
        empId:0,
        name:"",
        department:""
 });
    const readEmployee=useSelector((state) => state.employeeDetails.details);
    const dispatch=useDispatch();

  useEffect(()=>{
     console.log(readEmployee);

  },[show])
//
const registerinfo=(event)=>{
    console.log("register info");
    
    event.preventDefault();
   
   if(empData.name !=="" && empData.department !=="None...")
   {
    const newObj={...empData,empId:readEmployee.length+1};
     if(newObj)
        dispatch(addEmployee({newObj}));     
    }
    else{
        alert("Fill the employee information");
    }
    
    setShow(true);
    //clear the text box
       setEmpdata({
      name: "",
      department: "None...", 
    });
}



const editEmployeeInfo=(item)=>{
   console.log("Inside Edit");
   console.log(item);
 setEmpdata({...empData,empId:item.empId,name: item.name,department: item.department});
setShowUpdate(true);
// document.getElementById("submitButton").innerHTML="Update";
changeButton.current.textContent="Update";

     setShow(true);

//updateEmployeeInfo();
}


const updateEmployeeInfo=(event)=>{
     event.preventDefault();
    console.log("INside Update Employee info");
    console.log(empData);
     dispatch(updateEmployee({empData}));

     changeButton.current.textContent="Register";
    
     setShowUpdate(false);
      alert("Updated Successsfully");
      setEmpdata({
      name: "",
      department: "None...", 
    });

}

const deleteEmployeeInfo=(itemIndex)=>{
    setShowUpdate(false);
     console.log("Inside delete");
     dispatch(deleteEmployee({itemIndex}));

}


    return(

        <div id="parent">
            <div id="child">
                <form>{/* onSubmit={registerinfo}>*/}
                <center><h3> Employees Details</h3></center>
                <div id="con">                    
                    <div><label htmlFor='name'>Enter Name  :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<input id="name" type="text" placeholder="Employee Name" value={empData.name} onChange={(e)=>{setEmpdata({...empData,name:e.target.value})}} ></input>  </div>              
                    <div><label htmlFor='department'>Select Department: </label><select id="department" onChange={(e)=>{setEmpdata({...empData,department:e.target.value})}} value={empData.department}>
                    <option>None... </option>
                    <option>Developer </option>
                    <option>Tester </option>
                    <option>Analysis </option>
                    <option>Marketting </option>
                    <option>Accounting </option>
                </select> </div> </div>

                <div id="bttons">
                <div><button ref={changeButton} id="submitButton" type={showUpdate?"Button":"Submit"} onClick={showUpdate?updateEmployeeInfo:registerinfo}> Register </button></div>
                {/* <div class="updatebutton"><button onClick={updateEmployeeInfo}> Update </button></div> */}
                </div>
            </form>
            </div>

             {show && <table title="Employee Details" style={{ borderCollapse: "collapse", width: "60%" }}>
            <thead>
                <tr>
                    <th  style={styles.th}>Employee Id</th>
                    <th  style={styles.th}>EmloyeeNAme</th>
                    <th  style={styles.th}>Department</th>
                    <th style={styles.th}>Update </th>
                </tr>
            </thead>
            <tbody>
            {   
                readEmployee?.map((item,index)=>{
                    let { empId,name,department }=item;
                console.log({empId});
                    
                    return(<tr key={index}>
                    <td style={styles.td}>{empId}</td>
                    <td style={styles.td}>{name}</td>
                    <td style={styles.td}>{department}</td>
                    <td style={styles.td}><button id="editbutton" onClick={()=>{editEmployeeInfo(item)}}> Edit </button><button onClick={()=>{deleteEmployeeInfo(index)}}> Delete </button></td>
        
                  </tr>);
                }
            )
            }
            </tbody> 
            </table>} 
               <h3>End of Program</h3>
                   
      </div>
    )
    
}
export default EmployeeInformation;



const styles = {
  th: {
    border: "1px solid #333",
    padding: "10px",
    background: "#f2f2f2",
  },
  td: {
    border: "1px solid #333",
    padding: "10px",
    textAlign: "center",
  },
};
