
/* ==================================
   VISOR DE FOTOGRAFÍAS
================================== */

const visor = document.getElementById("visor");

if (visor) {

    const imagenAmpliada = document.getElementById("imagenAmpliada");
    const fraseAmpliada = document.getElementById("fraseAmpliada");
    const contadorFotos = document.getElementById("contadorFotos");

    const cerrarVisor = document.getElementById("cerrarVisor");
    const botonAnterior = document.getElementById("anterior");
    const botonSiguiente = document.getElementById("siguiente");

    const fotografias = document.querySelectorAll(".galeria .foto");

    let fotoActual = 0;

    function abrirFoto(indice) {

        fotoActual = indice;

        const tarjeta = fotografias[fotoActual];
        const imagen = tarjeta.querySelector("img");
        const frase = tarjeta.querySelector("figcaption");

        imagenAmpliada.src = imagen.src;
        imagenAmpliada.alt = imagen.alt;

        fraseAmpliada.textContent = frase.textContent;

        contadorFotos.textContent =
            (fotoActual + 1) + " / " + fotografias.length;

        visor.classList.add("activo");
    }

    fotografias.forEach((tarjeta, indice) => {

        tarjeta.addEventListener("click", () => {
            abrirFoto(indice);
        });

    });

    function cerrarVentana() {
        visor.classList.remove("activo");
    }

    cerrarVisor.addEventListener("click", cerrarVentana);

    botonAnterior.addEventListener("click", () => {

        fotoActual--;

        if (fotoActual < 0) {
            fotoActual = fotografias.length - 1;
        }

        abrirFoto(fotoActual);

    });

    botonSiguiente.addEventListener("click", () => {

        fotoActual++;

        if (fotoActual >= fotografias.length) {
            fotoActual = 0;
        }

        abrirFoto(fotoActual);

    });

    visor.addEventListener("click", (e) => {

        if (e.target === visor) {
            cerrarVentana();
        }

    });

    document.addEventListener("keydown", (e) => {

        if (!visor.classList.contains("activo")) return;

        if (e.key === "Escape") cerrarVentana();
        if (e.key === "ArrowRight") botonSiguiente.click();
        if (e.key === "ArrowLeft") botonAnterior.click();

    });

}


/* ==================================
   APERTURA DE LA CARTA
================================== */

const escenaCarta = document.getElementById("escenaCarta");
const abrirCarta = document.getElementById("abrirCarta");

if (escenaCarta && abrirCarta) {

    const textoCarta = document.getElementById("textoCarta");

    const mensaje = `Holi amigui, ha pasado mucho tiempo desde que nos conocimos no? Osea parece como si fuera ayer cuando estabamos en pandemia, jugando sonic TD TwT nuestro viciooooo vuela alto F, pero a lo q iba sisi. Me refiero q ya vamos 5 años de amistad o incluso 6 si contamos todo el 2020 pq no m acuerdo q mes nos habremos conocido JAJA, paso muchooooo, aver que cosas recuerdo. Cuando soliamos jugar td hasta las 4 am, hermoso uwu alli con la banda, vuela alto la banda JAJA- todo porque eh- ya tu sabe soi muy uwu, NOOO bueno amén xd. Hasta recuerdo cuando aveces tu y fausto se peleaban creo de la nada no recuerdo pq o por mi o pq wbiaban, creo q ati t daba cosa pero nimodos, o cuando m enoje contigo por tus hacks grrr esq amigui yo tmb era competitiva en TD no era por odio KJSKJS yo te kiero musho lo sabes. Pero con Td  me ponia asi como tu con OM ahora XD re vicio y full querer ganar uwu, pensar q yo empece a jugar por ti y me gusto al final yey volviendo a ser el main silver que solia ser <3 olvidemos q mi ex participo en casi toda nuestra vida ok, bueno hasta siguen siendo amigos pero shhh normal.

Ay mi memoria, volvamos al pasado sisi quien diria q al final tu serias mi mejor amigo, te juro que en su momento no pensaba que de todo el grupo solo me quedaria contigo JAJA osea eramos muchos en la Banda: Tu, fausto, ma, fab, maro, jai y angel(aunq no lo recuerdas tu a el xd) pero waus lindo grupo amen por ellos y sus caminos (excepto ma a el q si lo pisen dig- si) uwu, al principio pasaban los dias y solo jugabamos algunas veces, nos matabamos de la risa, al inicio pense que tu solo serias un amigo que le gustaba reir pero que no se preocuparía de verdad por mi. Al primero que considere mj amigo fue a fausto solo pq m gustaba y estabamos siempre juntos, la verdad no recuerdo cuando fue que nos empezamos a acercar tanto, pero se que fue cuando funde la banda, hablabamos y llamaditas uwu.

Luego recuerdo que nos empezamos a contar nuestras cosas, el como nos sentiamos mal, lo que sufriamos cada uno vos con tus apas, tus gustos, orientacion, yo creo q con lo de mis problemas amorosos y ma JAJA- pero ahi empezamos. No recuerdo todo con claridad pq sabes q yo tengo pesima memoria, pero cuando me apoyaste en lo de fausto, un dia que me tuve q despedir de el por bueno mis sentimientos ya q andaria con ma y me dolio feo, tu al toque m mandaste audio y hablaste tranquilo, me hizo sentir muy bonito pq no estaba sola sino acompañada de alguien q si se preocupaba por mi♥.

Tambien cuando me agradeciste por ser tu amiga la verdad eso me sorprendio a mi cuando m dijiste q se te dificultaba hacer amiguis y q te sentias feliz de q lo fuera :3, entre amiguis nos ayudamos yey, asi siguio pasando el tiempo, crecimos, pasamos malos ratos, 2024 jamas existio (JAJA) y muchas cosas, luego cuando me volviste a ayudar por lo de ma q m dejo en un estado fatal, y decidiste llamarme durante plena clase como m contaste, lo cuál no mentire me hizo sentir muy pero MUY BONITO osea me hiciste sentir QUE NO ESTABA SOLA, pq ni me hubiera imaginado que harias eso solo para q m calmara te jurooo hasta ahora lo recuerdo eso pq me resulto muy bueno y lindo de tu parte :3 y ahi dije, si, el ES mi MEJOR AMIGO, jsjs pq ya confirmadisimo q m querias, asi como yo te quiero a ti, aunque se que ahora, tenes mas amiguis y m alegro mucho por ti, ya q antes no tenias muchos pipi, pero ahi lograste formar tu grupo y m siento muy feliz por ti, q te rias y diviertas con mas personas.

Probablemente tmb te ayuden ahora y no solo yo, como fab o ns pero ahi te apoyan, de todos modos, quisiera que igualmente me tuvieras siempre la confianza para contarme si vuelves a sentirte mal o necesitas ayuda en algo, ahi wo a estar para ti uwu, asi como tu con mis pendejadas q m tienes q tener paciencia JAJA, asi como quizas tengamos nuestras peleas o discusiones randoms pa luego reconciliarnos y hablarnos como si no hubieramos hablado en dias jiji, que sepas q sos un buen amigui y la mejor compañia q puedo tener m preocupo mucho por ti aunq no lo diga siempre o pregunte, asi como cuando nos dicutimos estaba con miedo de q estuvieras molesto y t alejes(re traumada con ma JAJA) y pos ahi t hable y felices yey pa q veas por ti migajeo(cuando m mandabas sticker al tik) JAJA peo uwu, contigo si puedo aplicar una musica q dice algo como "yo podria tratarte mejor que el" te juro nadie ningun chico o pareja te va a ganar en eso KJSKJS tu me tratas re lindo y eres bueno conmigo, en otra vida fuiste mi pareja OKNO pero osea wiii tu eres lo mejor uwu, es por eso q t tengo mas prioridad sinceramente q mis parejas y asi xD.

Algun dia cuando seamos mayores tu vienes aqui o yo alla quien sabe a quien el va mejor en la vida (ati) y podamos viajar pa vernos siii y ahi te rompo la pierna okno te abrazo uwu y ahi hacemos todo lo q no podemos en chat como dijimos yey :D. Enfin amigui espero sigamos viviendo mas aventuras, risas, juegos, gameplays y bromitas entre nosotros, hasta q seamos mayores y chambiemos pa luego decirles a nuestros conocidos: ES MI AMIGUI VIRTUAL LA CONOZCO DESDE 2020 KJSKSJ, y pos asi amigui te quiero mucho, t amo, t adoro y t aprecio, con cariño Ali :b`;

    let indiceTexto = 0;

    function escribirMensaje() {

        if (indiceTexto < mensaje.length) {

            textoCarta.textContent += mensaje.charAt(indiceTexto);

            indiceTexto++;

            setTimeout(escribirMensaje, 45);

        }

    }

    abrirCarta.addEventListener("click", () => {

        escenaCarta.classList.add("abierta");

        abrirCarta.disabled = true;

        textoCarta.textContent = "";

        setTimeout(() => {
            escribirMensaje();
        }, 900);

    });

}

/* ==================================
   MENSAJE FINAL NAVIDEÑO
================================== */

const textoFinal = document.getElementById("textoFinal");

if (textoFinal) {
    const mensajeFinal = `Yey llegaste al final del juego ima q pro JAJA ese mi main amy y tripwire devorando, y siii seguro diras pq mucho texto en la carta okno (ojala) esq t quise mostrar mi cariño chi, o q fue como hizo esto(es una pagina web asi simplesita), digamos q justo este año tuve un curso de codigo con un programa, no te conte creo o si no recuerdo, y pues me parecio curioso el como podiamos hacer paginas sencillas con algunos codigos, obvio que recibi ayuda de chat gpt pa hacerlo pero yo sabia lo q el profe m enseño y tenia q modificar algunas cosas pa q saliera como queria, posiciones imagenes y uff tratando de encontrar errores con el chat pq aveces no funcionaba bien. Ni hablar tambien para subirlo a un servidor otra tarea q tuve q ver y subir pa q puedas verlo pq sino, no te dejaba xD todo un rollo, pero logre hacerlo rapido, te quise hacer este regalito pq m gusto lo del codigo y m gusto como quedo uwu, espero q a ti tmb t haya gustado todo esto, tanto como ami al hacerla para ti, pero waus, FELIZ NAVIDAAAA AMIGUIII TQMMM ♥`;
    let indiceFinal = 0;

    function escribirMensajeFinal() {
        if (indiceFinal < mensajeFinal.length) {
            textoFinal.textContent += mensajeFinal.charAt(indiceFinal);
            indiceFinal++;

            setTimeout(escribirMensajeFinal, 45);
        }
    }

    setTimeout(escribirMensajeFinal, 700);
}

/* ==================================
   NIEVE NAVIDEÑA
================================== */

const nieve = document.getElementById("nieve");

if (nieve) {

    function crearCopo() {
        const copo = document.createElement("span");

        copo.classList.add("copo");
        copo.textContent = "❄";

        copo.style.left = Math.random() * 100 + "%";
        copo.style.fontSize = (Math.random() * 10 + 8) + "px";
        copo.style.animationDuration = (Math.random() * 5 + 5) + "s";
        copo.style.setProperty("--recorrido", nieve.offsetHeight + "px");

        nieve.appendChild(copo);

        setTimeout(() => {
            copo.remove();
        }, 10000);
    }

    setInterval(crearCopo, 300);
}

