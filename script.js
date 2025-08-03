// Select the button and ul
const button = document.getElementById('add-btn');
const ul = document.querySelector('#item-list');

button.addEventListener('click', () => {
  // Create a new li element
  const newItem = document.createElement('li');

  // Get current number of <li>s to determine sequence
  const count = ul.children.length + 1;
  newItem.textContent = `Item ${count}`;

  // Apply styling based on whether count is odd or even
  if (count % 2 === 1) {
    newItem.style.color = 'blue';
    newItem.style.fontWeight = 'bold';
  } else {
    newItem.style.color = 'red';
    newItem.style.fontStyle = 'italic';
  }

  // Append the new li to the ul
  ul.appendChild(newItem);
});
