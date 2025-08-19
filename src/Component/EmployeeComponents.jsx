import React, { useEffect, useState } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { createEmployee, deleteEmployee, getEmployee, updateEmployee } from '../../Services/EmployeeServiec';

const EmployeeComponents = () => {
  const [name, setname] = useState('');
  const [age, setage] = useState('');
  const [department, setdepartment] = useState('');
  const [email, setemail] = useState('');
  const [gender, setgender] = useState('');
  const [phone, setphone] = useState('');
  const [position, setposition] = useState('');
  const [salary, setsalary] = useState('');

  const [errors, setErrors] = useState({});

const navigate = useNavigate();
  const { id } = useParams();
  useEffect(()=>{
    if(id){
        getEmployee(id).then((response)=>{
            setname(response.data.name);
            setage(response.data.age);
            setdepartment(response.data.department);
            setemail(response.data.email);
            setgender(response.data.gender);
            setphone(response.data.phone);
            setposition(response.data.position);
            setsalary(response.data.salary);
        }).catch(errors=>{ 
            console.error(errors);
        })
    }
  },[id])



  function validateForm() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!age) newErrors.age = 'Age is required';
    if (!department.trim()) newErrors.department = 'Department is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!gender.trim()) newErrors.gender = 'Gender is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (!position.trim()) newErrors.position = 'Position is required';
    if (!salary) newErrors.salary = 'Salary is required';
    return newErrors;
  }

  function saveOrUpdateEmployee(e) {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors); 
      return; 
    }

    const employee = { name, age, department, email, gender, phone, position, salary };
    console.log('Submitting:'+ employee);

    if(id){
        updateEmployee(id,employee).then((response)=>{
            console.log(response.data);
            navigate('/employees');
            
        }).catch(errors =>{
            console.error(errors);
        })
    .catch((error) => {
        console.error('Error  employee:', error);
      })
    }
      else{
    createEmployee(employee)
      .then((response) => {
        console.log(response.data);
        navigate('/employees');
      })
    }

  }


  function removeEmployee(id)
{
  console.log(id);
  deleteEmployee(id).then((response)=>{
  }).catch(errors=>{
    console.error(errors);
  })
}




  function pageTitle(){
    if(id){
        return <h2 className='text-center'>Update Employee</h2>
    }else{
       return <h2 className='text-center'>Add Employee</h2> 
    }
  }

  return (
    <div className='container'>
      <div className='row'>
        <div className='card col-md-8 offset-md-2 mt-5'>
            {         
            pageTitle()  
            }
          <div className='card-body'>
            <form>
              <div className='form-group mb-2'>
                <label className='form-label'>Name</label>
                <input
                  type='text'
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
                {errors.name && <div className='text-danger'>{errors.name}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Age</label>
                <input
                  type='number'
                  className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                  value={age}
                  onChange={(e) => setage(e.target.value)}
                />
                {errors.age && <div className='text-danger'>{errors.age}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Department</label>
                <input
                  type='text'
                  className={`form-control ${errors.department ? 'is-invalid' : ''}`}
                  value={department}
                  onChange={(e) => setdepartment(e.target.value)}
                />
                {errors.department && <div className='text-danger'>{errors.department}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Email</label>
                <input
                  type='email'
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={email}
                  onChange={(e) => setemail(e.target.value)}
                />
                {errors.email && <div className='text-danger'>{errors.email}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Gender</label>
                <input
                  type='text'
                  className={`form-control ${errors.gender ? 'is-invalid' : ''}`}
                  value={gender}
                  onChange={(e) => setgender(e.target.value)}
                />
                {errors.gender && <div className='text-danger'>{errors.gender}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Phone</label>
                <input
                  type='text'
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  value={phone}
                  onChange={(e) => setphone(e.target.value)}
                />
                {errors.phone && <div className='text-danger'>{errors.phone}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Position</label>
                <input
                  type='text'
                  className={`form-control ${errors.position ? 'is-invalid' : ''}`}
                  value={position}
                  onChange={(e) => setposition(e.target.value)}
                />
                {errors.position && <div className='text-danger'>{errors.position}</div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Salary</label>
                <input
                  type='number'
                  className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
                  value={salary}
                  onChange={(e) => setsalary(e.target.value)}
                />
                {errors.salary && <div className='text-danger'>{errors.salary}</div>}
              </div>
              <button className='btn btn-success' onClick={saveOrUpdateEmployee}>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponents;
