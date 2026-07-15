import { useState } from "react";

function Header() {

    const [Muggle, setMuggle] = useState("");
    const [error, setError] = useState("");

    let nombre = "";
    if (localStorage.getItem("nombre")) {
        let datos = JSON.parse(localStorage.getItem("nombre"));
        nombre = datos.nombre;
    }

    const guardarPerfil = () => {
        if (Muggle.trim() === "") {
            setError("Por favor, ingresa tu nombre de mago.");
            return;
        }
        let objetoMuggle = {nombre: Muggle};
        localStorage.setItem("nombre", JSON.stringify(objetoMuggle));
        window.location.reload();
    }

    return (  
        <>
            <header>
                <div>
                    <img src="https://www.harrypotter.com/_next/static/images/logo-gold-600-7a7e89b6db1ffeaab025f2091d21b645.png" alt="banner" />
                </div>

            {nombre ? (
                <div>
                    <h1>Bienvenido a Hogwarts, {nombre}!</h1>
                </div>
            ) : (
                <div>
                    <h2>Queremos saber tu nombre:</h2>
                    <p>(¡¿O acaso eres un Muggle!?)</p>
                    <div className="input-group w-50 mx-auto">
                        <input type="text" className="form-control" placeholder="Ingresa tu nombre" onChange={(e) => setMuggle(e.target.value)} />
                        <button className="btn btn-warning" onClick={guardarPerfil}> Alohomora </button>
                    </div>

                    {error && (
                        <div className="alert alert-danger mt-2 w-50 mx-auto" role="alert">
                            {error}
                        </div>
                    )}
                </div>
            )}

            </header>
            
        </>
    );
}
export default Header;