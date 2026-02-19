//READ ME COMENTARIOS

//para empezar he instalado vite y react mediante un npm
//npm create vite@latest WebPr1
//añadiendo su version con typescript para poder trabajar eneste lenguaje

//mediante este comando: npm install axios
//descargaremos axios y sus librearias para poder usar el api dada

//he decidido reutilizar codigo de mi web que accede a la api de rick y morty (adjunto repo): https://github.com/AlbertoPrietoMartin/AxiosReact-y-useEffect

//debido a que la practica era similar pero teniendo en cuenta los posibles errores y la paginacion (quitando la barra de busqueda de RyM)

//en la carpeta types he metido los objetos que seran los personajes, con su respectivo index.ts para exportarlo y usarlo en otra parte del codigo

//en el main.tsx esta todo lo del acceso a la api de manera simple, no habia mucho mas que añadir del programa de RyM mas que cambiar la URL

//en mi index.css he reutilizado css de el repo anteriormente nombrado (justo lo hice en la mañana y queria reutilizar parte de ello), pero añadiendo mas padding y esquematizacion. Aqui he tenido problemas dado que aun no controlo del todo el css y he tenido que pedirte ayuda dado que he tenido problemas en los tsx al llamar a las "clases" del css. y con algunos ajustes de porcentajes a la hora de separar las cards de los bordes

//En el app.tsx use useState para guardar los personajes, el estado de carga, los posibles errores y la URL de la siguiente página, y usa useEffect para hacer la primera petición cuando el componente se monta. Tuve algunos errores con los nombres y para importar codigos de otros lados pero pude solucionarlos mirando los nombres MUY LENTAMENTE y fijandome en que mis errores estaban al acceder a esos codigos en los " ".

//La función fetchCharacters hace la solicitud a la API, activa el estado de “cargando”, limpia errores previos, obtiene los datos y agrega los nuevos personajes a la lista existente permitiendo la paginacion que se pide gracias al boton de "siguiente página", 

//si algo falla, muestra un mensaje de error, y al final siempre desactiva el estado de carga. En la parte visual, muestra un título, un mensaje de “Cargando…” mientras trae datos, un mensaje de error si es que ocurriese alguno...

//en el Loader y ErrorMessage tenemos todo lo necesario para que al llamar a dichas funciones salga la informacion de cuando carga o hay un error por pantalla

//el characterList recibe una lista de personajes y los muestra en una cuadrícula. Usa map para recorrer cada personaje y renderizar un CharacterCard para cada uno, pasando los datos individuales del personaje al componente y usando el índice como key para identificar cada tarjeta en React. 

//y en el characterCard basicamente se muestra toda la info que le han pasado a las cartas. siendo esta: nombre, genero y año de nacimiento

//para ejecutar el proyecto tendremos que hacer un npm run dev metidos en la carpte WebPr1
//tras esto se ejecutara el menu de react y al darle a la h te saldran las opciones en la consola

//si le das a la "o" se lanzara la web en tu servidor local en una pagina de tu navegador
//si tienes algun problema rinicialo dandole a la "r" desde su mismo menu (a veces pasa)

//dentro veras el css tan chulo que he hecho :> y que me ha costado tanto a base de mirarme comandos y preguntar

//el titulo, y las cards de cada personaje en columnas de tres. al llegar abajo estara el boton para añadir los siguientes personajes y asi puedes darle hasta que se acaben los pj

//uno de mis mayores problemas ha sido la implementacion del interface Prop en el programa dado que necesitaba una manera de acceder a la info de los pjs. Pero tras entender que es como una especie de "Struct" de c++ y ver algunos ejemplos he podido implementarlo sin problemas

//la paginacion tambien ha sido un tema (dado que aun no la manejo por completo y no lo veo claro a nivel visual) pero igual, al ver algunos ejemplos de como se usa y su estructura he podido con ellos de buena manera

//hasta aqui mi readme inicial, no se si es suficiente. es posible que lo actualice si veo que me he dejado algo :>