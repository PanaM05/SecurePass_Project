# SecurePass – Random Strong Password Generator

A responsive, browser-based password generator built for a Cyber Security Capstone Project.

## Original topic from the supplied project list

- **Area:** Password Management
- **Problem Statement:** Users create weak and predictable passwords repeatedly.
- **Possible Project Idea:** A random strong password generator tool.

## Features

- Choose a password length from 8 to 32 characters.
- Include uppercase letters, lowercase letters, numbers and symbols.
- Generates a password containing at least one character from each selected category.
- Uses the browser Web Crypto API (`crypto.getRandomValues`) for secure random values.
- Copy the generated password.
- Show/hide the generated password.
- Basic educational strength estimate and security tips.
- Responsive layout for desktop, tablet and mobile.
- Passwords are generated in the browser; this project does not save or transmit them.

## Technology stack

- HTML5
- CSS3
- JavaScript
- Browser Web Crypto API

## How to run in VS Code

1. Extract `SecurePass.zip`.
2. Open the extracted `SecurePass` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension and click **Go Live**.
4. Click **Generate strong password** and test the options.

For best browser security support, run through `http://localhost` using Live Server. The project does not need a backend, database, API key or internet connection for its password generation. Google Fonts are an optional visual enhancement; a local fallback font is provided.

## Suggested testing

1. Generate a password with all four character categories selected.
2. Set length to 8 and generate a password.
3. Set length to 32 and generate a password.
4. Turn off some character categories and generate again.
5. Turn off all categories and confirm the validation message appears.
6. Test the Copy button.
7. Test the Show/Hide button.
8. Resize the browser to check mobile responsiveness.

## Important note

The strength label is a simple educational estimate based on length and character variety. It is not a guarantee against every attack and does not check password breaches. Do not use this demo to store passwords. Never share generated passwords in screenshots or public repositories.
