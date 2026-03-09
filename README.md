# Random Password Generator

A simple, clean web-based password generator that creates secure random passwords based on user-selected criteria.

## Preview

![Random Password Generator Screenshot](ss.png)

## Features

- **Uppercase Letters** — Include A-Z characters in the generated password
- **Lowercase Letters** — Include a-z characters (always included by default)
- **Numbers** — Include digits 0-9
- **Special Characters** — Include symbols like `!@#$%^&*()_+[]{}<>?`
- **Custom Length** — Choose exactly how many characters the password should be
- **Copy to Clipboard** — One-click copy with a toast notification confirming the text was copied

## How It Works

1. Select the character types you want in your password using the checkboxes
2. Enter your desired password length
3. Click **Generate Password**
4. The password appears in the display area below
5. Click the copy icon to copy the password to your clipboard — a "Text Copied!" notification pops up to confirm

## Built With

- **HTML** — Page structure and layout
- **CSS** — Styling, animations, and responsive design
- **JavaScript** — Password generation logic, clipboard API, and toast notifications

## Project Structure

```
index.html    — Main HTML page
style.css     — All styles and the toast notification animation
script.js     — Password generation, display, and copy-to-clipboard logic
copy-icon.png — Clipboard icon used for the copy button
```
