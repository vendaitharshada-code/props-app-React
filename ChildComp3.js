export default function ChildComp3(props){
    return<div>
       <h2>Child Comp 3</h2>
       <p>
        Employee id={props.employee.eid}<br></br>
        Employee name={props.employee.ename}<br></br>
        Employee Dept={props.employee.dept}<br></br>
        Employee Salary={props.employee.salary}<br></br>
       </p>
    </div>
}