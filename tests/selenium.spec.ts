import{test, expect} from "playwright/test"

test('selenium test', async({page})=>{
    await page.goto('https://bixitacademy.com/SeleniumPracticePage.html')
    await page.getByPlaceholder('Enter Username').fill('sri')
    await page.getByPlaceholder('Enter Password').fill('sri1234')
    await page.getByRole('button',{name:'Login'}).click()
    await expect (page.getByRole("link",{name:'Go to Google'})).toBeVisible()
    await expect(page.locator('.note').first()).toHaveText('Practice: sendKeys, click, getText, and link navigation.')
    await expect(page.getByRole('heading',{name:'Dropdowns'})).toBeVisible()
    await page.locator('#country').selectOption('india')
    await page.locator('#country').selectOption('uk')
    await expect(page.locator('.note').nth(1)).toHaveText('Practice: Select by visible text, value, and index.')
    await expect(page.getByRole('heading',{name:'Radio Buttons & Checkboxes'})).toBeVisible()
    await expect(page.getByText('Gender:')).toBeVisible()
    await expect(page.getByText('Skills:')).toBeVisible()
    await page.locator('[value="java"]').check()
    await page.locator('[value="selenium"]').check()
    await expect(page.locator(".note").nth(2)).toHaveText('Practice: Select by visible text, value, and index.')
    await expect(page.getByRole('heading',{name:'Synchronization'})).toBeVisible()
    await page.getByRole('button',{name:'loadDynamicContent()'}).click()


}
)