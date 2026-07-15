function Detalle(props) {
    if (!props.casa) {
        return null;
    }
    
    let tema = "border-1 border-dark";
    if (props.casa.nombre === "Slytherin") {
        tema = "border-1 border-danger";
    } else if (props.casa.nombre === "Hufflepuff") {
        tema = "border-1 border-warning";
    } else if (props.casa.nombre === "Ravenclaw") {
        tema = "border-1 border-primary";
    }

    return (
        <div className="detalle-container">
            <h3 className="detalle-titulo">Más información de la casa {props.casa.nombre}</h3>
            
            <div className={"detalle-imagen-wrapper " + tema}>
                <img className="detalle-imagen" src={props.casa.imagen} alt={props.casa.nombre} />
            </div>
            
            <div className="detalle-texto">
                <p>{props.casa.masinfo.intro}</p>

                <p><strong>{props.casa.masinfo.lista}</strong></p>
                <ul>
                    {props.casa.masinfo.magos.map((mago, index) => (
                        <li key={index}><strong>{mago.nombre}:</strong> {mago.desc}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Detalle;