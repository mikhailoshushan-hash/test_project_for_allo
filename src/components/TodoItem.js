import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { deleteTodo, toggleTodo, updateTodo } from '../store/actions'

const TodoItem = ({ todo }) => {
	const [isEditing, setIsEditing] = useState(false)
	const [editText, setEditText] = useState(todo.text)
	const dispatch = useDispatch()

	const handleToggle = () => {
		dispatch(toggleTodo(todo.id))
	}

	const handleDelete = () => {
		dispatch(deleteTodo(todo.id))
	}

	const handleEdit = () => {
		setIsEditing(true)
		setEditText(todo.text)
	}

	const handleSave = () => {
		if (editText.trim()) {
			dispatch(updateTodo(todo.id, { text: editText.trim() }))
			setIsEditing(false)
		}
	}

	const handleCancel = () => {
		setIsEditing(false)
		setEditText(todo.text)
	}

	const handleKeyPress = e => {
		if (e.key === 'Enter') {
			handleSave()
		} else if (e.key === 'Escape') {
			handleCancel()
		}
	}

	const getPriorityColor = priority => {
		switch (priority) {
			case 'high':
				return '#ff4444'
			case 'medium':
				return '#ffaa00'
			case 'low':
				return '#44ff44'
			default:
				return '#cccccc'
		}
	}

	return (
		<div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
			<div className='todo-content'>
				<input
					type='checkbox'
					checked={todo.completed}
					onChange={handleToggle}
					className='todo-checkbox'
				/>

				<div
					className='todo-priority'
					style={{ backgroundColor: getPriorityColor(todo.priority) }}
				/>

				{isEditing ? (
					<input
						type='text'
						value={editText}
						onChange={e => setEditText(e.target.value)}
						onKeyDown={handleKeyPress}
						onBlur={handleSave}
						className='todo-edit-input'
						autoFocus
					/>
				) : (
					<span className='todo-text' onDoubleClick={handleEdit}>
						{todo.text}
					</span>
				)}
			</div>

			<div className='todo-actions'>
				{!isEditing && (
					<button onClick={handleEdit} className='edit-btn'>
						✏️
					</button>
				)}
				<button onClick={handleDelete} className='delete-btn'>
					🗑️
				</button>
			</div>
		</div>
	)
}

export default TodoItem
