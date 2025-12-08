import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const Signup = () => {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [username, setUsername] = useState("")

    const submitHandler = (e) => {
        e.preventDefault()
        userCreate()
    }


    const userCreate = async () => {
        if(!(email.length>0 && pass.length>0 && username.length>0)){
            alert("Por favor ingrese todos los datos")
            return
        }
        if(pass.length<8){
            alert("Por favor ingrese una contraseña de al menos 8 caracteres")
            return
        }
        try {
            let payload = {
                password:pass,
                username:username,
                email:email
            }
            let response = await fetch("https://improved-palm-tree-jjw47r9w65rg3pqwg-3001.app.github.dev/api/signup",{
                headers:{
                    "Content-Type":"application/json"
                },
                method:"POST",
                body:JSON.stringify(payload)
            })
            if(!response.ok){
                throw new Error(response.json().msg)
            }
            let data = await response.json()

            alert("Usuario creado con éxito")
            console.log(data)
            localStorage.clear()
            navigate("/login")
            return



        } catch (error) {
            console.error(error)
        }
    }


    return (
        <div className="d-flex justify-content-center m-1">
            <form onSubmit={submitHandler} className="bg-light p-1">
                <div className="d-flex flex-column align-items-start">
                    <label htmlFor="emailInput">Email</label>
                    <input id="emailInput" type="email" onChange={(e) => setEmail(e.target.value)} />
                </div>				
                <div className="d-flex flex-column align-items-start">
                    <label htmlFor="userInput">Username</label>
                    <input type="text" id="userInput" onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="d-flex flex-column align-items-start">
                    <label htmlFor="passInput">Password</label>
                    <input type="password" id="passInput" onChange={(e) => setPass(e.target.value)} />
                </div>
                <button type="submit" className="btn btn-primary m-2">Crear Usuario</button>
            </form>
        </div>
    );
}; 

export default Signup