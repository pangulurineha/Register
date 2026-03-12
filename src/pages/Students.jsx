function Students(){

const students = JSON.parse(localStorage.getItem("students")) || []

return(

<div className="center-page">

<div className="glass-card">

<h2>Registered Students</h2>

<div className="student-grid">

{students.map((s,i)=>(

<div key={i} className="student-card">

<div className="avatar">

{s.photo
? <img src={s.photo} className="avatar-img"/>
: <span className="avatar-icon">👤</span>
}

</div>

<h3 className="student-name">
{s.firstname} {s.lastname}
</h3>

<p>{s.email}</p>
<p>{s.phone}</p>
<p>{s.department} • Year {s.year}</p>
<p>Roll No: {s.roll}</p>

</div>

))}

</div>

</div>

</div>

)

}

export default Students