# Calculator Website

A modern, feature-rich calculator web application with both basic and scientific modes, built with vanilla HTML, CSS, and JavaScript.

## Live Demo

**🌐 Live Site:** https://calculator-pi-ten-85.vercel.app

**📦 GitHub Repository:** https://github.com/newaibusinessai/test-calculator

## Features

### Core Functionality
- ✅ **Basic Calculator Mode**
  - Addition, subtraction, multiplication, division
  - Decimal support
  - Clear and delete functions
  - Parentheses support

- ✅ **Scientific Calculator Mode**
  - Trigonometric functions (sin, cos, tan)
  - Logarithms (log, ln)
  - Square root (√)
  - Power functions (x², x^y)
  - Mathematical constants (π, e)
  - Factorial (x!)
  - Percentage calculations

### User Experience
- 📋 **History Tracking**
  - Saves last 50 calculations
  - Persistent storage (survives page refresh)
  - Click history items to load results
  - Clear history option

- 🌓 **Theme Toggle**
  - Light and dark modes
  - Preference saved to browser
  - Smooth transitions

- ⌨️ **Keyboard Support**
  - Number keys (0-9)
  - Operators (+, -, *, /)
  - Enter or = to calculate
  - Escape or C to clear
  - Backspace to delete

- 📱 **Responsive Design**
  - Works on desktop, tablet, and mobile
  - Touch-friendly interface

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Styling with CSS Variables for theming
- **JavaScript (Vanilla)** - No frameworks or libraries
- **LocalStorage API** - History and theme persistence
- **Git** - Version control
- **GitHub** - Code hosting
- **Vercel** - Deployment and hosting

## File Structure

```
calculator/
├── index.html      # Main HTML structure
├── style.css       # Styles and theming
├── script.js       # Calculator logic and functionality
├── .gitignore      # Git ignore rules
└── README.md       # This file
```

## Local Development

### Open Locally
1. Navigate to the project folder:
   ```bash
   cd C:\Users\newai\calculator
   ```

2. Open in browser:
   ```bash
   start "" "C:\Users\newai\calculator\index.html"
   ```
   Or simply double-click `index.html`

### Project Location
```
C:\Users\newai\calculator\
```

## Making Changes

### Step-by-Step Workflow

1. **Navigate to Project**
   ```bash
   cd /c/Users/newai/calculator
   ```

2. **Make Your Changes**
   - Edit `index.html` for structure changes
   - Edit `style.css` for styling/design changes
   - Edit `script.js` for functionality changes

3. **Test Locally** (Recommended)
   - Open `index.html` in your browser
   - Test all features work correctly

4. **Check Status**
   ```bash
   git status
   ```
   Shows which files were changed

5. **View Changes**
   ```bash
   git diff
   ```
   Shows exactly what changed in files

6. **Commit Changes**
   ```bash
   git add .
   git commit -m "Description of what you changed"
   ```

7. **Push to GitHub**
   ```bash
   git push
   ```

8. **Automatic Deployment**
   - If GitHub is connected to Vercel: Changes deploy automatically in ~30 seconds
   - If not connected: Run `vercel --prod` to manually deploy

## Git Commands Reference

| Command | What It Does |
|---------|-------------|
| `git status` | See which files are changed |
| `git diff` | See exact changes in files |
| `git add .` | Stage all changes for commit |
| `git commit -m "message"` | Save changes with description |
| `git push` | Upload changes to GitHub |
| `git log` | View commit history |
| `git pull` | Download latest changes |

## Common Tasks

### Add a New Feature
1. Tell Claude Code what feature you want
2. Claude will edit the necessary files
3. Test locally
4. Commit and push changes

### Fix a Bug
1. Describe the bug to Claude Code
2. Claude will identify and fix the issue
3. Test the fix
4. Commit and push

### Change Styling
1. Describe the design change
2. Claude will update `style.css`
3. Refresh browser to see changes
4. Commit and push

### Update Content
1. Specify what text/content to change
2. Claude will update `index.html`
3. Test in browser
4. Commit and push

## Deployment

### Current Setup
- **Hosting:** Vercel
- **Repository:** GitHub
- **Branch:** main
- **Auto-deploy:** Configure by connecting GitHub repo in Vercel dashboard

### Manual Deployment
If you need to deploy manually:
```bash
vercel --prod
```

### Custom Domain
To add a custom domain:
1. Go to Vercel dashboard
2. Select your calculator project
3. Click Settings → Domains
4. Add your domain name
5. Configure DNS records at your domain registrar
6. Wait for verification (10 mins - 48 hours)

## Future Enhancement Ideas

- [ ] Memory functions (M+, M-, MR, MC)
- [ ] Unit conversions
- [ ] Currency converter
- [ ] Calculation export (PDF/CSV)
- [ ] Multiple themes
- [ ] Voice input
- [ ] Graph plotting mode
- [ ] Programming mode (binary, hex, etc.)
- [ ] Equation solver

## Troubleshooting

### Calculator not loading
- Check if files are in correct folder
- Make sure browser supports JavaScript
- Check browser console for errors (F12)

### Changes not appearing on live site
- Make sure you pushed to GitHub: `git push`
- Check Vercel dashboard for deployment status
- Try hard refresh in browser (Ctrl+F5)

### Git push rejected
- Pull latest changes first: `git pull`
- Resolve any conflicts
- Try push again

## Credits

Built with Claude Code - AI-powered development assistant

## License

This project is open source and available for personal and commercial use.

---

**Last Updated:** November 2024

For questions or issues, refer back to your Claude Code conversation or check the GitHub repository.
