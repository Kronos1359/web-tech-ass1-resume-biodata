# Resume and Bio-data Website

A beginner-friendly, responsive, multi-page student website built for the assignment using HTML, CSS, JavaScript and jQuery.

## Pages
- `index.html` — Home page / introduction
- `resume.html` — Resume with education, skills, projects and achievements
- `biodata.html` — Personal bio-data and declaration
- `contact.html` — Contact information

## How to run locally
1. Extract the ZIP file.
2. Open the `resume_biodata_website` folder.
3. Double-click `index.html`, or open the folder in VS Code and use the Live Server extension.
4. Internet is required for the jQuery CDN and Google Fonts. The pages and styling still work without Google Fonts; the jQuery features need the CDN connection.

## What is jQuery?
jQuery is a small JavaScript library. It helps write common JavaScript tasks with shorter syntax. This project uses it for:
- Opening and closing the mobile navigation menu.
- Displaying the current year in the footer.
- Handling the Print / Save as PDF button.

The library is included in each HTML page using this script tag:
`<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>`

The JavaScript that uses jQuery is in `js/script.js`.

## Personalize before submission
Search all files for text inside square brackets, such as `[Your Full Name]`, and replace it with your own details. Update the initials `YN` in `index.html` and `biodata.html`. Remove any section you do not need. Do not publish sensitive personal details unless your instructor specifically requires them.

## Host on GitHub Pages (free cloud hosting)
1. Sign in to GitHub and create a new **public** repository, for example `resume-biodata-website`.
2. Extract this ZIP file.
3. Upload the contents of the `resume_biodata_website` folder to the repository's root. Make sure `index.html` is at the repository root (not inside an extra nested folder).
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then click **Save**.
7. Wait a minute or two. GitHub will display the published website URL in the Pages section.

Whenever you update files and push/upload the changes to `main`, GitHub Pages republishes the site.

## Assignment coverage
- Multiple linked web pages: yes
- Resume and bio-data: yes
- Semantic HTML elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `dl`, `dt`, `dd`
- CSS styling and responsive layout: yes
- JavaScript and jQuery interactions: yes
- Cloud hosting guide: GitHub Pages
