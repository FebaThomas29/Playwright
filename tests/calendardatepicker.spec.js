import {test,expect} from '@playwright/test' 
  
 test('Calender date select test',async({page})=>{ 
     await page.goto("https://selenium.qabible.in/date-picker.php") 
  
     const enterDate = page.locator("//input[@id='single-input-field']") 
     await enterDate.click() 
     const targetYear = 1996 
     await expect(page.locator('.datepicker-dropdown')).toBeVisible() 
     const switchButton = page.locator('.datepicker-switch:visible') 
 //initially its month year 
     await switchButton.click()//changes to month 
     await switchButton.click()//change to year 
  
  
     let attempts=10 
     while(attempts--){ 
         const decade = await switchButton.innerText() //output is ["2020","2029"] 
         const startYear = parseInt(decade.split('-')[0].trim()) // convert the string to 2020-2029 int, then 2020 will be stored 
         if(targetYear>=startYear && targetYear<=startYear+9){ 
             break 
         } 
         // 1996>=2020 && 1996<=2020+9 
         await page.locator('.prev:visible').click()  
    } 
  
     await page.locator('.year:visible').filter({hasText:'1996'}).click() 
  
     await page.locator('.month:visible').filter({hasText:'May'}).click() 
  
     await page.locator('.day:visible').filter({hasText:'23'}).click() 
  
     await page.locator("//button[@id='button-one']").click() 
 })
