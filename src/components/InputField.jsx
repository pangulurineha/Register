function InputField({ label, name, type = "text", onChange }) {

return (

<div className="input-group">

<label>{label}</label>

<input
type={type}
name={name}
onChange={onChange}
/>

</div>

)

}

export default InputField