function ItemCard(props) {

    const casa = {
        nombre: props.nombre,
        imagen: props.imagen,
        animal: props.animal,
        info: props.info,
        masinfo: props.masinfo
    };

    return (
        <div className="card">
            <div>
                <img src={props.imagen} alt={props.nombre} />
                <h4>{props.nombre}</h4>
                <p>Animal: {props.animal}</p>
                <p>{props.info}</p>

                <button onClick={() => props.seleccion(casa)}> Más información</button>
            </div>
        </div>
    );
}

export default ItemCard;