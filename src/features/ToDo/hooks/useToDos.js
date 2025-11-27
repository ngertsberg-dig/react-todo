import { useState } from 'react';
const useToDos = () => {
	const mockData = [
		{ id: 1, name: 'Buy groceries', email: 'example1@example.com' },
		{ id: 2, name: 'Walk the dog', email: 'example2@example.com' },
		{ id: 3, name: 'Read a book', email: 'example3@example.com' },
	];

	const [toDos, setToDos] = useState([...mockData]);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
	});

	const handleTextChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const formSubmissionHandler = (e) => {
		e.preventDefault();
		setToDos((prevData) => [
			...prevData,
			{
				id: Date.now(),
				...formData,
			},
		]);
		setFormData({
			name: '',
			email: '',
		});
	};

	const deleteToDo = (id) => {
		setToDos([...toDos].filter((todo) => todo.id !== id));
	};

	return {
		formSubmissionHandler,
		formData,
		handleTextChange,
		toDos,
		deleteToDo,
	};
};

export default useToDos;
