import TodoItem from './TodoItem'
import VirtualizedList from './VirtualizedList'

const TodoList = ({ todos }) => {
	const renderItem = (todo, index) => <TodoItem key={todo.id} todo={todo} />

	return (
		<div className='todo-list-container'>
			<VirtualizedList
				items={todos}
				itemHeight={60}
				containerHeight={600}
				renderItem={renderItem}
				className='todo-list'
			/>
		</div>
	)
}

export default TodoList
