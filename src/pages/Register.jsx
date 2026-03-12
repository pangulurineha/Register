import { useState } from "react"
import { useNavigate } from "react-router-dom"

import InputField from "../components/InputField"
import UploadImage from "../components/UploadImage"
import Button from "../components/Button"
import FormProgress from "../components/FormProgress"

function Register(){

const navigate = useNavigate()

const [student,setStudent] = useState({})
const [passwordStrength,setPasswordStrength] = useState(0)
const [progress,setProgress] = useState(0)

function handleChange(e){

const {name,value} = e.target

const updated = {
...student,
[name]:value
}

setStudent(updated)

calculateProgress(updated)

}

function calculateProgress(data){

let totalFields = 12
let filled = Object.values(data).filter(v=>v && v!=="").length

setProgress(Math.floor((filled/totalFields)*100))

}

function checkPassword(e){

handleChange(e)

let val = e.target.value
let strength = 0

if(val.length>5) strength++
if(/[A-Z]/.test(val)) strength++
if(/[0-9]/.test(val)) strength++
if(/[^A-Za-z0-9]/.test(val)) strength++

setPasswordStrength(strength)

}

function handleSubmit(e){

e.preventDefault()

let students = JSON.parse(localStorage.getItem("students")) || []

students.push(student)

localStorage.setItem("students",JSON.stringify(students))

navigate("/success")

}

function handleImageUpload(image){

setStudent(prev=>({
...prev,
photo:image
}))

}

return(

<div className="center-page">

<div className="glass-card">

<h2>Student Registration</h2>

<FormProgress progress={progress}/>

<form onSubmit={handleSubmit}>

<h3>Personal Details</h3>

<div className="form-grid">

<InputField label="First Name" name="firstname" onChange={handleChange}/>
<InputField label="Last Name" name="lastname" onChange={handleChange}/>

<div className="input-group">
<label>Gender</label>
<select name="gender" onChange={handleChange}>
<option value="">Select Gender</option>
<option>Male</option>
<option>Female</option>
<option>Other</option>
</select>
</div>

</div>


<h3>Contact Details</h3>

<div className="form-grid">

<InputField label="Email" name="email" type="email" onChange={handleChange}/>
<InputField label="Phone Number" name="phone" onChange={handleChange}/>

</div>


<h3>Academic Details</h3>

<div className="form-grid">

<InputField label="Roll Number" name="roll" onChange={handleChange}/>

<div className="input-group">
<label>Department</label>
<select name="department" onChange={handleChange}>
<option value="">Select Department</option>
<option>CSE</option>
<option>ECE</option>
<option>EEE</option>
<option>MECH</option>
<option>CIVIL</option>
</select>
</div>

<div className="input-group full">
<label>Year</label>
<select name="year" onChange={handleChange}>
<option value="">Select Year</option>
<option>1</option>
<option>2</option>
<option>3</option>
<option>4</option>
</select>
</div>

</div>


<h3>Address</h3>

<div className="form-grid">

<InputField label="City" name="city" onChange={handleChange}/>
<InputField label="State" name="state" onChange={handleChange}/>
<InputField label="Country" name="country" onChange={handleChange}/>

</div>


<h3>Account Setup</h3>

<div className="form-grid">

<InputField label="Password" name="password" type="password" onChange={checkPassword}/>
<InputField label="Confirm Password" name="confirmPassword" type="password" onChange={handleChange}/>

</div>

<div className="strength-bar">
<div className={`strength level-${passwordStrength}`}></div>
</div>


<h3>Extras</h3>

<UploadImage onImageUpload={handleImageUpload}/>

<div className="input-group">
<label>
<input type="checkbox" required/> I agree to the terms
</label>
</div>

<Button text="Register Student" type="submit"/>

</form>

</div>

</div>

)

}

export default Register