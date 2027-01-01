// Frases de las tarjetas de los monstruos de la Torre (una lista por monstruo, en el orden de la hoja de monstruos).
// Para añadir o cambiar frases basta con editar este archivo; cada tarjeta muestra una al azar.
const FRASES_MONSTRUOS = [
  { n: "Dragoncito naranja", f: [
    "Me han dicho que aquí se paga por sudar. Pues yo solo tengo calor.",
    "No muerdo. Bueno, a veces. Bueno, casi siempre.",
    "Mi dentista dice que tengo unos colmillos estupendos y que deje de usarlos con los aventureros.",
    "Hoy no echo fuego: se me ha acabado el gas.",
    "Soy un dragón de interior. Prefiero la siesta a la gloria.",
    "¿Otra vez vosotros? Si esto es un trabajo, quiero vacaciones.",
    "Se me ha ablandado el corazón... y el hígado, por tanto desayunar aventureros.",
    "Esas púas son de fábrica. Ni se te ocurra decir que es peinado."
  ] },
  { n: "Barril con brote", f: [
    "Si me riegas, crezco. Si me pegas, también, pero de mal humor.",
    "No soy un barril cualquiera: soy un barril con proyecto de bosque.",
    "Estoy lleno de cosas. No pienso decir de qué.",
    "Mi planta favorita soy yo mismo.",
    "Dentro hay oscuridad, serrín y un calcetín que se perdió en 1994.",
    "Rodar, rodar, rodar... y nadie me aplaude.",
    "Me tomaron por ron y me dejaron aquí olvidado.",
    "Si me abres, te advierto de que llevo semanas esperando visita."
  ] },
  { n: "Fantasma", f: [
    "Buuuu. Perdona, es que me han dicho que tengo que decirlo.",
    "Atravieso paredes, pero las escaleras me dan una pereza...",
    "Llevo siglos en esta torre y todavía no he encontrado el ascensor.",
    "No me asustan los aventureros. Me asusta la factura de la luz.",
    "Estar muerto es un rollo: no puedo ni probar el chocolate.",
    "Hoy se me ha olvidado cómo asustar. Voy a ensayar delante del espejo... ay, no me veo.",
    "Si ves una sábana tendida, no es mía. O sí. Depende de cuándo la tendieron.",
    "Me aburro tanto que ya me sé de memoria las grietas del techo."
  ] },
  { n: "Alienígena verde", f: [
    "Vengo en son de paz. Y con hambre.",
    "Mis antenas captan señales de otro planeta, pero aquí solo pillo la radio del conserje.",
    "Me he perdido buscando la Tierra. Esto parece una torre. Mala dirección.",
    "Llévame ante vuestro líder. Y que traiga bocadillo.",
    "En mi planeta, 2 + 2 son 5, pero solo los martes.",
    "He abducido a un calcetín. Todavía no me ha dicho nada.",
    "Mi nave está aparcada en el piso 3, en zona azul.",
    "Dicen que los marcianos somos verdes de envidia. Qué va: es la clorofila."
  ] },
  { n: "Cubo amarillo", f: [
    "Soy un cubo. Eso es todo lo que hay que saber de mí. Seis caras, cero preocupaciones.",
    "Cuadrado, amarillo y de mala leche. Una combinación peligrosa.",
    "Mis pies son pequeños para mi tamaño. No hablemos de ello.",
    "No me llames caja. Me llamo Cubo, con mayúscula.",
    "Me han dicho que ser redondo está de moda. Yo sigo con mis aristas.",
    "Estoy aquí de guardia. Me han dado un solo ojo y una sola orden: mirar mal.",
    "Cada vez que me caigo, caigo de pie. Y de cara. Y de espalda. Y de lado...",
    "Si me lanzas, te devuelvo un resultado entre 1 y 6."
  ] },
  { n: "Bola roja", f: [
    "Soy una bola. Rebotar es mi religión.",
    "No estoy enfadada: es que tengo esta cara.",
    "Si ruedas conmigo, acabas mareado. Ya te lo digo.",
    "Me llaman «la Roja». Ni siquiera juego al fútbol.",
    "Quien dijo que dar vueltas no lleva a ninguna parte no ha subido esta torre.",
    "Tengo mucho carácter, y bastante poco cuerpo.",
    "Mis dos piececitos y yo nos entendemos de maravilla.",
    "Un día quise ser una pelota de tenis. Ahora soy esto, y soy feliz. Más o menos."
  ] },
  { n: "Pulpo morado", f: [
    "Tengo ocho brazos y todos están ocupados en no hacer nada.",
    "Me gustaría abrazarte, pero me tienen prohibido el contacto desde lo del piso 14.",
    "En mi casa no hay mar, pero sí humedad. Hay que arreglarse.",
    "Con ocho brazos me da para tocar la guitarra, escribir una carta y rascarme la espalda. A la vez.",
    "Soy un pulpo, no un calamar. Ni se te ocurra confundirme.",
    "Me tiño de morado cuando me enfado. Y cuando me aburro. Y cuando tengo hambre. Siempre, vaya.",
    "Mis amigos me dicen «Pulpo Paul». Yo no sé quién es Paul.",
    "Hay tres tipos de aventureros: los que me abrazan, los que me esquivan y los que acaban en mi sopa."
  ] },
  { n: "Cangrejo robot", f: [
    "Camino de lado porque me lo pide el cuerpo. Y el manual de instrucciones.",
    "Mitad cangrejo, mitad robot, completamente cansado.",
    "Pinzas hidráulicas de serie. Seguro de vida, no incluido.",
    "Mi batería dura exactamente hasta que llegas al piso siguiente.",
    "Tengo ojos en pedúnculos para ver venir las malas noticias con tiempo.",
    "Reinicia, reinicia... no, nada. Sigo siendo un cangrejo.",
    "Actualización disponible: «+2 de mala leche». Instalando...",
    "En la playa, los cangrejos me miran raro. Y las gaviotas, peor."
  ] },
  { n: "Seta", f: [
    "No me comas. De verdad. Fuiste a clase de Ciencias, ya sabes lo que pasa.",
    "Mis lunares son de nacimiento, no de moda.",
    "Crezco mejor en la oscuridad. Eso me convierte en el monstruo ideal para esta torre.",
    "Hay quien dice que soy venenosa. Yo prefiero «con carácter».",
    "Soy una seta con un sombrero muy grande y una cabeza muy pequeña.",
    "Cuando llueve, me echo una siesta. Cuando no llueve, también.",
    "Si te sientas en mi sombrero, tardarás en levantarte. Y no por el cansancio.",
    "Los bosques están llenos de hongos. Yo he ascendido a monstruo, que paga mejor."
  ] },
  { n: "Jefe dragón morado", f: [
    "¡Soy el jefe del piso! Y también el único que hace horas extra.",
    "Mis cuernos son de verdad. Las ojeras también.",
    "Llevo diez pisos esperándote. ¿Por qué has tardado tanto?",
    "Tengo más escamas que paciencia. Y mucha menos paciencia que escamas.",
    "Cada vez que me derrotas, me cambian de piso y de nómina. Ninguna mejora.",
    "Rugir cansa. Por eso ahora me limito a mirar fijamente.",
    "Si lo que buscas es un tesoro, está en el piso de abajo. Aquí solo hay gruñidos.",
    "Soy el jefe. Eso significa que tengo derecho a una pausa para el café. Y no la he tenido."
  ] }
];
