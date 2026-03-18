import { useState } from "react";
import api, { setAccessToken } from "../api/axios";

function Register(){

const [name,setName] = useState("");
const [password,setPassword] = useState("");
const [age,setAge] = useState("");
const [role,setRole] = useState("");


const Register = async ()=>{

const res = await api.post("/auth/register",{
name,
age,
password,
role
});

alert("Registration success, now login");

}

return(

<div>

<h2>Register</h2>

<input
placeholder="name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="age"
type="number"
onChange={(e)=>setAge(e.target.value)}
/>

<input
placeholder="password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>

<input
placeholder="role"
type="text"
onChange={(e)=>setRole(e.target.value)}
/>


<button onClick={Register}>Register</button>

</div>

);

};

export default Register;