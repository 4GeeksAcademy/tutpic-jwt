import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export const Home = () => {

	const navigate = useNavigate()

	const logOut = () => {
        localStorage.clear()
		navigate("/")
    }

	useEffect(()=>{
		if(localStorage.getItem("access_token")){
			navigate("/private")
		}
	},[])

	return (
		<div className="d-flex justify-content-center align-items-center m-1 flex-column">
			<h1>Bienvenido!</h1>
			<h3>Por favor, inicie sesión o registrese para continuar:</h3>
			<div className="d-flex flex-column align-items-center p-5">
				{localStorage.getItem("access_token") == null ? 
				<button className="btn btn-primary m-2" onClick={()=>navigate("/login")}>Iniciar sesión</button>:
				<button className="btn btn-danger m-2" onClick={logOut}>Cerrar sesión</button>}
				<button className="btn btn-success m-2" onClick={()=>navigate("/signup")}>Registrarse</button>
			</div>
		</div>
	);
}; 