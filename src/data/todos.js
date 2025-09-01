const generateTodos = () => {
	const todos = []
	const statuses = ['pending', 'completed']
	const priorities = ['low', 'medium', 'high']

	for (let i = 1; i <= 1000; i++) {
		todos.push({
			id: i,
			text: `Todo item ${i} - ${generateRandomText()}`,
			completed: Math.random() > 0.5,
			priority: priorities[Math.floor(Math.random() * priorities.length)],
			createdAt: new Date(
				Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
			).toISOString(),
			updatedAt: new Date().toISOString(),
		})
	}

	return todos
}

const generateRandomText = () => {
	const tasks = [
		'Review code changes',
		'Update documentation',
		'Fix bug in component',
		'Add new feature',
		'Optimize performance',
		'Write unit tests',
		'Refactor old code',
		'Deploy to production',
		'Review pull request',
		'Update dependencies',
		'Create new component',
		'Fix styling issues',
		'Add error handling',
		'Implement validation',
		'Update API endpoints',
		'Create database migration',
		'Add logging',
		'Fix security issues',
		'Update configuration',
		'Create user interface',
	]

	return tasks[Math.floor(Math.random() * tasks.length)]
}

export const initialTodos = generateTodos()
