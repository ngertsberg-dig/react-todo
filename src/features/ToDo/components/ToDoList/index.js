import './index.sass';
const ToDoList = ({ toDos, deleteToDo }) => {
	return (
		<ul>
			{toDos?.map((toDo) => (
				<div className="list-item" key={toDo.id}>
					<li>{toDo.name}</li>
					<span className="delete-item" onClick={() => deleteToDo(toDo.id)}>
						<img src={`${process.env.PUBLIC_URL}/delete.png`} width="30" alt="delete" />
					</span>
				</div>
			))}
		</ul>
	);
};

export default ToDoList;
