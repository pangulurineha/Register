import {Link} from "react-router-dom"
import Button from "../components/Button"

function Home(){

return(

<div className="center-page">

<div className="glass-card">

<h1>Student Registration System</h1>

<p>Register students quickly and manage records easily.</p>

<br/>

<Link to="/register">

<Button text="Register Student"/>

</Link>

</div>

</div>

)

}

export default Home