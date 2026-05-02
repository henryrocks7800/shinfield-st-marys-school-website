# Shinfield St Mary's CE Junior School Website

A static school website for Shinfield St Mary's CE Junior School, built with
plain HTML, CSS, and vanilla JavaScript.

There are no build tools, package managers, frameworks, or server-side
dependencies. The site can be opened directly in a browser or hosted by any
standard static web host, including GitHub Pages.

## Quick Start

1. Open `index.html` in a web browser to preview the site locally.
2. Edit the `.html`, `.css`, or `.js` files directly.
3. Commit your changes with Git.
4. Push the repo to your remote GitHub repository.

## Project Structure

```text
schoolwebsite/
|-- index.html
|-- about.html
|-- curriculum.html
|-- parents-info.html
|-- eco-dome.html
|-- maths-games.html
|-- sports.html
|-- ebooks.html
|-- contact.html
|-- README.md
`-- assets/
    |-- css/
    |   `-- style.css
    |-- images/
    |   |-- school-logo.jpg
    |   `-- school-logo.svg
    `-- js/
        |-- site.js
        |-- games/
        |   |-- maths.js
        |   `-- sports.js
        `-- ebooks/
            |-- library.js
            `-- reader.js
```

## Main Pages

- `index.html` - homepage
- `about.html` - school information, values, governors, and news
- `curriculum.html` - curriculum overview
- `parents-info.html` - information for parents and carers
- `eco-dome.html` - Eco Dome and Miyawaki Forest page
- `maths-games.html` - maths mini-games
- `sports.html` - sports-themed maths games
- `ebooks.html` - ebook library and reader
- `contact.html` - contact details and FAQs

## Publishing to GitHub

Create an empty repository on GitHub first. Do not add a README, licence, or
`.gitignore` on GitHub, because this local project already includes those
project files.

Then run these commands from this folder:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

If you already added the wrong remote URL, replace it with:

```powershell
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## GitHub Pages

To publish the website with GitHub Pages:

1. Push the repo to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings` > `Pages`.
4. Set the source to `Deploy from a branch`.
5. Choose the `main` branch and `/root` folder.
6. Save the settings.

GitHub will provide a public website URL after the first Pages deployment.

## Common Edits

### Update contact details

The phone number and address appear in the footer of each HTML page and on
`contact.html`. Use find and replace across all `.html` files to update them.

### Add a homepage news item

Open `index.html` and find the news section. Copy one existing
`<article class="card">` block, paste it where you want the new item, and edit
the heading and text.

### Add or remove an ebook

Open `assets/js/ebooks/library.js`. Books are stored inside the
`window.SCHOOL_BOOKS` array. Add a new book by copying an existing object and
editing its `id`, `title`, `author`, `year`, `cover`, `blurb`, `readMins`, and
`chapters` fields.

### Change the colour scheme

Open `assets/css/style.css` and edit the CSS variables in the `:root` block.

## Security Notes

- The site uses a Content Security Policy on each HTML page.
- There are no third-party scripts or trackers.
- There are no forms that submit visitor data.
- The games and ebook reader only use local browser storage for simple progress
  and score information.

If external services are added in future, the Content Security Policy in each
HTML file may need to be updated.

## Browser Support

The site is designed for modern browsers including Chrome, Edge, Firefox,
Safari, and current mobile browsers.
