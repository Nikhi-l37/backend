import { useState } from "react";
import api, { setAccessToken } from "../api/axios";

function Login(){

const [name,setName] = useState("");
const [password,setPassword] = useState("");

const login = async ()=>{

const res = await api.post("/auth/login",{
name,
password
});

setAccessToken(res.data.accessToken);

alert("Login success");

}

return(

<div>

<h2>Login</h2>

<input
placeholder="name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={login}>Login</button>

</div>

);

}

export default Login;