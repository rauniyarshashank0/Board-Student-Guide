import React, { useState } from "react";

function RegistrationForm() {

 const [student,setStudent] = useState({
   name:"",
   email:"",
   gender:"",
   contact:"",
   school:"",
   board:""
 });

 const handleChange=(e)=>{
   setStudent({...student,[e.target.name]:e.target.value});
 }

 return(
  <div className="card">
   <h2>Student Registration</h2>

   <input
    type="text"
    name="name"
    placeholder="Full Name"
    onChange={handleChange}
   />

   <input
    type="email"
    name="email"
    placeholder="Email"
    onChange={handleChange}
   />

   <select name="gender" onChange={handleChange}>
      <option>Select Gender</option>
      <option>Male</option>
      <option>Female</option>
      <option>Other</option>
   </select>

   <input
    type="text"
    name="contact"
    placeholder="Mobile Number"
    onChange={handleChange}
   />

   <input
    type="text"
    name="school"
    placeholder="School Name"
    onChange={handleChange}
   />

   <select name="board" onChange={handleChange}>
      <option>Select Board</option>
      <option>CBSE</option>
      <option>ICSE</option>
      <option>NIOS</option>
      <option>UP Board</option>
      <option>Bihar Board</option>
      <option>MP Board</option>
      <option>Rajasthan Board</option>
      <option>Maharashtra Board</option>
      <option>Tamil Nadu Board</option>
      <option>Kerala Board</option>
   </select>

   <button>Register</button>
  </div>
 )
}

export default RegistrationForm;