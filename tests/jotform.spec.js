import {test , expect} from '@playwright/test';
import { parseEnv } from 'node:util';

test('title' , async({page}) =>{
    await page.goto('https://www.jotform.com/build/260701306766455?s=templates');
    await expect(page).toHaveTitle('Fake Form Template - Jotform Form Builder');
});


test('test', async ({ page }) => {
  await page.goto('https://www.jotform.com/form/260701306766455');
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Abhinav');
  await page.getByRole('textbox', { name: 'Name' }).press('Enter');
  await page.locator('#input_4').selectOption('2');
  await page.getByRole('textbox', { name: 'Type a question' }).click();
  await page.getByRole('textbox', { name: 'Type a question' }).fill('Hello');
  await page.locator('#label_input_10_1').click();
  await page.locator('#label_input_5_0').click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.locator('html').click();
  await page.locator('iframe[title="Widget containing checkbox for hCaptcha security challenge"]').contentFrame().locator('div').filter({ hasText: 'I am human' }).nth(3).click();
});