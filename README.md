# Résumé Web Page Template

A clean, professional, and responsive résumé template built with HTML, CSS, and JavaScript. Perfect for showcasing your professional experience, skills, and education online.

## Features

- **Responsive Design**: Looks great on desktop, tablet, and mobile devices
- **Print-Friendly**: Optimized for printing with dedicated print styles
- **Modern Layout**: Clean and professional design with good typography
- **Easy to Customize**: Well-structured code with CSS variables for quick customization
- **Accessible**: Follows web accessibility best practices
- **Interactive**: Print button with smooth animations and keyboard shortcuts

## Quick Start

1. **Clone or download** this repository
2. **Open** `index.html` in your web browser
3. **Customize** the content with your own information

## File Structure

```
resume-template/
├── index.html          # Main HTML file with résumé structure
├── styles.css          # Stylesheet with all visual styling
├── script.js           # JavaScript for interactive features
└── README.md           # This file
```

## Customization Guide

### 1. Personal Information

Edit the header section in `index.html`:

```html
<h1>Your Name</h1>
<p class="title">Your Job Title</p>
```

Update contact information:

```html
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="tel:+1234567890">(123) 456-7890</a>
```

### 2. Sections

The template includes the following sections:
- **Professional Summary**: Brief overview of your experience
- **Professional Experience**: Work history with responsibilities
- **Education**: Academic background
- **Technical Skills**: Organized in a grid layout
- **Notable Projects**: Showcase your best work
- **Certifications**: Professional certifications (optional)

Feel free to:
- Remove sections you don't need
- Add new sections by copying the existing structure
- Reorder sections to emphasize what's most important

### 3. Colors and Styling

Customize the color scheme by editing CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2c3e50;      /* Main headings and borders */
    --secondary-color: #3498db;     /* Accents and links */
    --text-color: #333;             /* Body text */
    --text-light: #666;             /* Secondary text */
    --border-color: #e0e0e0;        /* Section borders */
}
```

### 4. Layout

Adjust spacing by modifying these variables:

```css
:root {
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --spacing-xl: 3rem;
}
```

### 5. Typography

Change the font family in `styles.css`:

```css
body {
    font-family: 'Your Preferred Font', sans-serif;
}
```

To use custom fonts, add a link in the `<head>` of `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

## Features Explained

### Print Button

A floating print button appears in the bottom-right corner. Click it to print your résumé. It automatically hides when printing.

**Keyboard Shortcut**: `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)

### Responsive Design

The template automatically adjusts to different screen sizes:
- **Desktop**: Full layout with side-by-side elements
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Single-column layout with optimized typography

### Print Optimization

When printing or saving as PDF:
- Background colors are preserved
- Print button is hidden
- Page breaks are optimized to avoid splitting sections awkwardly
- Links appear in a print-friendly format

## Tips for Best Results

1. **Keep it Concise**: Aim for 1-2 pages when printed
2. **Use Action Verbs**: Start bullet points with strong action verbs
3. **Quantify Achievements**: Include numbers and metrics where possible
4. **Proofread**: Check for spelling and grammar errors
5. **Test Printing**: Print or save as PDF to ensure formatting looks good

## Browser Compatibility

This template works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Hosting Your Résumé

### Option 1: GitHub Pages (Free)

1. Create a GitHub repository
2. Upload these files to the repository
3. Go to Settings → Pages
4. Select the main branch as source
5. Your résumé will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)

1. Create a Netlify account
2. Drag and drop the folder to Netlify
3. Get a live URL instantly

### Option 3: Traditional Web Hosting

Upload all files to your web hosting provider via FTP or their file manager.

## Saving as PDF

1. Open `index.html` in your browser
2. Press `Ctrl+P` (or `Cmd+P` on Mac) or click the print button
3. Select "Save as PDF" as the printer destination
4. Adjust margins if needed (recommend: Default or Minimum)
5. Save your PDF résumé

## License

This template is free to use for personal and commercial purposes. Attribution is appreciated but not required.

## Support

For issues or questions:
- Check that all three files (HTML, CSS, JS) are in the same folder
- Make sure you're using a modern web browser
- Clear your browser cache if styles don't appear correctly

## Credits

Created as a starter template for building professional résumé websites.

---

**Good luck with your job search!** 🚀
