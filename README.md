# Technical Communication Portfolio

A professional portfolio website for showcasing technical communication projects. Built with simple HTML/CSS/JS and markdown for easy editing.

## Quick Start

**IMPORTANT:** You must run a local server to view the portfolio. Browsers block JavaScript from loading local files when opening HTML files directly.

### Option 1: Using the start script (Easiest)

```bash
cd /Users/avayedawadi/Projects/LMC_Final_Portfolio
./start-server.sh
```

Then open http://localhost:8000 in your browser.

### Option 2: Manual server start

```bash
cd /Users/avayedawadi/Projects/LMC_Final_Portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

### Option 3: Using VS Code

If you use VS Code, install the "Live Server" extension and right-click `index.html` > "Open with Live Server"

### Editing Content

1. Keep the server running
2. Edit the markdown files in the `content/` folder
3. Refresh your browser to see changes
4. Place your PDF files in the `pdfs/` folder

## How to Edit Content

All content is written in markdown files located in the `content/` folder. Simply edit these files with any text editor.

### Editing Pages

- `introduction.md` - Portfolio introduction/landing page
- `project1.md` - Major Project 1: Job Portfolio
- `project2.md` - Major Project 2: Crisis Poster
- `project3.md` - Major Project 3: Community Toolkit
- `project4.md` - Additional Project
- `conclusion.md` - Conclusion and self-assessment

## Markdown Features

### Basic Formatting

```markdown
# Main Heading
## Subheading
### Smaller Heading

**Bold text**
*Italic text*

- Bullet point 1
- Bullet point 2

1. Numbered item 1
2. Numbered item 2

[Link text](https://example.com)
```

### Special Components

#### Project Introduction Box

Use `[[INTRO]]` to create a highlighted introduction section:

```markdown
[[INTRO]]

### Project Overview

Your 100-150 word introduction goes here...
```

Everything after `[[INTRO]]` until the next heading will be styled as an introduction box.

#### Project Conclusion/Reflection Box

Use `[[CONCLUSION]]` to create a highlighted conclusion section:

```markdown
[[CONCLUSION]]

Your reflection goes here...
```

Everything after `[[CONCLUSION]]` until the end of the document will be styled as a conclusion box.

#### Embedding PDFs

To embed a PDF document, use this syntax:

```markdown
[[PDF: pdfs/filename.pdf | Label for the PDF]]
```

Example:
```markdown
[[PDF: pdfs/job-portfolio.pdf | Job Portfolio Document]]
```

The PDF will be displayed in an embedded viewer on the page.

#### Link Sections

To create a styled section of links:

```markdown
[[LINKS: Section Title]]

- [Link 1](https://example.com)
- [Link 2](https://example.com)
- [Link 3](pdfs/document.pdf)
```

Example:
```markdown
[[LINKS: Project Materials]]

- [Live Website](https://myproject.com)
- [GitHub Repository](https://github.com/user/repo)
- [Process Documentation](pdfs/process.pdf)
```

## Adding Your Files

### Adding PDFs

1. Place your PDF files in the `pdfs/` folder
2. Reference them in your markdown using the PDF embed syntax or as links

### Adding Images

Add images using standard markdown syntax:

```markdown
![Alt text](images/filename.png)
```

Create an `images/` folder to organize your image files.

## Customization

### Changing Colors

Edit `styles.css` and modify the CSS variables at the top:

```css
:root {
    --primary-text: #1a1a1a;      /* Main text color */
    --secondary-text: #4a4a4a;    /* Secondary text color */
    --accent: #2c5282;            /* Accent color (links, highlights) */
    --border: #e0e0e0;            /* Border color */
    --bg-light: #fafafa;          /* Light background */
    --sidebar-bg: #ffffff;        /* Sidebar background */
}
```

### Changing Navigation Labels

Edit `index.html` and modify the navigation links:

```html
<li><a href="#" data-page="project1">Your Custom Label</a></li>
```

Make sure the `data-page` attribute matches your markdown filename (without the .md extension).

### Adding More Pages

1. Create a new markdown file in `content/` (e.g., `content/newpage.md`)
2. Add a navigation link in `index.html`:
   ```html
   <li><a href="#" data-page="newpage">New Page Title</a></li>
   ```

## Project Structure

```
LMC_Final_Portfolio/
├── index.html          # Main HTML file
├── styles.css          # Styles and design
├── app.js             # JavaScript for navigation and markdown rendering
├── content/           # Markdown content files
│   ├── introduction.md
│   ├── project1.md
│   ├── project2.md
│   ├── project3.md
│   ├── project4.md
│   └── conclusion.md
├── pdfs/              # PDF documents
│   └── (your PDFs here)
└── README.md          # This file
```

## Tips for Writing

1. **Keep introductions focused**: Each project introduction should be 100-150 words
2. **Be specific**: Use concrete examples and details
3. **Show process**: Demonstrate how you revised based on feedback
4. **Think about audience**: Write for hiring managers and future employers
5. **Use the special components**: They help organize and highlight key information

## Viewing Your Portfolio

### Locally

Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).

### Online

To publish your portfolio online:

1. **GitHub Pages** (free):
   - Create a GitHub repository
   - Upload all files
   - Enable GitHub Pages in repository settings
   - Your site will be at `https://username.github.io/repository-name`

2. **Netlify** (free):
   - Drag and drop your folder to netlify.com
   - Get instant hosting

3. **Any web host**:
   - Upload all files to your web server
   - Access via your domain

## Troubleshooting

### PDFs not showing

- Make sure the PDF path is correct (relative to index.html)
- Check that the PDF file exists in the `pdfs/` folder
- Some browsers may block PDFs - try a different browser

### Page not loading

- Make sure the markdown filename matches the `data-page` attribute in the navigation
- Check that the file is in the `content/` folder
- Check browser console for errors (F12)

### Styling issues

- Clear your browser cache
- Check that `styles.css` is in the same folder as `index.html`
- Verify the CSS file path in `index.html`

## Support

For issues or questions about this portfolio template, check:
- Browser console (F12) for error messages
- File paths are correct
- Markdown syntax is valid
