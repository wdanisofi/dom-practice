// Main TypeScript file
console.log('Hello, TypeScript!');
// alert('Hello');

// Example function
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Test the function
const message = greet('Kitty');
console.log(message);

// DOM manipulation example (uncomment when needed)
document.addEventListener('DOMContentLoaded', () => {
  const heading = document.querySelector('h1');

  if (heading) {
    heading.textContent = message;
    heading.classList.add('h1-other-color');
  }

  const myParagraph = document.querySelector('#myId');

  if (myParagraph) {
    myParagraph.textContent = 'Este es un texto azul';
    myParagraph.classList.add('p-other-color');
    // myParagraph.style.color = 'chocolate';
  }
});
