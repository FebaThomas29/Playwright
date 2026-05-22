Feature:Login functionality
Scenario:Valid login
Given user is in login page
When user enter valid username "standard_user" and password "secret_sauce" 
Then user should see inventory page

Scenario:Invalid login
Given user is in login page
When user enter invalid username "1234" and password "1234"
Then user should see error message