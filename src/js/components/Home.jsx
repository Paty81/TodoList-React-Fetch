import React, { useState, useEffect } from "react";

const Home = () => {
	const [todos, setTodos] = useState([]);
	const [inputValue, setInputValue] = useState("");

	// Cargar tareas de la API
	const loadTodos = () => {
		fetch('https://playground.4geeks.com/todo/users/Paty81')
			.then(resp => {
				console.log(resp.ok); // true si es exitosa
				console.log(resp.status); // código de estado
				return resp.json();
			})
			.then(data => {
				console.log("Datos de la API:", data);
				setTodos(data.todos);
			})
			.catch(error => {
				console.log(error);
			});
	};

	// Añadir una tarea nueva
	const addTodo = () => {
		// Crear el objeto de la nueva tarea
		const task = {
			label: inputValue,
			is_done: false
		};

		// Enviar a la API 
		fetch('https://playground.4geeks.com/todo/todos/Paty81', {
			method: "POST",
			body: JSON.stringify(task),
			headers: {
				"Content-Type": "application/json"
			}
		})
		.then(resp => {
			console.log(resp.ok); // Será true si la respuesta es exitosa
			console.log(resp.status); // El código de estado 201, 300, 400, etc.
			return resp.json(); // Intentará parsear el resultado a JSON
		})
		.then(data => {
			// Aquí es donde debe comenzar tu código después de que finalice la búsqueda
			console.log(data); // Esto imprimirá en la consola el objeto exacto recibido del servidor
			loadTodos(); // Recargar la lista
			setInputValue(""); // Limpiar el input
		})
		.catch(error => {
			// Manejo de errores
			console.log(error);
		});
	};

	// Eliminar una tarea
	const deleteTodo = (todoId) => {
		fetch(`https://playground.4geeks.com/todo/todos/${todoId}`, {
			method: "DELETE"
		})
		.then(resp => {
			console.log(resp.ok);
			console.log(resp.status);
			return resp.json();
		})
		.then(data => {
			console.log("Tarea eliminada:", data);
			loadTodos(); // Recargar la lista
		})
		.catch(error => {
			console.log(error);
		});
	};

	// Eliminar TODAS las tareas
	const deleteAllTodos = () => {
		// Recorrer cada tarea y eliminarla una por una
		todos.forEach(todo => {
			fetch(`https://playground.4geeks.com/todo/todos/${todo.id}`, {
				method: "DELETE"
			})
			.then(resp => {
				console.log(`Tarea ${todo.id} eliminada, status:`, resp.status);
			})
			.catch(error => {
				console.log(error);
			});
		});

		// Después de eliminar todas, esperar un poco y recargar
		setTimeout(() => {
			loadTodos();
		}, 500); // Esperamos medio segundo para que se completen las eliminaciones
	};

	// Cuando el componente se monta, carga las tareas
	useEffect(() => {
		loadTodos();
	}, []);

	return (
		<div className="text-center">
			<h1 className="text-center mt-5">TODO List de Paty81</h1>
			<p>Número de tareas: {todos.length}</p>
			
			{/* Input y botón para añadir tareas */}
			<div>
				<input 
					type="text"
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					placeholder="¿Qué tienes que hacer?"
				/>
				<button onClick={addTodo}>Añadir</button>
				<button onClick={deleteAllTodos}>Eliminar todas las tareas</button>
			</div>

			{/* Lista de tareas */}
			<ul>
				{todos.map(todo => (
					<li key={todo.id}>
						{todo.label}
						<button onClick={() => deleteTodo(todo.id)}>X</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Home;