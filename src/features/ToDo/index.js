import useToDos from './hooks/useToDos';
import ToDoList from './components/ToDoList';
import ToDoForm from './components/ToDoForm';
const ToDo = () => {
	const { addToDo, toDos, deleteToDo, updateToDo } = useToDos();
	return (
		<div>
			<ToDoForm addToDo={addToDo} />
			<ToDoList toDos={toDos} deleteToDo={deleteToDo} updateToDo={updateToDo} />
		</div>
	);
};

export default ToDo;
