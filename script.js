// Small interactions for the Dream CV website
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    console.log('Navigating to ' + link.textContent);
  });
});

console.log('Emerald Mamba Dream CV loaded successfully!');