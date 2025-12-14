document.addEventListener('DOMContentLoaded', () => {
  const productsContainer = document.getElementById('products-container');

  fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(products => {
      products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const image = document.createElement('img');
        image.src = product.image;
        image.alt = product.title;

        const title = document.createElement('h3');
        title.textContent = product.title;

        const price = document.createElement('p');
        price.textContent = `$${product.price}`;

        const addButton = document.createElement('button');
        addButton.textContent = 'Add to Cart';
        addButton.addEventListener('click', () => {
          const event = new CustomEvent('addToCart', { detail: product });
          window.dispatchEvent(event);
        });

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(addButton);
        productsContainer.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Error fetching products:', error);
      productsContainer.innerHTML = '<p>Failed to load products. Please try again later.</p>';
    });
});
