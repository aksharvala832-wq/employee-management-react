import { useState, useEffect,useRef } from "react";
import './App.css'

function Welcome (props) {
  return (
    <h2>
      Welcome {props.name}
      </h2>
  );
}

function App() {

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("")
  const [editingEmployee, setEditingEmployee] = useState(null);

  console.log(editingEmployee);

  //CREATE  

  function addEmployee(){ 

    if(!name || !department){
      setError("Plese fill all fields.")
      return;
    }

  const employee = {
     id: Date.now(),
     name,
     department,
  };

  console.log(employee);
  
setEmployees([...employees , employee]);  

  //clere inputs
    setName("")
    setDepartment("")

  //clere error
  setError("")

  }

  // DELETE

  function deleteEmployee(index){

    const updateEmployees = employees.filter((employee, i) => {
      return i !== index;
    });

    setEmployees(updateEmployees);
    
  }

  //EDIT

  function editEmployee(employee) {

  setName(employee.name);
  setDepartment(employee.department);

  setEditingEmployee(employee);

}

//UPDATE

function updateEmployee() {

  const updatedEmployees =
    employees.map((employee) => {

      if (employee.id === editingEmployee.id) {

        return {
          ...employee,
          name,
          department,
        };

      }

      return employee;

    });

  setEmployees(updatedEmployees);

  setEditingEmployee(null);

  setName("");
  setDepartment("");
} 

  useEffect(() => {
    inputRef.current.focus();
     }, []);

const inputRef = useRef(null);
  

  return (
    <div>

      <Welcome name ={name}/>

      <h1>Employee Management</h1>

      <input
      ref={inputRef}
       type="text"
       placeholder="Enter Name"
       value={name}
       onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

       <input
       type="text"
       placeholder="Enter Department"
       value={department}
       onChange={(e) => setDepartment(e.target.value)}
      />

      <br /><br />

      {error && <p>{error}</p>}

      <button onClick={
             editingEmployee
            ? updateEmployee
            : addEmployee
        }
      >
        {
          editingEmployee
            ? "Update Employee"
            : "Add Employee"
        }
      </button>

      <br /><br />


      <h3>Name:{name}</h3>
      <h3>Department:{department}</h3>

<hr />

<h2>Employees</h2>

{
  employees.map((employee) => (
    <div key={employee.id}>
      <h3>{employee.name}</h3>
      <p>{employee.department}</p>

      <button onClick={() => editEmployee(employee)}>Edit</button>

      <button onClick={() => deleteEmployee(employee.id)}>Delete</button>

      <hr />
    </div>
  ))
}
     
    </div>
  );
}

export default App;