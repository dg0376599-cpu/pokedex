
let offset = 0;       
const limit = 30;
const limite= 1350;
let cargando = false;
let filtrando = true;

let listaMaestraPokemon = [];

// 2. Función para cargar todos los nombres una sola vez al abrir la página
async function cargarDiccionario() {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1350");
    const data = await res.json();
    listaMaestraPokemon = data.results; // Guarda {name: "bulbasaur", url: "..."} asi para irlos usando cuando los escriba
}

async function buscarHabilidadEnAPI(habilidad) {
    try {
        // La API requiere que las habilidades tengan guiones en lugar de espacios
        const query = habilidad.replace(/\s+/g, '-'); 
        const res = await fetch(`https://pokeapi.co/api/v2/ability/${query}`);
        if (!res.ok) return null;
        const data = await res.json();
        return data.pokemon; // Devuelve la lista de pokémon con esa habilidad
    } catch (e) {
        return null;
    }
}

cargarDiccionario(); // en este espacio cree como una caja que guarda los nombres apenas cargue
function miscartas(results) {
const tipos = results.types.map(t => t.type.name);
const habilidadesTexto = results.abilities.map(a => a.ability.name).join(" ");
    const div = document.createElement('div');
    
    // aquí está el truco: .join(' ') es para que pegue las dos cosas y no las separe, mas facil de leer y buscar ejplo"fire flying"
    // ahora el div que cree aca se le va  asignar esos dos tipos que busque y modifique a mi gusto
    div.className = `card ${tipos.join(' ')}`;
    div.setAttribute('data-habilidades', habilidadesTexto);
if (tipos.length > 1) {
        div.classList.add('doble-tipo');// Le decimos al CSS: "usa el color de la clase del tipo 1 y del tipo 2"
        
        div.style.setProperty('--color1', `var(--${tipos[0]})`); // para esto definis mis variables locales, lo que hice fue ingresar en cada tipo y asignarle lo que esta en mi csss
        
        
        div.style.setProperty('--color2', getComputedStyle(document.documentElement).getPropertyValue(`--${tipos[1]}`) || '#ccc');
    }
    

    
    const tiposHTML = tipos.map(tipo => `<span class="tag-tipo ${tipo}">${tipo}</span>`).join("");

    div.innerHTML = `
        <img class="mon" src="${results.sprites.front_default}" alt="Imagen del pokemon">
        <h3 class= "nombreh3">Nombre: ${results.name}</h3>
        <p class="iid"># ${results.id} </p>
        <p class="tipos">${tiposHTML}</p>
    `;
    div.addEventListener("click", ()=> {
        document.getElementById("estadisticass").classList.remove("ocultar");
        document.getElementById("Nombre-stats").textContent = results.name;
        document.getElementById("stats").innerHTML =
        `
            <p>Vida: ${results.stats[0].base_stat}</p>
            <p>Ataque: ${results.stats[1].base_stat}</p>
            <p>Defensa: ${results.stats[2].base_stat}</p>
            <img src="${results.sprites.front_shiny}" alt="Imagen de espalda" style="width: 100px;">
            <p>Altura:${results.height / 10} m </p>
            <p>${results.weight / 10} kg </p>
            <p>Habilidades:${results.abilities.map(a => a.ability.name).join(", ")}</p>
        `;
    });
    return div;
}
async function inicio (){

 if (cargando || offset >= limite) return;
 cargando = true
 
const url= `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const response = await fetch(url);
 const datos = await response.json();
 console.log (datos.results);
const fragmento = document.createDocumentFragment();
for (const pokemon  of datos.results){

 const resultado = await fetch(pokemon.url);
 const results = await resultado.json()
 
  const tiposp = miscartas(results);
  fragmento.appendChild(tiposp);
}
contenedor.appendChild(fragmento);
offset += limit;
cargando = false;
}





async function filtrodepokemones(tipoo) {
    buscador.value = "";
    filtrando = false
    contenedor.innerHTML ="";

  try {
        const response = await fetch(`https://pokeapi.co/api/v2/type/${tipoo}`);
        const data = await response.json();
        
        // la api me dio una lista de pokemones
       // y yo los ingreso
        const listaPokemones = data.pokemon;

      const listaPokemon = listaPokemones.filter(p => {
            const urlParts = p.pokemon.url.split('/');
            const id = parseInt(urlParts[urlParts.length - 2]);
            return id <= 1350;
        });
        for (const p of listaPokemon) {
            const res = await fetch(p.pokemon.url);
            const infoPokemon = await res.json();
             const card = miscartas(infoPokemon);
            contenedor.appendChild(card);
            
            // aqui agarre la funcion que esta por debajo que es como mi molde para meter ahi mis nuevos pokemones
           
        }
    } catch (e) {
        console.error("Error filtrando por tipo:", e);// el catch e sirve para atrapar los errores que me pueden llegar a pasar por usar el try 
    }
}

const botonfuegos = document.getElementById("fire")
botonfuegos.addEventListener("click", () => {
    const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    // 2. ACTIVAR: Agrégala solo al botón que tocaste
    botonfuegos.classList.add("boton-activo");

    // 3. ACCIÓN: Ejecuta tu filtro
    filtrodepokemones("fire");
});




const botonacero = document.getElementById("acero");
botonacero.addEventListener("click", () => {
    const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonacero.classList.add("boton-activo");
filtrodepokemones("steel") 
});


const botonWater = document.getElementById("Water");

botonWater.addEventListener("click", async () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonWater.classList.add("boton-activo");

filtrodepokemones("water")
});


const botonBug = document.getElementById("Bug");
botonBug.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonBug.classList.add("boton-activo");

filtrodepokemones("bug")

});

const botonDragon = document.getElementById("Dragon");
botonDragon.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonDragon.classList.add("boton-activo");
filtrodepokemones("dragon")

});

const botonelectric = document.getElementById("electric");
botonelectric.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonelectric.classList.add("boton-activo");
filtrodepokemones("electric")

});


const botonghost = document.getElementById("ghost");
botonghost.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonghost.classList.add("boton-activo");
filtrodepokemones("ghost");

});


const botonfairy = document.getElementById("fairy");
botonfairy.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonfairy.classList.add("boton-activo");
filtrodepokemones("fairy");

});



const botonice = document.getElementById("ice");
botonice.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonice.classList.add("boton-activo");
filtrodepokemones("ice");

});


const botonfighting = document.getElementById("fighting");
botonfighting.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonfighting.classList.add("boton-activo");
filtrodepokemones("fighting")

});

const botonnormal = document.getElementById("normal");
botonnormal.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonnormal.classList.add("boton-activo");
filtrodepokemones("normal")

});

const botongrass = document.getElementById("grass");
botongrass.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botongrass.classList.add("boton-activo");
filtrodepokemones("grass")

});

const botonpsychic = document.getElementById("psychic");
botonpsychic.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonpsychic.classList.add("boton-activo");;
filtrodepokemones("psychic")

});

const botonrock = document.getElementById("rock");
botonrock.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonrock.classList.add("boton-activo");
filtrodepokemones("rock")

});

const botondark = document.getElementById("dark");
botondark.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botondark.classList.add("boton-activo");
filtrodepokemones("dark")
});

const botonground = document.getElementById("ground");
botonground.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonground.classList.add("boton-activo");
filtrodepokemones("ground")

});

const botonpoison = document.getElementById("poison");
botonpoison.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonpoison.classList.add("boton-activo");
filtrodepokemones("poison")
});

const botonflying = document.getElementById("flying");
botonflying.addEventListener("click", () => {const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonflying.classList.add("boton-activo");
filtrodepokemones("flying")

});

const botonall = document.getElementById("all");
botonall.addEventListener("click", () => {
    const activoAnterior = document.querySelector(".boton-activo");
   if (activoAnterior) {
        activoAnterior.classList.remove("boton-activo");
    }

    
    botonall.classList.add("boton-activo");
contenedor.innerHTML = "";
    offset = 0;
    filtrando = true;
    cargando = false

    inicio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


const buscador = document.getElementById("buscar")
const contenedor = document.getElementById("listas")

async function buscamipokemon(query) {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        return null;
    }
}



buscador.addEventListener("change", async () =>{
   const textopoke = buscador.value.toLowerCase().trim();
    const filtroActivo = document.querySelector(".boton-activo");
    const esModoTipo = filtroActivo && filtroActivo.id !== "all";

    if (!textopoke) {
        document.querySelectorAll(".card").forEach(t => t.classList.remove("hidden"));
        return;
    }

   if (!esModoTipo) {
    contenedor.innerHTML = ""; // esto es para que quite todos los pokemones y con nustra busqueda coloque lo que buscamos
    
    // aqui primero intentamos buscar por nuestro nombre gracias a la variable que creamos
    const coincidenciasNombre = listaMaestraPokemon.filter(p => p.name.includes(textopoke));

    if (coincidenciasNombre.length > 0) {
        for (let pokemon of coincidenciasNombre) {
            const data = await buscamipokemon(pokemon.name);
            if (data) contenedor.appendChild(miscartas(data));
        }
    } else {
        //ahora aca en esta parte si no hubo ningun nombre tiene que haber una habilidad
        const pokemonConHabilidad = await buscarHabilidadEnAPI(textopoke);
        
        if (pokemonConHabilidad) {
            for (let p of pokemonConHabilidad) {
                const data = await buscamipokemon(p.pokemon.name);
                if (data) contenedor.appendChild(miscartas(data));
            }
        } else {
            alert("No se encontró ni Pokémon ni habilidad con ese nombre.");
        }
    }
    filtrando = false;

    } else {
        let encontrado = false;

        // aqui vamos a ver todas las cartas que tenemos en la pantalla
        const cardsEnPantalla = contenedor.querySelectorAll(".card");

        // aqui le aplicamos el buscador a cada 1 para que busque esto
        cardsEnPantalla.forEach(card => {
            const nombre = card.querySelector("h3").textContent.toLowerCase();
            const id = card.querySelector(".iid").textContent.replace("#", "").trim();
            
            // aqui en cada una le agregamos una manera de llamarlos a cada uno como el nombre la id y la habilidad ahora
            const habilidades = (card.getAttribute('data-habilidades') || "").toLowerCase();

            // aqui ya añadimos esas propiedades si tiene el nombre el nuemro de id o el numbre de las habilidades las buscamos y las traemos
            if (nombre.includes(textopoke) || id === textopoke || habilidades.includes(textopoke)) {
                card.classList.remove("hidden");
                encontrado = true;
            } else {
                card.classList.add("hidden");
            }
        });

        if (!encontrado) {
            console.log("No hay coincidencias en este tipo.");
        }
        filtrando = false;
    }
})

function cerrar() {
    document.getElementById("estadisticass").classList.add("ocultar");
}


window.addEventListener('scroll', () => {
    
    
    const posicionActual = window.scrollY + window.innerHeight;
    const alturaTotalPagina = document.documentElement.scrollHeight;
    
    if (posicionActual >= alturaTotalPagina - 300 && ! cargando && filtrando) {

        inicio(); 
    }
});
inicio()