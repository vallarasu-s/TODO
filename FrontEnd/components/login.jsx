import { useState } from "react";
import '../components_css/login.css'

function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handSubmet = async(e)=>{
        e.preventDefault()

        const response = await fetch("http://localhost:5000/auth/login",{
            method:"post",
            headers:{"Content-Type":"application/json"},
            body : JSON.stringify({
                username,
                password
            })
        })
        const data = await response.json()
    }


    return(
        <>
            <form onSubmit = {handSubmet}>
                <h2>Username</h2>
                <input type = "username" 
                 value = {username}
                 onChange = {(e)=>setUsername(e.target.value)}/>

                <h2>Password</h2>
                <div className="password-field">
                    <input type = {showPassword ? "text" : "password"}
                     value = {password}
                     onChange = {(e)=> setPassword(e.target.value)}/>
                    <button type="button" className="password-toggle"
                     onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>

                <button type = "submit">Login</button>
            </form>
        </>
    )
}

function Register(){
    const [username, setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handsubmit = async(e)=>{
        e.preventDefault()

        const respnse = awaitfetch("http://localhost:5000/auth/register",{
            method:"post",
            headers:{"Content-Type":"application/json"},
            body : JSON.stringify({
                username,
                password,
                confirmPassword
            })
        })
        const data = await respnse.json()
    }

    return(
        <>
            <form onSubmit = {handsubmit}>
                <h2>Enter your Name</h2>
                <input type = "text"
                 value = {username}
                 onChange = {(e)=>setUsername(e.target.value)}
                />
                <h2>Create Password</h2>
                <div className="password-field">
                    <input type = {showPassword ? "text" : "password"}
                     value = {password}
                     onChange = {(e)=>setPassword(e.target.value)}
                    />
                    <button type="button" className="password-toggle"
                     onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                <h2>Confirm Password</h2>
                <div className="password-field">
                    <input type = {showConfirmPassword ? "text" : "password"}
                     value = {confirmPassword}
                     onChange = {(e)=>setConfirmPassword(e.target.value)}
                    />
                    <button type="button" className="password-toggle"
                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                        {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                </div>
                <button type = "submit">Register</button>
            </form>

        </>
    )
}

export {Login, Register}