import { useState } from "react";

import API from "../utilities/api"

import { AuthContext } from "../context/AuthContext";

const Register =()=>{

    const[form, setForm] = useState ({name: "", email:"", password:""})
    const [message, setMessage] =useState("")
    const {loginUser} = useContext (AuthContext)

    const handleChange =(e)=>{
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit =async (e) =>{

        e.preventDefault()
        try{
            const res = await API.post ("/auth/register", form)
            loginUser(res.data.user, res.data.token)
            setMessage ("Registration Successful!")
        }
        catch(error){
             setMessage(err.response?.data?.message || "Error registering")
        }
    }

    return (
        <div>
            <h2>Register</h2>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                   <input name="name" placeholder="Name" onChange={handleChange} required />
                   <input name="email" placeholder="Email" onChange={handleChange} required />
                   <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                   <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register
