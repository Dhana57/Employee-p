import React,{useEffect, useState} from 'react'
import { listEmployees,deleteEmployee } from '../../Services/EmployeeServiec'
import {useNavigate} from 'react-router-dom'

const ListEmployeeComponent = () => {

    const [employees,setEmployees] = useState([])

    const navigator=useNavigate();

     useEffect(()=>{
        getAllEmloyee();
     },[]) 

     function getAllEmloyee(){
        listEmployees().then((response)=>{
            setEmployees(response.data);
        }).catch((error)=>{
            console.error(error);
        })
     }

function addNewEmployee(){
    navigator('/add-employee')
}
 function removeEmployee(id)
{
  console.log(id );
  deleteEmployee(id).then((response)=>{
    getAllEmloyee();
  }).catch(error=>{
    console.error(error);
  })
}

function updateEmployee(id){
    navigator(`/update-employee/${id}`)
}

  return (
    
    <div className='container'>
        <h2>ListEmployeeComponent
            <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>
        </h2>
        <table className='table  table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Employee Id</th>
                    <th>Employee Name</th>
                    <th>Employee Age</th>
                    <th>Employee Gender</th>
                    <th>Employee Phone</th>
                    <th>Employee Department</th>
                    <th>Employee position</th>
                    <th>Employee Salary</th>
                   <th>Action</th>
                   <th>Delete</th>
                     
                </tr>
           </thead>
            <tbody>
                {
                    employees.map(employee =>
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.age}</td>
                            <td>{employee.gender}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.department}</td>
                            <td>{employee.position}</td>
                            <td>{employee.salary}</td>
                            <td><button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button></td>
                                <td><button className='btn btn-danger' onClick={()=>removeEmployee(employee.id)} 
                                style={{marginLeft:'10px'}}>Delete</button>
                            </td>

                        </tr>)
                }
            </tbody>
             
        </table>
        
        </div>
  )
}

export default ListEmployeeComponent