import { test, expect } from '../../fixtures/authenticated.js';
import { MainLayoutPage } from '../../page-objects/MainLayoutPage.js';
import { TaskPage } from '../../page-objects/TaskPage.js';

test.describe('任務管理', () => {
  test.beforeEach(async ({ authedPage }) => {
    const layout = new MainLayoutPage(authedPage);
    await layout.openSidebar();
    await layout.tasksMenuLink.click();
    await expect(authedPage).toHaveURL(/\/tasks/);
  });

  test('顯示任務頁與三個分頁', async ({ authedPage }) => {
    const taskPage = new TaskPage(authedPage);
    await expect(taskPage.titleInput).toBeVisible();
    await expect(taskPage.myTaskTab).toHaveAttribute('aria-selected', 'true');
    await expect(taskPage.inProgressTab).toBeVisible();
    await expect(taskPage.completedTab).toBeVisible();
  });

  test('切換分頁', async ({ authedPage }) => {
    const taskPage = new TaskPage(authedPage);
    await taskPage.inProgressTab.click();
    await expect(taskPage.inProgressTab).toHaveAttribute('aria-selected', 'true');
    await taskPage.completedTab.click();
    await expect(taskPage.completedTab).toHaveAttribute('aria-selected', 'true');
    await taskPage.myTaskTab.click();
    await expect(taskPage.myTaskTab).toHaveAttribute('aria-selected', 'true');
  });

  test('標題為空時按新增不會建立任務', async ({ authedPage }) => {
    const taskPage = new TaskPage(authedPage);
    const postRequests = [];
    authedPage.on('request', (request) => {
      if (request.method() === 'POST') postRequests.push(request.url());
    });
    await taskPage.addButton.click();
    await expect(taskPage.titleInput).toHaveValue('');
    expect(postRequests).toHaveLength(0);
  });

  test('新增任務後顯示於列表，並可刪除', async ({ authedPage }) => {
    const taskPage = new TaskPage(authedPage);
    const title = `e2e-task-${Date.now()}`;

    await taskPage.createTask(title);
    await expect(taskPage.titleInput).toHaveValue('');
    await expect(taskPage.taskItem(title)).toBeVisible();

    await taskPage.deleteTask(title);
    await expect(taskPage.taskItem(title)).toHaveCount(0);
  });
});
