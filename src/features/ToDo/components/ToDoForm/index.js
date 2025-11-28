import { useState } from 'react';
import './index.sass';

const ToDoForm = ({ addToDo }) => {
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
		addToDo(formData);
		setFormData({
			name: '',
			email: '',
		});
	};

	return (
		<form onSubmit={formSubmissionHandler}>
			<input
				onChange={handleTextChange}
				value={formData?.name ?? ''}
				name="name"
				required
				type="text"
				placeholder="name"
			/>
			<input
				onChange={handleTextChange}
				value={formData?.email ?? ''}
				name="email"
				required
				type="text"
				placeholder="email"
			/>
			<button type="submit">Add ToDo</button>
		</form>
	);
};

export default ToDoForm;
