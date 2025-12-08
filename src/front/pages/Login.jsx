import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

const Login = () => {

    const navigate = useNavigate()
    const {store,dispatch} = useGlobalReducer()

    const [user, setUser] = useState("")
    const [pass, setPass] = useState("")

    const submitHandler = (e) => {
        e.preventDefault()
        getToken()
    }

    const getToken = async () => {
        if (!(user && pass)) {
            alert("Inserte nombre de usuario y contraseña")
        }
        let payload = { password: pass }
        user.includes("@") ? payload["email"] = user : payload["username"] = user;
        try {
            let response = await fetch("https://improved-palm-tree-jjw47r9w65rg3pqwg-3001.app.github.dev/api/login", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(payload)
            })
            if (!response.ok) {
                throw new Error(response.msg)
            }
            let data = await response.json()
            localStorage.setItem("access_token", JSON.stringify(data.access_token))
            localStorage.setItem("username", JSON.stringify(data.user.username))
            localStorage.setItem("id", JSON.stringify(data.user.id))
            localStorage.setItem("email", JSON.stringify(data.user.email))
            navigate("/private")

        } catch (error) {
            console.error(error)
        }
    }


    return (
        <div className="d-flex justify-content-center m-1">
            <form onSubmit={submitHandler} className="bg-light p-1">
                <div className="d-flex flex-column align-items-start">
                    <label htmlFor="userInput">Inserte email o nombre de usuario</label>
                    <input type="text" id="userInput" onChange={(e) => setUser(e.target.value)} />
                </div>
                <div className="d-flex flex-column align-items-start">
                    <label htmlFor="passInput">Password</label>
                    <input type="password" id="passInput" onChange={(e) => setPass(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary m-2">Iniciar sesión</button>
            </form>
        </div>
    )
}

export default Login