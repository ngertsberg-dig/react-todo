import { useState } from 'react';
const useToDos = () => {
	const mockData = [
		{ id: 1, name: 'Buy groceries', email: 'example1@example.com' },
		{ id: 2, name: 'Walk the dog', email: 'example2@example.com' },
		{ id: 3, name: 'Read a book', email: 'example3@example.com' },
	];

	const [toDos, setToDos] = useState([...mockData]);

	const addToDo = (formData) => {
		setToDos((prevData) => [
			...prevData,
			{
				id: Date.now(),
				...formData,
			},
		]);
	};

	const deleteToDo = (id) => {
		setToDos([...toDos].filter((todo) => todo.id !== id));
	};

	const updateToDo = (name, id) => {
		setToDos([...toDos.map((todo) => (todo.id === id ? { ...todo, name } : { ...todo }))]);
	};

	return {
		addToDo,
		toDos,
		deleteToDo,
		updateToDo,
	};
};

export default useToDos;
