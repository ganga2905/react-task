// const Subject=()=>{
//      const 
//     return(
//         <div>

//         </div>
//     )
// }
//  export default Subject;
/*

import React, { useState } from "react";

const StudentSubjects = () => {

  const subjects = ["Maths", "Science", "English", "Art"];

  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const handleChange = (subject) => {
    if (selectedSubjects.includes(subject)) {
      // remove subject
      setSelectedSubjects(
        selectedSubjects.filter(item => item !== subject)
      );
    } else {
      // add subject
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  return (
    <div>
      <h2>Select Elective Subjects</h2>

      {subjects.map((subject) => (
        <div key={subject}>
          <input
            type="checkbox"
            value={subject}
            onChange={() => handleChange(subject)}
          />
          <label>{subject}</label>
        </div>
      ))}

      <h3>Selected Subjects:</h3>

      {selectedSubjects.length > 0 ? (
        <ul>
          {selectedSubjects.map((sub) => (
            <li key={sub}>{sub}</li>
          ))}
        </ul>
      ) : (
        <p>No subjects selected</p>
      )}
    </div>
  );
};

export default StudentSubjects;
*/

/*6. Student Subjects Checkbox 
Scenario: Students can select their elective subjects online. 
● Each student has an array of subjects: Maths, Science, English, Art. 
● Render checkboxes for subjects. 
● Display selected subjects dynamically below the form. */



import React, { useState } from 'react'

const Subject = () => {

const  subjects=["maths","science","english","art"];

const [selectSubject,setSelectSubject]=useState([])

  return (
    <div>
        <ul>
        {
         subjects.map((e)=>(
        <li>
         <input type="checkbox" onChange={(e)=>setSelectSubject(e.target.value)}/>
         <label>{e}</label>
          </li>
            ))
        }
           </ul>
    
    {
        selectSubject.map((e)=>(
            <li>{e}</li>
        ))
    }


    </div>
  )
}

export default Subject




























