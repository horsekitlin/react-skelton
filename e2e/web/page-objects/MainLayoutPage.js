import { expect } from '@playwright/test';

export class MainLayoutPage {
  constructor(page) {
    this.page = page;
    this.main = page.locator('main');
    this.sidebarToggle = page.locator('header').getByRole('button').first();

    this.dashboardMenuLink = page.getByRole('button', { name: 'Dashboard', exact: true });
    this.tasksMenuLink = page.getByRole('button', { name: 'Tasks', exact: true });
    this.typographyMenuLink = page.getByRole('button', { name: 'Typography', exact: true });
    this.colorMenuLink = page.getByRole('button', { name: 'Color', exact: true });
    this.shadowMenuLink = page.getByRole('button', { name: 'Shadow', exact: true });
    this.iconsMenuGroup = page.getByRole('button', { name: 'Icons', exact: true });
    this.tablerIconsMenuLink = page.getByRole('button', { name: 'Tabler Icons', exact: true });
    this.materialIconsMenuLink = page.getByRole('button', { name: 'Material Icons', exact: true });
    this.samplePageMenuLink = page.getByRole('button', { name: 'Sample Page', exact: true });

    this.searchInput = page.getByPlaceholder('Search', { exact: true });

    this.notificationButton = page.locator('header .MuiAvatar-rounded[aria-haspopup="true"]');
    this.notificationAllRead = page.getByRole('link', { name: 'Mark as all read' });
    this.notificationViewAll = page.getByRole('button', { name: 'View All' });

    this.profileChip = page.locator('.MuiChip-root[aria-haspopup="true"]');
    this.accountSettingsItem = page.getByText('Account Settings', { exact: true });
    this.socialProfileItem = page.getByText('Social Profile', { exact: true });
    this.logoutItem = page.getByText('Logout', { exact: true });
    this.dndSwitch = page.getByRole('switch').first();
    this.notificationSwitch = page.getByRole('switch').nth(1);

    this.customizeButton = page.getByLabel('Live Customize');
    this.fontFamilyTitle = page.getByText('Font Family', { exact: true });
    this.borderRadiusTitle = page.getByText('Border Radius', { exact: true });
    this.borderRadiusSlider = page.getByRole('slider');
  }

  async openSidebar() {
    if (!(await this.dashboardMenuLink.isVisible())) {
      await this.sidebarToggle.click();
    }
    await expect(this.dashboardMenuLink).toBeVisible();
  }

  async logout() {
    await this.profileChip.click();
    await this.logoutItem.click();
  }
}
