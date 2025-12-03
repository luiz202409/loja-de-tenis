document.addEventListener('DOMContentLoaded', () => {

    const PRODUCTS_DATA = [
        { id: "p0001", name: "NIKE Air Max Classic", images: ["img/tenis-nike-1-a.jpg","img/tenis-nike-1-b.jpg","img/tenis-nike-1-c.jpg"], price: 79.99, category: "NIKE" },
        { id: "p0002", name: "NIKE Air Max Classic 2", images: ["img/tenis-nike-2-a.jpg","img/tenis-nike-2-b.jpg"], price: 79.99, category: "NIKE" },
        { id: "p003", name: "NIKE Runner Flyknit", images: ["img/tenis-nike-3-a.jpg","img/tenis-nike-3-b.jpg"], price: 79.99, category: "NIKE" },
        { id: "p004", name: "NIKE Court Vision", images: ["img/tenis-nike-4-a.jpg","img/tenis-nike-4-b.jpg"], price: 79.99, category: "NIKE" },
        { id: "p005", name: "NIKE Jordan Retro", images: ["img/tenis-nike-5-a.jpg","img/tenis-nike-5-b.jpg"], price: 79.99, category: "NIKE" },
        { id: "p0009", name: "FILA Básico", images: ["img/tenis-fila-3-a.jpg","img/tenis-fila-3-b.jpg"], price: 79.99, category: "FILA" },
        { id: "p0012", name: "FILA Street Style", images: ["img/tenis-fila-4-a.jpg","img/tenis-fila-4-b.jpg"], price: 79.99, category: "FILA" },
        { id: "p0016", name: "FILA Disruptor Branco", images: ["img/tenis-fila-5-a.jpg"], price: 79.99, category: "FILA" },
        { id: "p0020", name: "FILA Comfort Plus", images: ["img/tenis-fila-6-a.jpg"], price: 79.99, category: "FILA" },
        { id: "p0027", name: "FILA Low Top", images: ["img/tenis-fila-9-a.jpg"], price: 79.99, category: "FILA" },
        { id: "p0013", name: "ADIDAS Neo Essential", images: ["img/tenis-adidas-3-a.jpg"], price: 79.99, category: "ADIDAS" },
        { id: "p0017", name: "ADIDAS Grand Court", images: ["img/tenis-adidas-4-a.jpg","img/tenis-adidas-4-c.jpg"], price: 79.99, category: "ADIDAS" },
        { id: "p0006", name: "SPEED RACE Black", images: ["img/tenis-speed-1-a.jpg"], price: 79.99, category: "SPEED" },
        { id: "p0010", name: "SPEED Casual Light", images: ["img/tenis-speed-3-a.jpg"], price: 79.99, category: "SPEED" },
        { id: "p0014", name: "SPEED Trail Pro", images: ["img/tenis-speed-4-a.jpg"], price: 79.99, category: "SPEED" },
        { id: "p0018", name: "SPEED Urban Low", images: ["img/tenis-speed-5-a.jpg"], price: 79.99, category: "SPEED" },
        { id: "p0022", name: "SPEED LightWeight", images: ["img/tenis-speed-6-a.jpg","img/tenis-speed-6-c.jpg"], price: 79.99, category: "SPEED" },
        { id: "p0028", name: "SPEED Black Edition", images: ["img/tenis-speed-7-a.jpg","img/tenis-speed-7-b.jpg"], price: 79.99, category: "SPEED" }
    ];

    const productListContainer = document.getElementById('product-list');
    const searchInput = document.getElementById('searchInput');
    const cartCount = document.getElementById('cart-count');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function updateCartCount() {
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    function generateCards(products){
        productListContainer.innerHTML = '';
        products.forEach(product => {
            const col = document.createElement('div');
            col.className = 'col-6 col-md-3 mb-3';
            col.innerHTML = `
                <div class="card product-card">
                    <img src="${product.images[0]}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text small">${product.category}</p>
                        <p class="card-text fw-bold">R$ ${product.price.toFixed(2)}</p>
                        <button class="btn btn-sm btn-success w-100 add-cart-btn">Adicionar</button>
                    </div>
                </div>
            `;

            col.querySelector('.product-card').addEventListener('click', (e)=>{
                if(!e.target.classList.contains('add-cart-btn')) openProductModal(product);
            });
            col.querySelector('.add-cart-btn').addEventListener('click', (e)=>{
                e.stopPropagation();
                addToCart(product, 40);
            });

            productListContainer.appendChild(col);
        });
    }

    function openProductModal(product){
        const modalTitle = document.getElementById('modal-title');
        const modalCarouselInner = document.getElementById('modal-carousel-inner');
        const modalDescription = document.getElementById('modal-description');
        const modalPrice = document.getElementById('modal-price');
        const sizeSelect = document.getElementById('sizeSelect');

        modalTitle.textContent = product.name;
        modalDescription.textContent = product.category;
        modalPrice.textContent = `R$ ${product.price.toFixed(2)}`;

        modalCarouselInner.innerHTML = '';
        product.images.forEach((img, index) => {
            const div = document.createElement('div');
            div.className = index === 0 ? 'carousel-item active' : 'carousel-item';
            div.innerHTML = `<img src="${img}" class="d-block w-100 modal-img-style">`;
            modalCarouselInner.appendChild(div);
        });

        const modal = new bootstrap.Modal(document.getElementById('productModal'));
        modal.show();

        const addBtn = document.getElementById('addToCartBtn');
        addBtn.onclick = () => {
            addToCart(product, sizeSelect.value);
            modal.hide();
        };
    }

    function addToCart(product, size){
        const existingItem = cart.find(item => item.id === product.id && item.size === size);
        if(existingItem){
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                size: size,
                quantity: 1
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        animateToCart(product.images[0]);
    }

    function animateToCart(imgSrc){
        const img = document.createElement('img');
        img.src = imgSrc;
        img.style.position = 'fixed';
        img.style.width = '100px';
        img.style.height = '100px';
        img.style.top = '50%';
        img.style.left = '50%';
        img.style.transform = 'translate(-50%, -50%)';
        img.style.transition = 'all 0.8s ease-in-out';
        img.style.zIndex = 1000;
        document.body.appendChild(img);

        const cartIcon = cartCount.getBoundingClientRect();
        setTimeout(() => {
            img.style.top = cartIcon.top + 'px';
            img.style.left = cartIcon.left + 'px';
            img.style.width = '20px';
            img.style.height = '20px';
            img.style.opacity = 0;
        }, 10);

        setTimeout(() => {
            document.body.removeChild(img);
        }, 900);
    }

    function filterProducts(){
        const query = searchInput.value.toLowerCase();
        const filtered = PRODUCTS_DATA.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        generateCards(filtered);
    }

    searchInput.addEventListener('input', filterProducts);

    generateCards(PRODUCTS_DATA);
    updateCartCount();

    // Splash Screen
    const splash = document.getElementById('splash-screen');
    setTimeout(() => {
        splash.style.animation = 'fadeOutSplash 1s forwards';
    }, 3000);

    setTimeout(() => {
        splash.style.display = 'none';
    }, 4000);

});



















































