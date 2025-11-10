const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Function to toggle theme and update icon
const toggleTheme = () => {
    html.classList.toggle('dark');
    const isDarkMode = html.classList.contains('dark');
    themeToggle.querySelector('span').textContent = isDarkMode ? 'dark_mode' : 'light_mode';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
};

// Event listener for the toggle button
themeToggle.addEventListener('click', toggleTheme);

// Check for saved theme in localStorage or OS preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    html.classList.add('dark');
    themeToggle.querySelector('span').textContent = 'dark_mode';
} else {
    html.classList.remove('dark');
    themeToggle.querySelector('span').textContent = 'light_mode';
}
