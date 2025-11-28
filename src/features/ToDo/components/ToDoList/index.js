import { useState, useRef, useEffect } from 'react';
import './index.sass';

const ToDoEdit = ({ toDos, index, id, setEditId, updateToDo }) => {
	const [dummyTodos, setDummyTodos] = useState([...toDos]);
	const inputRef = useRef(null);

	useEffect(() => {
		inputRef?.current.focus();
	}, []);

	const handleDummyTextChange = (e, id) => {
		const newDummys = dummyTodos.map((todo) =>
			todo.id === id ? { ...todo, name: e.target.value } : { ...todo }
		);
		setDummyTodos(newDummys);
	};

	const declineEditChanges = () => {
		setEditId(null);
		setDummyTodos([...toDos]);
	};

	const handleUpdateToDo = (text, id) => {
		updateToDo(text, id);
		setEditId(null);
	};

	return (
		<li className="edit-todo">
			<input
				ref={inputRef}
				type="text"
				value={dummyTodos[index].name}
				onChange={(e) => handleDummyTextChange(e, id)}
			/>
			<div className="edit-icons">
				<span className="decline" onClick={declineEditChanges}>
					❌
				</span>
				<span
					className="approve"
					onClick={() => handleUpdateToDo(inputRef?.current?.value, id)}
				>
					✅
				</span>
			</div>
		</li>
	);
};

const ToDoList = ({ toDos, deleteToDo, updateToDo }) => {
	const [editId, setEditId] = useState(0);

	return (
		<ul>
			{toDos?.map((toDo, index) => (
				<div className="list-item" key={toDo.id}>
					{toDo.id === editId ? (
						<ToDoEdit
							toDos={toDos}
							index={index}
							id={toDo.id}
							setEditId={setEditId}
							updateToDo={updateToDo}
						/>
					) : (
						<li>
							<p>{toDo.name}</p>
						</li>
					)}
					<div className="icons">
						<span className="edit-item" onClick={() => setEditId(toDo.id)}>
							<img src={`${process.env.PUBLIC_URL}/edit.png`} width="30" alt="edit" />
						</span>
						<span className="delete-item" onClick={() => deleteToDo(toDo.id)}>
							<img
								src={`${process.env.PUBLIC_URL}/delete.png`}
								width="30"
								alt="delete"
							/>
						</span>
					</div>
				</div>
			))}
		</ul>
	);
};

export default ToDoList;
