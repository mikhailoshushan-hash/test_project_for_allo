import { call, put, takeEvery } from 'redux-saga/effects'
import { initialTodos } from '../data/todos'
import {
	FETCH_TODOS_REQUEST,
	fetchTodosFailure,
	fetchTodosSuccess,
} from './actions'

const fetchTodosFromServer = () => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (Math.random() < 0.05) {
				reject(new Error('Failed to fetch todos from server'))
			} else {
				resolve(initialTodos)
			}
		}, 1000)
	})
}

function* fetchTodosSaga() {
	try {
		const todos = yield call(fetchTodosFromServer)
		yield put(fetchTodosSuccess(todos))
	} catch (error) {
		yield put(fetchTodosFailure(error.message))
	}
}

export function* rootSaga() {
	yield takeEvery(FETCH_TODOS_REQUEST, fetchTodosSaga)
}
