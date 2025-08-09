import { useEffect, useState } from "react"
import { NavLink } from "react-router"
import {toast} from "react-toastify"
import { useNavigate } from "react-router"
import { useAuth } from "../store/auth"

export function Login({isLoggedIn}) {
    // const [user, setUser] = useState({
    //     username: "",
    //     password: "",
    // });

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {setUserToken, URL, isAdmin} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await fetch(`${URL}/public/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({username, password})
        });
        
        if(response.ok) {
            // Get the token as text instead of parsing as JSON
            const token = await response.text();
            console.log(token);
            setUserToken(token);
            navigate("/");
            // toast.success("Login successful");
        } else {
            // For error responses, try to get JSON error message
            const errorData = await response.json();
            toast.error(errorData.msg);
        }
    } catch (error) {
        console.log(error);
        toast.error("Login failed");
    }
}

    return <section className="login">
        <form className="login-container" onSubmit={handleSubmit}>
            <h2>Sign in</h2>
            <input type="text" name="email" id="email" placeholder="Enter username" value={username} onChange={(e)=>{setUsername(e.target.value)}} autoComplete="off"/>
            <input type="password" name="password" id="password" placeholder="Enter password" value={password} onChange={(e)=> {setPassword(e.target.value)}} autoComplete="off"/>
            <p>New here? Let's make it official <NavLink to={'/register'}>Sign Up</NavLink></p>
            <button>Sign In</button>
        </form>
    </section>
}