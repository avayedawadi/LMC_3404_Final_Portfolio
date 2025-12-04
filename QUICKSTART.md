# Quick Start Guide

## The portfolio is now running!

Your portfolio server is currently running at:

**http://localhost:8000**

Click the link above or paste it into your browser.

---

## To Start the Server Later

When you close your terminal or restart your computer, you'll need to start the server again:

### Method 1: Use the script (easiest)

```bash
cd /Users/avayedawadi/Projects/LMC_Final_Portfolio
./start-server.sh
```

### Method 2: Manual command

```bash
cd /Users/avayedawadi/Projects/LMC_Final_Portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

### Method 3: VS Code

Install the "Live Server" extension in VS Code, then right-click `index.html` and select "Open with Live Server"

---

## To Stop the Server

Press `Ctrl + C` in the terminal where the server is running.

---

## Editing Your Portfolio

1. Keep the server running
2. Edit the markdown files in the `content/` folder with any text editor
3. Save your changes
4. Refresh your browser to see updates

---

## Next Steps

1. Open http://localhost:8000 in your browser
2. Edit `content/introduction.md` to add your introduction
3. Edit each project markdown file (`content/project1.md`, etc.)
4. Place your PDF files in the `pdfs/` folder
5. Use the special components (see EXAMPLES.md) to embed PDFs and links

## Need Help?

See `README.md` for detailed documentation and `EXAMPLES.md` for component examples.
