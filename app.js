// Initialize marked with custom renderer
try {
    marked.setOptions({
        breaks: true,
        gfm: true
    });

    // Custom renderer for special components
    const renderer = new marked.Renderer();
    const originalParagraph = renderer.paragraph.bind(renderer);

    renderer.paragraph = function (text) {
        // Check for custom components

        // PDF embed: [[PDF: path/to/file.pdf | Label]]
        // PDF embed: [[PDF: path/to/file.pdf | Label]]
        if (/\[\[PDF:\s*.+?\s*\|\s*.+?\]\]/.test(text)) {
            return text.replace(/\[\[PDF:\s*(.+?)\s*\|\s*(.+?)\]\]/g, (match, path, label) => {
                return `
                    <div class="pdf-embed">
                        <div class="pdf-label">${label}</div>
                        <iframe src="${encodeURI(path)}"></iframe>
                    </div>
                `;
            });
        }

        // Link section: [[LINKS: Title]]
        const linksMatch = text.match(/\[\[LINKS:\s*(.+?)\]\]/);
        if (linksMatch) {
            return `<div class="link-section-marker" data-title="${linksMatch[1]}"></div>`;
        }

        // Project intro marker: [[INTRO]]
        if (text.trim() === '[[INTRO]]') {
            return '<div class="intro-marker"></div>';
        }

        // Project conclusion marker: [[CONCLUSION]]
        if (text.trim() === '[[CONCLUSION]]') {
            return '<div class="conclusion-marker"></div>';
        }

        return originalParagraph(text);
    };

    marked.use({ renderer });
} catch (e) {
    console.error('Error setting up marked renderer:', e);
}

// Page loader
class Portfolio {
    constructor() {
        this.currentPage = 'introduction';
        this.init();
    }

    init() {
        // Set up navigation
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.loadPage(page);

                // Update active state
                document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        // Load initial page
        this.loadPage(this.currentPage);
    }

    async loadPage(pageName) {
        this.currentPage = pageName;
        const contentDiv = document.getElementById('page-content');

        try {
            const response = await fetch(`content/${pageName}.md?t=${new Date().getTime()}`);
            if (!response.ok) throw new Error('Page not found');

            let markdown = await response.text();

            // Use marked() directly - works with both old and new versions
            let html = typeof marked.parse === 'function' ? marked.parse(markdown) : marked(markdown);

            // Process special markers
            html = this.processMarkers(html);

            contentDiv.innerHTML = html;

            // Scroll to top
            window.scrollTo(0, 0);

        } catch (error) {
            console.error('Error loading page:', error);
            contentDiv.innerHTML = `
                <h1>Page Not Found</h1>
                <p>The requested page could not be loaded. Please make sure the markdown file exists at <code>content/${pageName}.md</code></p>
                <p>Error: ${error.message}</p>
            `;
        }
    }

    processMarkers(html) {
        // Wrap content between intro markers
        html = html.replace(
            /<div class="intro-marker"><\/div>([\s\S]*?)(?=<h2|<div class="conclusion-marker">|$)/,
            '<div class="project-intro">$1</div>'
        );

        // Wrap content between conclusion markers
        html = html.replace(
            /<div class="conclusion-marker"><\/div>([\s\S]*?)$/,
            '<div class="project-conclusion"><h3>Reflection</h3>$1</div>'
        );

        // Process link sections
        html = html.replace(
            /<div class="link-section-marker" data-title="(.+?)"><\/div>\s*<ul>([\s\S]*?)<\/ul>/g,
            (match, title, listContent) => {
                return `
                    <div class="link-section">
                        <h3>${title}</h3>
                        <ul class="link-list">${listContent}</ul>
                    </div>
                `;
            }
        );

        return html;
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});
