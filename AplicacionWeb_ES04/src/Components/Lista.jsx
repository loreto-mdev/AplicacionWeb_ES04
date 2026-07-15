import ItemCard from './ItemCard';

function Lista(props) {
    return (
        <div className="container-app">
            <h3>Las Casas de Hogwarts</h3>

            <div className='row'>
                <ItemCard 
                    nombre="Gryffindor" 
                    imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1SIYqKTD-JA5NFX5s-BLAQO26BUonqLLgNetzsB77VQ&s=10"
                    animal="León" 
                    info="Valiente y audaz"
                    masinfo={{
                        intro: "Griffindor alberga a los estudiantes valientes y audaces, que se destacan por su coraje y determinación. Los miembros de esta casa son conocidos por su espíritu aventurero y su disposición a enfrentar desafíos con valentía.",
                        lista: "Magos reconocidos de Gryffindor:",
                        magos: [
                            { nombre: "Albus Dumbledore", desc: "Considerado el mago más poderoso de su época, director de Hogwarts y fundador de la Orden del Fénix." },
                            { nombre: "Godric Gryffindor", desc: "Uno de los cuatro legendarios fundadores del Colegio Hogwarts de Magia y Hechicería." },
                            { nombre: "Harry Potter", desc: "El protagonista de la saga, famoso por sobrevivir a la maldición asesina y derrotar a Lord Voldemort." },
                            { nombre: "Hermione Granger", desc: "La bruja más brillante de su generación, pieza clave en la caída de las fuerzas oscuras." },
                            { nombre: "Ron Weasley", desc: "El mejor amigo de Harry, estratega del ajedrez mágico y miembro leal del Ejército de Dumbledore." }
                        ]
                    }}
                    seleccion={props.seleccion}
                />

                <ItemCard 
                    nombre="Slytherin" 
                    imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQvrsgM3H26gVKDzmTSC8e-LRnPBNMJnsGfEegIN0ZQA&s=10" 
                    animal="Serpiente" 
                    info="Astuto y ambicioso"
                    masinfo={{
                        intro: "Slytherin es la casa de los estudiantes astutos y ambiciosos, que buscan el éxito y la influencia. Los miembros de esta casa son conocidos por su ingenio, su capacidad para planificar y su deseo de alcanzar sus metas a toda costa.",
                        lista: "Magos reconocidos de Slytherin:",
                        magos: [
                            { nombre: "Severus Snape", desc: "Maestro de Pociones y director de Hogwarts, un espía clave con una lealtad profunda." },
                            { nombre: "Salazar Slytherin", desc: "Fundador de la casa, conocido por su habilidad para hablar pársel y su gran ambición." },
                            { nombre: "Tom Riddle (Voldemort)", desc: "El mago oscuro más temido de todos los tiempos." },
                            { nombre: "Draco Malfoy", desc: "Rival escolar de Harry Potter, proveniente de una antigua familia de sangre pura." },
                            { nombre: "Bellatrix Lestrange", desc: "Una de las mortífagas más leales, fanáticas y peligrosas." }
                        ]
                    }}
                    seleccion={props.seleccion}
                />

                <ItemCard 
                    nombre="Hufflepuff" 
                    imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3XGxLGxArmjIzkOs4hfkNETCqH0cnr9h_5YEZ8kFz8btX9r9-LoUI04Es&s=10"
                    animal="Tejón" 
                    info="Leal y trabajador"
                    masinfo={{
                        intro: "Hufflepuff es la casa de los estudiantes leales y trabajadores, que valoran la honestidad y el esfuerzo. Los miembros de esta casa son conocidos por su amabilidad, su dedicación y su capacidad para trabajar en equipo.",
                        lista: "Magos reconocidos de Hufflepuff:",
                        magos: [
                            { nombre: "Pomona Sprout", desc: "Jefa de la casa y experta profesora de Herbología." },
                            { nombre: "Helga Hufflepuff", desc: "Fundadora de la casa, destacada por acoger a todos los estudiantes sin importar su origen." },
                            { nombre: "Cedric Diggory", desc: "Campeón del Torneo de los Tres Magos, recordado por su nobleza y juego limpio." },
                            { nombre: "Newt Scamander", desc: "Famoso magizoólogo y autor de Animales Fantásticos y Dónde Encontrarlos." },
                            { nombre: "Nymphadora Tonks", desc: "Auror excepcional y miembro de la Orden del Fénix." }
                        ]
                    }}
                    seleccion={props.seleccion}
                />

                <ItemCard 
                    nombre="Ravenclaw" 
                    imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6WiUs5qbAiO_o5Kku27cntPBNHqyVbmwzzFm_IlGOtw&s=10"
                    animal="Águila" 
                    info="Inteligente y sabia"
                    masinfo={{
                        intro: "Ravenclaw es la casa de los estudiantes inteligentes y sabios, que buscan el conocimiento y la sabiduría. Los miembros de esta casa son conocidos por su creatividad, su amor por el aprendizaje y su capacidad para resolver problemas complejos.",
                        lista: "Magos reconocidos de Ravenclaw:",
                        magos: [
                            { nombre: "Filius Flitwick", desc: "Maestro de Encantamientos, campeón de duelos y jefe de la casa Ravenclaw." },
                            { nombre: "Rowena Ravenclaw", desc: "Fundadora de la casa, valoraba el aprendizaje y creadora de la famosa diadema." },
                            { nombre: "Luna Lovegood", desc: "Una bruja excéntrica y valiente, miembro clave del Ejército de Dumbledore." },
                            { nombre: "Cho Chang", desc: "Buscadora del equipo de Quidditch de Ravenclaw." },
                            { nombre: "Garrick Ollivander", desc: "El fabricante de varitas más famoso y respetado de Gran Bretaña." }
                        ]
                    }}
                    seleccion={props.seleccion}
                />
            </div>
        </div>
    );
}

export default Lista;