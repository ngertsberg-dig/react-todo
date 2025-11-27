import './index.sass';
const ToDoForm = ({ formSubmissionHandler, formData, handleTextChange }) => {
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
