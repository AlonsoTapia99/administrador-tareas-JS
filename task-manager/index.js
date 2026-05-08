function handleFormSubmit(event) {
	event.preventDefault();

	const formData = new FormData(event.target);
	const task = Object.fromEntries(formData);
	task.id = Date.now();
	
	const taskElement = createTaskElement(task);
	const ulContainer = document.getElementById("task-list-container");
	if (!ulContainer) return;

	ulContainer.appendChild(taskElement);
	// ulContainer.innerHTML = taskElement;
}

function createTaskElement (task) {
	const divTaskContent = document.createElement("div");
	divTaskContent.classList.add("task-content");

	const h3Title = document.createElement("h3");
	h3Title.textContent = task.title;
	const pDescription = document.createElement("p");
	pDescription.textContent = task.description;

	divTaskContent.appendChild(h3Title);
	divTaskContent.appendChild(pDescription);

	const divTaskAction = document.createElement("div");
	divTaskAction.classList.add("task-actions");
	const deleteButton = document.createElement("button");
	deleteButton.textContent = "Eliminar";
	deleteButton.addEventListener("click", () => deleteTaskElement(task))

	divTaskAction.appendChild(deleteButton);

	const li = document.createElement("li");
	li.classList.add("task-item");
	li.id = task.id;

	li.appendChild(divTaskContent);
	li.appendChild(divTaskAction);

// 	const liTemplate = `
// <li id="${task.id}" class="task-item">
// 	<div class="task-content">
// 			<h3>${task.title}</h3>
// 			<p>${task.description}</p>
// 	</div>
// 	<div class="task-actions">
// 			<button onclick="deleteTaskElement(${task.id})">Eliminar</button>
// 	</div>
// </li>`;

// 	return liTemplate;

	return li;
}

function deleteTaskElement(taskId) {
	const li = document.getElementById(taskId);
	li.remove();
}
const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const mensajeError = document.getElementById("mensajeError");
let tareas = [];
btnAgregar.addEventListener("click", () => {
   mensajeError.textContent = "";
   const tituloValor = titulo.value.trim();
   const descripcionValor = descripcion.value.trim();
   // VALIDACIONES
   if(tituloValor === ""){
       mensajeError.textContent =
       "El título no puede estar vacío";
       return;
   }
   if(tituloValor.length < 3){
       mensajeError.textContent =
       "El título debe tener mínimo 3 caracteres";
       return;
   }
   if(descripcionValor.length > 100){
       mensajeError.textContent =
       "La descripción no puede pasar 100 caracteres";
       return;
   }
   const duplicada = tareas.some(tarea =>
       tarea.titulo.toLowerCase() ===
       tituloValor.toLowerCase()
   );
   if(duplicada){
       mensajeError.textContent =
       "Ya existe una tarea con ese título";
       return;
   }
   const tarea = {
       id: Date.now(),
       titulo: tituloValor,
       descripcion: descripcionValor
   };
   tareas.push(tarea);
   mostrarTareas();
   titulo.value = "";
   descripcion.value = "";
});
function mostrarTareas(){
   listaTareas.innerHTML = "";
   tareas.forEach(tarea => {
       const div = document.createElement("div");
       div.classList.add("tarea");
       div.innerHTML = `
<h3>${tarea.titulo}</h3>
<p>${tarea.descripcion}</p>
<div class="botones">
<button class="btnEditar"
               onclick="editarTarea(${tarea.id})">
               Editar
</button>
<button class="btnEliminar"
               onclick="eliminarTarea(${tarea.id})">
               Eliminar
</button>
</div>
       `;
       listaTareas.appendChild(div);
   });
}
function eliminarTarea(id){
   tareas = tareas.filter(tarea =>
tarea.id !== id
   );
   mostrarTareas();
}
function editarTarea(id){
   const tarea = tareas.find(t =>
t.id === id
   );
   listaTareas.innerHTML = `
<div class="tarea">
<input
           type="text"
           id="editarTitulo"
           value="${tarea.titulo}">
<textarea
           id="editarDescripcion">${tarea.descripcion}</textarea>
<div class="botones">
<button class="btnGuardar"
               onclick="guardarCambios(${id})">
               Guardar
</button>
<button class="btnCancelar"
               onclick="mostrarTareas()">
               Cancelar
</button>
</div>
</div>
   `;
}
function guardarCambios(id){
   const nuevoTitulo =
   document.getElementById("editarTitulo")
   .value.trim();
   const nuevaDescripcion =
   document.getElementById("editarDescripcion")
   .value.trim();
   if(nuevoTitulo === ""){
       alert("El título no puede estar vacío");
       return;
   }
   const tarea = tareas.find(t =>
t.id === id
   );
   tarea.titulo = nuevoTitulo;
   tarea.descripcion = nuevaDescripcion;
   mostrarTareas();
}