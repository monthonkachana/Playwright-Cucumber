Feature: Login

    Scenario: Login with valid credential
        Given I open login page
        When I login with valid email and password
        Then I should see dashboard

