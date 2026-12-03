import{expect, test} from "@playwright/test"
import { Login } from "../pages/login"
// test("user login",async({page})=>{
//         await page.goto('https://www.saucedemo.com/')

        
//         await page.getByPlaceholder('Username').fill('standard_user')
//        // await page.getByPlaceholder('Password').fill('volleyball')
//        // await page.locator('#password').fill('password3')
//         await page.getByLabel('Password').first().fill('secret_sauce')
//        // await page.locator('[name="login-button"]').click()
//        await page.getByRole('button',{name:'Login'}).click()
//         await page.locator('#add-to-cart-sauce-labs-backpack').click()
//         await page.getByTestId('add-to-cart-sauce-labs-bike-light').click()
//         await expect(page.getByLabel('Cart, 2 items')).toHaveText('2')
//         await page.getByTestId('shopping-cart-link').click()
//         await page.locator('#checkout').click()
//         await page.getByPlaceholder('First Name').fill('sriram')
//         await page.getByPlaceholder('Last Name').fill('m')
//         await page.getByPlaceholder('Zip/Postal Code').fill('625001')
//         await page.locator('#continue').click()
//         await page.locator('#finish').click()

// })
import { productpage } from "../pages/product";
test.only("test",async({page})=>{
    // await page.goto('https://www.saucedemo.com/')
    // await page.locator('#user-name').fill('standard_user')
    // await page.locator('//input[@data-test="password"]').fill('secret_sauce')
    // await page.locator('#login-button').click()
      const login = new Login(page)
       const Productpage = new productpage(page)
      await login.navigate();
      await login.loginpage('standard_user','secret_sauce');
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
      await Productpage.products();
      //await expect(productpage.)
      console.log('hai ram')

});

  



