import {useState} from 'react'


const Employee=()=>{

    const[users,setUsers]=useState([
        {id:1,name:"ganga",department:"software",performance:95},
        {id:2,name:"harish",department:"designer",performance:78},
        {id:3,name:"aadhi",department:"backend",performance:45},
        {id:4,name:"swe",department:"frontend",performance:38},
    
    ])

    return(
        <div>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>DEPARTMENT</th>
                        <th>PERFORMANCE</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user,index)=>(
                            <tr key={index} 
                            style={{color:user.performance<50?"red":'black'}}>
                                <td>{user.id}</td>
                                   <td>{user.name}</td>
                                      <td>{user.department}</td>
                                         <td>{user.performance}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default Employee;

//1. Employee Performance Table 
// Scenario: Your manager wants a quick dashboard showing employee performance. 
// ● Create a table listing employees with columns: ID, Name, Department, Performance 
// Score. 
// ● Highlight rows where score < 50 in red. 
// ● Render dynamically using an array of objects. 