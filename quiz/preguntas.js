// Las preguntas del quiz. Solo las carga la pantalla del presentador (host.html),
// así el móvil de cada jugador nunca recibe la respuesta correcta antes de tiempo.
//   q: pregunta · o: 4 opciones · c: posición de la correcta (0 a 3) · t: segundos para responder
window.QUESTIONS = [
  { q: "¿Qué rompió el índice de la presentación?", o: ["Un balón de baloncesto","Un balón de fútbol","Un balón de voleibol","Una pelota de tenis"], c: 0, t: 15 },
  { q: "¿Qué es Git?", o: ["Un programa que guarda copias de seguridad de tus archivos en la nube","Un programa que guarda el historial de cambios de tus archivos","Un sistema que registra las tareas y cambios pendientes de un proyecto","Una plataforma que aloja y gestiona repositorios en internet"], c: 1, t: 20 },
  { q: "¿Qué es un commit?", o: ["Una copia del proyecto que se crea al cambiar de rama","Una selección de cambios preparada para guardar","Una foto del proyecto en un momento, con un mensaje","Una referencia al último cambio de una rama"], c: 2, t: 20 },
  { q: "¿Para qué sirve una rama (branch)?", o: ["Para guardar temporalmente cambios sin crear commits","Para crear una copia independiente del repositorio en otra cuenta","Para incorporar automáticamente los cambios a la rama principal","Para trabajar en cambios sin tocar la rama principal"], c: 3, t: 20 },
  { q: "¿Qué comando sube tus commits a GitHub?", o: ["git push","git pull","git commit","git add"], c: 0, t: 15 },
  { q: "¿Qué es un fork?", o: ["Una copia local de un repositorio remoto con su historial","Una rama independiente dentro del repositorio original","Una copia de un repositorio en tu propia cuenta","Una copia del repositorio sin vínculo con el original"], c: 2, t: 20 },
  { q: "¿Para qué sirve una Pull Request?", o: ["Para enviar los commits locales a una rama remota","Para proponer que tus cambios se unan a otra rama o repositorio","Para solicitar cambios en un proyecto mediante una Issue","Para incorporar cambios remotos a tu rama local"], c: 1, t: 20 },
  { q: "¿Qué hace GitHub Actions?", o: ["Organiza tareas y actualiza su estado en un tablero","Ejecuta aplicaciones web de forma permanente desde el repositorio","Proporciona un entorno de desarrollo interactivo en la nube","Automatiza tareas (tests, despliegues…) cuando ocurre algo en el repositorio"], c: 3, t: 25 },
  { q: "¿Qué permite GitHub Pages?", o: ["Publicar una web estática gratis desde un repositorio","Publicar una web ejecutando Node.js como servidor permanente","Publicar una web ejecutando PHP en cada petición","Publicar una web con una base de datos alojada en el propio repositorio"], c: 0, t: 20 },
  { q: "¿Qué hace Dependabot?", o: ["Detecta secretos publicados accidentalmente en el código","Avisa de dependencias vulnerables y propone actualizarlas","Analiza el código propio para encontrar vulnerabilidades","Ejecuta pruebas para comprobar la compatibilidad de cada commit"], c: 1, t: 20 },
  { q: "¿Qué archivo le dice a Git qué archivos ignorar?", o: [".gitattributes",".gitmodules",".gitignore",".githubignore"], c: 2, t: 15 },
  { q: "¿Qué es un Codespace?", o: ["Una máquina temporal destinada a ejecutar workflows","Un entorno local que sincroniza automáticamente los commits","Un espacio de trabajo para gestionar issues y pull requests","Un entorno de desarrollo completo en el navegador"], c: 3, t: 20 }
];
