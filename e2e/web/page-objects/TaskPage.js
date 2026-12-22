export class TaskPage {
  constructor(page) {
    this.page = page;
    const titleField = page
      .locator('.MuiFormControl-root')
      .filter({ has: page.locator('label', { hasText: /^Task$/ }) });
    this.titleInput = titleField.locator('input');
    this.addButton = titleField.getByRole('button');
    this.myTaskTab = page.getByRole('tab', { name: 'My Task' });
    this.inProgressTab = page.getByRole('tab', { name: 'In Progress' });
    this.completedTab = page.getByRole('tab', { name: 'Completed' });
  }

  taskItem(title) {
    return this.page.getByRole('listitem').filter({ hasText: title });
  }

  async createTask(title) {
    await this.titleInput.fill(title);
    await this.addButton.click();
  }

  async deleteTask(title) {
    await this.taskItem(title).getByRole('button', { name: 'delete' }).click();
  }
}
