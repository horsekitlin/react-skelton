import types from 'constants/actionTypes';
import { testSaga } from 'redux-saga-test-plan';
import { createTaskResult, deleteTaskResult, getTasksResult } from 'apis/tasks';
import { createTasksSaga, deleteTasksSaga, getTasksSaga } from '../taskSagas';

const token = 'test-token';

describe('getTasksSaga', () => {
  const payload = { page: 1 };
  const action = { type: types.GET_TASKS, payload };

  it('put GET_TASKS_SUCCESS with response when api succeeds', () => {
    const response = [{ id: 1, title: 'task 1' }];

    testSaga(getTasksSaga, action)
      .next()
      .next(token)
      .call(getTasksResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload })
      .next({ data: response })
      .put({ type: types.GET_TASKS_SUCCESS, payload: response })
      .next()
      .isDone();
  });

  it('put GET_TASKS_ERROR with mapped message when api returns 500', () => {
    const error = { response: { status: 500 } };

    testSaga(getTasksSaga, action)
      .next()
      .next(token)
      .call(getTasksResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload })
      .throw(error)
      .put({ type: types.GET_TASKS_ERROR, payload: { message: '伺服器發生錯誤，請稍後再試' } })
      .next()
      .isDone();
  });

  it('put GET_TASKS_ERROR with network error when no response', () => {
    const error = {};

    testSaga(getTasksSaga, action)
      .next()
      .next(token)
      .call(getTasksResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload })
      .throw(error)
      .put({ type: types.GET_TASKS_ERROR, payload: { message: '網路連線失敗，請確認網路狀態後再試' } })
      .next()
      .isDone();
  });
});

describe('createTasksSaga', () => {
  const onSuccess = vi.fn();
  const taskPayload = { title: 'new task' };
  const action = { type: types.CREATE_TASK, payload: { onSuccess, ...taskPayload } };

  it('put CREATE_TASK_SUCCESS and call onSuccess when api succeeds', () => {
    const response = { id: 2, title: 'new task' };

    testSaga(createTasksSaga, action)
      .next()
      .next(token)
      .call(createTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .next({ data: response })
      .put({ type: types.CREATE_TASK_SUCCESS, payload: response })
      .next()
      .isDone();
  });

  it('put CREATE_TASK_ERROR with mapped message when api returns 422', () => {
    const error = { response: { status: 422 } };

    testSaga(createTasksSaga, action)
      .next()
      .next(token)
      .call(createTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .throw(error)
      .put({ type: types.CREATE_TASK_ERROR, payload: { message: '資料驗證失敗，請確認輸入內容' } })
      .next()
      .isDone();
  });

  it('put CREATE_TASK_ERROR with network error when no response', () => {
    const error = {};

    testSaga(createTasksSaga, action)
      .next()
      .next(token)
      .call(createTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .throw(error)
      .put({ type: types.CREATE_TASK_ERROR, payload: { message: '網路連線失敗，請確認網路狀態後再試' } })
      .next()
      .isDone();
  });
});

describe('deleteTasksSaga', () => {
  const onSuccess = vi.fn();
  const taskPayload = { id: 1 };
  const action = { type: types.DELETE_TASK, payload: { onSuccess, ...taskPayload } };

  it('put DELETE_TASK_SUCCESS and call onSuccess when api succeeds', () => {
    const response = { id: 1 };

    testSaga(deleteTasksSaga, action)
      .next()
      .next(token)
      .call(deleteTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .next({ data: response })
      .put({ type: types.DELETE_TASK_SUCCESS, payload: response })
      .next()
      .isDone();
  });

  it('put DELETE_TASK_ERROR with mapped message when api returns 404', () => {
    const error = { response: { status: 404 } };

    testSaga(deleteTasksSaga, action)
      .next()
      .next(token)
      .call(deleteTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .throw(error)
      .put({ type: types.DELETE_TASK_ERROR, payload: { message: '找不到相關資料' } })
      .next()
      .isDone();
  });

  it('put DELETE_TASK_ERROR with network error when no response', () => {
    const error = {};

    testSaga(deleteTasksSaga, action)
      .next()
      .next(token)
      .call(deleteTaskResult, { customHeaders: { Authorization: `Bearer ${token}` }, payload: taskPayload })
      .throw(error)
      .put({ type: types.DELETE_TASK_ERROR, payload: { message: '網路連線失敗，請確認網路狀態後再試' } })
      .next()
      .isDone();
  });
});
