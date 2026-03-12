import {test, expect} from '@playwright/test';

test('title' , async({page}) =>{
    await page.goto('https://wrogn.com/collections/casual-shoes-for-men');
    await expect(page).toHaveTitle('Buy Casual Shoes for Men | Casual Shoes Online in India | Wrogn')
})

test('Search box' , async({page}) =>{
    await page.goto('https://wrogn.com/collections/casual-shoes-for-men')
    const input = page.getByTestId('search-field').first();
    await expect(input).toBeVisible();
    await input.fill('shoe');


    await input.press('Enter');

    const results = page.getByTestId('responsive-image-44068646781229');
    await expect(results.first()).toBeVisible();
})