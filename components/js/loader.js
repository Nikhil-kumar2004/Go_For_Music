// components/loader.js

// Load a component into a target element
function loadComponent(targetId, filePath, callback) {
  fetch(filePath)
    .then(res => res.text())
    .then(data => {
      document.getElementById(targetId).innerHTML = data;
      if (callback) callback(); // Run callback if provided
    })
    .catch(err => console.error(`Error loading ${filePath}:`, err));
}

// Load HEAD (append instead of replacing)
function loadHead(filePath) {
  fetch(filePath)
    .then(res => res.text())
    .then(data => {
      document.head.innerHTML += data;
    })
    .catch(err => console.error(`Error loading head:`, err));
}
