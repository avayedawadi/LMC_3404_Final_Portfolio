# Component Examples

This file shows examples of all available components you can use in your markdown files.

## Project Introduction Example

```markdown
[[INTRO]]

### Project Overview

This project demonstrates my ability to create accessible, user-centered documentation for technical audiences. As part of the LMC 3403 course, I developed a comprehensive job portfolio that showcases my technical communication skills through carefully curated work samples, process documentation, and reflective analysis.

**Assignment Context:** The Job Portfolio project required students to create a professional portfolio that would be suitable for job applications in the technical communication field. The portfolio needed to demonstrate our ability to curate work, write for professional audiences, and present ourselves effectively.

This project illustrates my skills in professional writing, document design, and strategic self-presentation.
```

## Main Content Example

```markdown
## Project Details

This is where you write the main content of your project page. You can use all standard markdown features:

### Subsection Title

Write paragraphs with **bold text**, *italic text*, and `code snippets`.

#### Design Choices

- Use bullet points for lists
- They help organize information
- And make it scannable

#### Process Steps

1. First, I researched existing portfolios
2. Then, I created wireframes
3. Finally, I developed the final design

### Links in Content

You can link to external resources like [this article](https://example.com) or reference documents [like this](pdfs/document.pdf).
```

## PDF Embed Example

```markdown
## Project Document

Here's the complete project as a PDF:

[[PDF: pdfs/job-portfolio.pdf | Job Portfolio - Final Submission]]

The PDF viewer appears inline with your content, making it easy for readers to review your work.
```

## Links Section Example

```markdown
## Related Materials

[[LINKS: Project Resources]]

- [Live Portfolio Website](https://myportfolio.com)
- [GitHub Repository](https://github.com/username/portfolio)
- [Design Process Blog Post](https://medium.com/@user/article)
- [Peer Review Feedback (PDF)](pdfs/feedback.pdf)

You can create multiple link sections on one page:

[[LINKS: Additional Resources]]

- [Style Guide Reference](pdfs/style-guide.pdf)
- [Wireframes](pdfs/wireframes.pdf)
- [User Testing Results](pdfs/testing.pdf)
```

## Conclusion Example

```markdown
[[CONCLUSION]]

This project taught me valuable lessons about professional self-presentation and portfolio curation. I learned to think strategically about which work samples best demonstrate my skills and how to present them in a way that resonates with hiring managers.

Through the revision process, I significantly improved my portfolio's organization and navigation. Based on peer feedback, I restructured the content hierarchy to prioritize my strongest work and added more context to help readers understand the significance of each project.

Key takeaways from this project:

- **Audience awareness**: Writing for hiring managers requires a different approach than academic writing
- **Design matters**: Professional presentation enhances credibility
- **Process is valuable**: Showing how I iterate and improve demonstrates important professional skills

This portfolio continues to evolve as I add new work and refine my presentation based on feedback from actual job applications.
```

## Complete Page Example

Here's a complete example page putting it all together:

```markdown
# Major Project 1: Job Portfolio

[[INTRO]]

### Project Overview

This project demonstrates my ability to create accessible, user-centered documentation for technical audiences. I developed a comprehensive job portfolio showcasing my technical communication skills through curated work samples, process documentation, and reflective analysis.

**Assignment Context:** The Job Portfolio project required students to create a professional portfolio suitable for job applications. The portfolio needed to demonstrate our ability to curate work, write for professional audiences, and present ourselves effectively.

## Project Details

The portfolio includes five carefully selected work samples that demonstrate the range of my technical communication abilities.

### Selection Criteria

I chose projects that:
- Demonstrate different types of technical communication (documentation, visual design, user research)
- Show progression of skills over time
- Are relevant to my target career path in UX writing

### Design Approach

The portfolio uses a clean, minimalist design that puts the focus on the work itself. I chose a simple navigation structure and consistent formatting to make the portfolio easy to browse.

## Project Artifacts

[[PDF: pdfs/job-portfolio.pdf | Complete Job Portfolio]]

[[LINKS: Portfolio Materials]]

- [Live Portfolio Website](https://myportfolio.com)
- [GitHub Repository](https://github.com/username/portfolio)
- [Design Mockups](pdfs/mockups.pdf)
- [Initial Draft for Comparison](pdfs/draft-v1.pdf)

## Revision Process

Based on instructor feedback, I made significant revisions:

1. **Reorganized content hierarchy** to lead with strongest work
2. **Added more context** for each project to help external audiences understand the work
3. **Improved visual consistency** across all project pages
4. **Enhanced accessibility** with better alt text and heading structure

The revision process taught me the importance of getting external feedback from people who aren't familiar with my coursework.

[[CONCLUSION]]

This project taught me valuable lessons about professional self-presentation and strategic portfolio curation. I learned to think carefully about which work samples best demonstrate my skills and how to present them effectively to hiring managers.

Key takeaways:

- **Audience awareness**: Professional audiences need different context than academic readers
- **Design enhances credibility**: Clean, professional presentation matters
- **Process demonstrates growth**: Showing iteration proves I can improve based on feedback

This portfolio continues to evolve as I add new work and refine my approach based on real job application experiences.
```

## Tips

1. Use `[[INTRO]]` only once per page, near the beginning
2. Use `[[CONCLUSION]]` only once per page, at the end
3. You can have multiple `[[PDF:...]]` embeds on one page
4. You can have multiple `[[LINKS:...]]` sections on one page
5. All standard markdown works normally alongside these special components
