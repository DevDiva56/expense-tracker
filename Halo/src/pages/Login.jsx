import {useState, useContext} from "react"
import API from "../utilities/api"
import { AuthContext } from "../context/AuthContext"

const Login = () =>{

    const [form, setForm] = useState({ email: "", password: "" })
    const [message, setMessage] = useState("")
    const{loginUser} = useContext(AuthContext)

    const handleChange = (e) =>{

        setForm({...form,[e.target.name]: e.target.value}

        )
    }

    const handleSubmit = async (e) =>{

        e.preventDefault()
        try{

            const res  = await API.post ("auth/login", form)
            loginUser(res.data.user, res.data.token)
            setMessage ("Login Successful!")

        }

        catch(error){
            setMessage (err.response?.data?.message || "Error logging in")
        }
    }

    return (
    <div>
      <h2>Login</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );

}

export default login