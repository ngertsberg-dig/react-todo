import useToDos from './hooks/useToDos';
import ToDoList from './components/ToDoList';
import ToDoForm from './components/ToDoForm';
const ToDo = () => {
	const { formSubmissionHandler, formData, handleTextChange, toDos, deleteToDo } = useToDos();
	return (
		<div>
			<ToDoForm
				formSubmissionHandler={formSubmissionHandler}
				formData={formData}
				handleTextChange={handleTextChange}
			/>
			<ToDoList toDos={toDos} deleteToDo={deleteToDo} />
		</div>
	);
};

export default ToDo;
