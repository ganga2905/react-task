import React, { useState } from 'react'
import './student.css'

const StudentForm = () => {

    const[name,setName]=useState('');
    const[age,setAge]=useState('');
    const[grade,setGrade]=useState('');


    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!name||!age|!grade){
            alert('please fiiled all details')
            return;
        }
        console.log(name,age,grade);

        alert('submitted succesfully')
        setAge('')
        setGrade('')
        setName('')

    }

  return (
    <div className='container'>
                  <h2>Student Form</h2>
        <form onSubmit={handleSubmit}>
            <input type="text"
            placeholder='Enter Name'
            value={name}
            onChange={(e)=>setName(e.target.value)}/><br/><br/>
            <input type="number"
            placeholder='Enter Number'
            value={age}
            onChange={(e)=>setAge(e.target.value)}/><br/><br/>
            <input type="text"
            value={grade}
            placeholder='Enter Grade'
            onChange={(e)=>setGrade(e.target.value)}/><br/><br/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default StudentForm

/*Task 3 – Event Handling

Objective: Handle user actions

Create a component StudentForm

Input fields: name, age, grade

Submit button → onSubmit handler to log form data

On typing in inputs, update state dynamically

Bonus: Show an alert when form is submitted successfully

form submit event*/