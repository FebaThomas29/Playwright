Feature: Login functionality

Scenario: Valid login
Given user is in login page
When user enter valid username and password
Then user should see inventory page

Scenario: Invalid login
Given user is in login page
When user enter invalid username and password
Then user should see error message

