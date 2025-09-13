import React from "react"

const EmployeeTable = (props)=>{
    return(
        <>
        <div>
            <h2>📜EmployeeTable</h2>
            <table border=" 1" >
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Salary</th>
                </tr>
            </thead>
        <tbody>
            
                {props.employees.map((emp) => (
                    <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.salary}</td>
                </tr>
    

                ))}
        </tbody>
        </table>

        </div>
        </>
        
    );
};
export default EmployeeTable;