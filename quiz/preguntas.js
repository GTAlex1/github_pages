// Las preguntas del quiz. Solo las carga la pantalla del presentador (host.html),
// así el móvil de cada jugador nunca recibe la respuesta correcta antes de tiempo.
//   q: pregunta · o: 4 opciones · c: posición de la correcta (0 a 3) · t: segundos para responder
window.QUESTIONS = [
  { q: "¿Qué rompió el índice de la presentación?", o: ["Un balón de baloncesto", "Un bug en Canva", "Un merge sin revisar", "El WiFi"], c: 0, t: 15 },
  { q: "¿Qué es Git?", o: ["Una herramienta que sincroniza archivos entre equipos","Un programa que guarda el historial de cambios de tus archivos","Un sistema que registra incidencias y tareas","Una plataforma que aloja repositorios en internet"], c: 1, t: 20 },
  { q: "¿Qué es un commit?", o: ["Una copia completa del repositorio en otra cuenta","Una selección de cambios preparada para guardar","Una foto del proyecto en un momento, con un mensaje","Una referencia móvil al último cambio de una rama"], c: 2, t: 20 },
  { q: "¿Para qué sirve una rama (branch)?", o: ["Para guardar cambios sin crear commits","Para copiar un repositorio a otra cuenta","Para incorporar cambios a main sin fusionarlos","Para trabajar en cambios sin tocar la rama principal"], c: 3, t: 20 },
  { q: "¿Qué comando sube tus commits a GitHub?", o: ["git push", "git pull", "git clone", "git add"], c: 0, t: 15 },
  { q: "¿Qué es un fork?", o: ["Una copia local de un repositorio remoto","Una rama independiente dentro del mismo repositorio","Una copia de un repositorio en tu propia cuenta","Una copia descargada como archivo ZIP"], c: 2, t: 20 },
  { q: "¿Para qué sirve una Pull Request?", o: ["Para subir commits de tu equipo a una rama remota","Para proponer que tus cambios se unan a otra rama o repositorio","Para registrar una tarea que necesita resolverse","Para descargar los cambios de otra rama"], c: 1, t: 20 },
  { q: "¿Qué hace GitHub Actions?", o: ["Gestiona las tareas pendientes y su estado","Registra y sincroniza el historial de versiones","Proporciona un entorno de desarrollo interactivo en la nube","Automatiza tareas (tests, despliegues…) cuando ocurre algo en el repositorio"], c: 3, t: 25 },
  { q: "¿Qué permite GitHub Pages?", o: ["Publicar una web estática gratis desde un repositorio","Alojar un servidor Node.js que atienda peticiones","Ejecutar PHP para generar páginas en cada petición","Alojar directamente una base de datos para una web"], c: 0, t: 20 },
  { q: "¿Qué hace Dependabot?", o: ["Analiza el código fuente para detectar secretos publicados","Avisa de dependencias vulnerables y propone actualizarlas","Comprueba si las pruebas del proyecto pasan","Revisa automáticamente los permisos de los colaboradores"], c: 1, t: 20 },
  { q: "¿Qué archivo le dice a Git qué archivos ignorar?", o: ["README.md", "LICENSE", ".gitignore", "package.json"], c: 2, t: 15 },
  { q: "¿Qué es un Codespace?", o: ["Una máquina temporal destinada a ejecutar workflows","Una copia local del repositorio con su historial","Un espacio para organizar issues y pull requests","Un entorno de desarrollo completo en el navegador"], c: 3, t: 20 }
];
