// Chapter data will be populated from the TXT file
const chapters = [];
let currentChapterIndex = -1;
let fontSize = 18;

// Parse the TXT content and extract chapters
function parseChapters(txtContent) {
    const chapterRegex = /CHAPTER\s+(\d+|[IVXLCDM]+)(?:\s+([A-Z][^.!?]*))?/gi;
    let match;
    let lastIndex = 0;
    
    while ((match = chapterRegex.exec(txtContent)) !== null) {
        const chapterNum = match[1];
        const chapterTitle = match[2] || `Chapter ${chapterNum}`;
        const startIndex = match.index;
        
        // Find next chapter or end of text
        let endIndex = txtContent.length;
        const nextMatch = chapterRegex.exec(txtContent);
        if (nextMatch) {
            endIndex = nextMatch.index;
            chapterRegex.lastIndex = match.index; // Reset for next iteration
        }
        
        const content = txtContent.substring(startIndex, endIndex).trim();
        
        chapters.push({
            number: chapterNum,
            title: chapterTitle,
            content: content
        });
    }
}

// Load chapter content
function loadChapter(index) {
    if (index < 0 || index >= chapters.length) return;
    
    currentChapterIndex = index;
    const chapter = chapters[index];
    
    // Update content
    const contentDiv = document.getElementById('chapter-content');
    contentDiv.innerHTML = `<h2>${chapter.title}</h2>` + 
        chapter.content.split('\n').filter(p => p.trim()).map(p => 
            `<p>${p.replace(/\s+/g, ' ').trim()}</p>`
        ).join('');
    
    // Update navigation
    document.getElementById('prev-chapter').disabled = index === 0;
    document.getElementById('next-chapter').disabled = index === chapters.length - 1;
    
    // Update active state in TOC
    document.querySelectorAll('#chapter-list a').forEach((link, i) => {
        link.classList.toggle('active', i === index);
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Build table of contents
function buildTOC() {
    const tocList = document.getElementById('chapter-list');
    tocList.innerHTML = '';
    
    chapters.forEach((chapter, index) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.textContent = `${chapter.title}`;
        a.href = '#';
        a.onclick = (e) => {
            e.preventDefault();
            loadChapter(index);
        };
        li.appendChild(a);
        tocList.appendChild(li);
    });
}

// Font size controls
function setupFontControls() {
    const decreaseBtn = document.getElementById('font-decrease');
    const increaseBtn = document.getElementById('font-increase');
    
    decreaseBtn.onclick = () => {
        if (fontSize > 12) {
            fontSize -= 2;
            document.documentElement.style.setProperty('--font-size', `${fontSize}px`);
        }
    };
    
    increaseBtn.onclick = () => {
        if (fontSize < 28) {
            fontSize += 2;
            document.documentElement.style.setProperty('--font-size', `${fontSize}px`);
        }
    };
}

// Theme toggle
function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    toggleBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    
    toggleBtn.onclick = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        toggleBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    };
}

// Navigation buttons
function setupNavigation() {
    document.getElementById('prev-chapter').onclick = () => {
        if (currentChapterIndex > 0) {
            loadChapter(currentChapterIndex - 1);
        }
    };
    
    document.getElementById('next-chapter').onclick = () => {
        if (currentChapterIndex < chapters.length - 1) {
            loadChapter(currentChapterIndex + 1);
        }
    };
}

// Initialize
async function init() {
    try {
        // Fetch the TXT file
        const response = await fetch('AN INTERRUPTED FRIENDSHIP.txt');
        const txtContent = await response.text();
        
        // Parse chapters
        parseChapters(txtContent);
        
        // Build TOC
        buildTOC();
        
        // Load first chapter
        if (chapters.length > 0) {
            loadChapter(0);
        }
        
        // Setup controls
        setupFontControls();
        setupThemeToggle();
        setupNavigation();
        
    } catch (error) {
        console.error('Error loading novel:', error);
        document.getElementById('chapter-content').innerHTML = 
            '<p>Error loading the novel content. Please make sure the TXT file is in the same directory.</p>';
    }
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
