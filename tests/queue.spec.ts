import { expect, test } from '@playwright/test';

test('changes status and restores it after a full reload', async ({ page }) => {
  await page.goto('./');
  const status = page.getByRole('combobox', {name:'Status for TD-108'});
  await expect(status).toBeEnabled();
  await expect(status).toHaveValue('Open');
  await status.selectOption('Resolved');
  await expect(page.getByRole('status')).toHaveText('TD-108 moved to Resolved.');
  await page.reload();
  await expect(status).toHaveValue('Resolved');
  await page.getByRole('button', {name:'Resolved'}).click();
  await expect(page.getByRole('row', {name:/Unable to export monthly report/})).toBeVisible();
  await expect(page.getByRole('row', {name:/Invite link expires immediately/})).toHaveCount(0);
});

test('combines keyboard-accessible search and priority filters, then clears them', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('searchbox', {name:'Search tickets'}).pressSequentially('billing');
  await expect(page.getByRole('row')).toHaveCount(3);
  await page.getByRole('combobox', {name:'Filter by priority'}).selectOption('High');
  await expect(page.getByRole('row')).toHaveCount(2);
  await expect(page.getByRole('row', {name:/Invoice shows duplicate seat/})).toBeVisible();
  await page.getByRole('combobox', {name:'Filter by priority'}).selectOption('Urgent');
  await expect(page.getByText('No matching tickets')).toBeVisible();
  await page.getByRole('button', {name:'Clear filters'}).click();
  await expect(page.getByRole('row')).toHaveCount(9);
});

test('scrolls the table without overflowing the mobile page', async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('./');
  await expect(page.getByRole('heading', {name:'Support queue'})).toBeVisible();
  const region = page.getByRole('region', {name:'Ticket table'});
  expect(await region.evaluate(el => el.scrollWidth > el.clientWidth)).toBeTruthy();
  expect(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth)).toBeTruthy();
});
