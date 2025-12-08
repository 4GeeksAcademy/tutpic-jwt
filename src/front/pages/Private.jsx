import { useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

const Private = () => {

    const navigate = useNavigate()
    const {dispatch,store} = useGlobalReducer()

    const logOut = () => {
        localStorage.clear()
        navigate("/")
    }
    

    return (
        <div className="d-flex justify-content-center align-items-center m-1 flex-column"> 
            <h1>¡Hola,{localStorage.getItem("username").slice(1,-1)}!</h1>
            <h4>Sus datos:</h4>
            <ul className="d-flex justify-content-center text-center" style={{listStyleType:"none"}}>
                <li className="border border-secondary m-3 p-1 bg-light">
                    <h5>Nombre de usuario:</h5>
                    <h5>{localStorage.getItem("username").slice(1,-1)}</h5>
                </li>
                <li className="border border-secondary m-3 p-1 bg-light">
                    <h5>Email:</h5>
                    <h5>{localStorage.getItem("email").slice(1,-1)}</h5>
                </li>
                <li className="border border-secondary m-3 p-1 bg-light">
                    <h5>Numero de id:</h5>
                    <h5>{localStorage.getItem("id")}</h5>
                </li>
            </ul>
            <button className="btn btn-danger" onClick={logOut}>Cerrar sesión</button>
        </div>
    )
}

export default Private
