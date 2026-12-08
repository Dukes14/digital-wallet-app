# Digital Wallet (sample app)

System under test for the QE harnesses (testgen, Selenium-to-Playwright migration, defect re-engineering).

## Run
```
npm install
npm start        # http://localhost:3000
```
Users: alice / Password1!, bob / Password2!, carol / Password3!. `POST /api/test/reset` restores seed data.

## Features
Login, logout, balance, transfer between users, transaction history, account lock after 3 failed logins.
