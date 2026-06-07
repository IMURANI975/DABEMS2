import axios from "axios"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ()=>{

    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    const [error , setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async(e)=>{
       e.preventDefault();
       try {
        const data = {email , password}
        const res = await axios.post(
  "http://localhost:2000/api/dabems/user/signin",
  data
);

localStorage.setItem("token", res.token);
localStorage.setItem("user", JSON.stringify(res.user));

navigate("/products");
       } catch (error) {
           console.log(error)
           setError(error)
       }
    }

    return(
        <main className="w-full mt-5 flex flex-row justify-center p-3">
           <form onSubmit={handleSubmit} className="p-5 bg-white rounded-sm">
              <h3>Login</h3>
              <div>
                <input
                 type="email"
                 placeholder="email" required
                 className="input"
                 onChange={(e)=>setEmail(e.target.value)}
                 value={email}
                />
              </div>
              <div>
                <input 
                type="password"
                placeholder="password" required
                 className="input"
                   onChange={(e)=>setPassword(e.target.value)}
                 value={password}

                />
              </div>
              <div className="mt-3">
                <button type="submit" className="btn  w-full hover:bg-blue-500 bg-blue-600 p-3">Login</button>
              </div>

              
           </form>
        </main>
    )
}
export default Login