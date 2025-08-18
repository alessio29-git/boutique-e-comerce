// Cart functionality
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem("cart")) || []
    this.updateCartCount()
    this.bindEvents()
    this.debouncedSave = debounce(() => this.saveCart(), 300)
  }

  addToCart(product) {
    const existingItem = this.items.find((item) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      this.items.push({ ...product, quantity: 1 })
    }

    this.updateCartCount()
    this.updateCartDisplay()
    this.debouncedSave()
    this.showNotification(`${product.name} ajouté au panier`)
  }

  removeFromCart(productId) {
    const itemIndex = this.items.findIndex((item) => item.id === productId)
    if (itemIndex > -1) {
      const item = this.items[itemIndex]
      this.items.splice(itemIndex, 1)
      this.updateCartCount()
      this.updateCartDisplay()
      this.debouncedSave()
      this.showNotification(`${item.name} retiré du panier`)
    }
  }

  updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeFromCart(productId)
      return
    }

    const item = this.items.find((item) => item.id === productId)
    if (item) {
      item.quantity = newQuantity
      this.updateCartCount()
      this.updateCartDisplay()
      this.debouncedSave()
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => {
      const price = Number.parseFloat(item.price.replace("€", ""))
      return total + price * item.quantity
    }, 0)
  }

  updateCartCount() {
    const cartCount = document.getElementById("cartCount")
    if (cartCount) {
      const totalItems = this.items.reduce((total, item) => total + item.quantity, 0)
      cartCount.textContent = totalItems
      cartCount.style.display = totalItems > 0 ? "flex" : "none"
    }
  }

  updateCartDisplay() {
    const cartContent = document.getElementById("cartContent")
    const cartTotal = document.getElementById("cartTotal")
    const cartFooter = document.getElementById("cartFooter")

    if (!cartContent) return

    if (this.items.length === 0) {
      cartContent.innerHTML = '<p class="empty-cart">Votre panier est vide</p>'
      cartFooter.style.display = "none"
      return
    }

    // Use DocumentFragment for better performance
    const fragment = document.createDocumentFragment()

    this.items.forEach((item) => {
      const cartItemElement = this.createCartItemElement(item)
      fragment.appendChild(cartItemElement)
    })

    cartContent.innerHTML = ""
    cartContent.appendChild(fragment)

    cartTotal.textContent = `${this.getTotal().toFixed(2)}€`
    cartFooter.style.display = "block"
  }

  createCartItemElement(item) {
    const div = document.createElement("div")
    div.className = "cart-item"
    div.innerHTML = `
      <div class="cart-item-image">
        <img src="${ImageOptimizer.getOptimizedImageUrl("/placeholder-xbeqo.png", 60)}" 
             alt="${item.name}" loading="lazy" width="60" height="60">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price}</div>
        <div class="cart-item-controls">
          <button class="quantity-btn" data-action="decrease" data-id="${item.id}">
            <i data-lucide="minus"></i>
          </button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" data-action="increase" data-id="${item.id}">
            <i data-lucide="plus"></i>
          </button>
          <button class="remove-item" data-action="remove" data-id="${item.id}">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `

    // Add event listeners using event delegation
    div.addEventListener("click", this.handleCartItemClick.bind(this))

    return div
  }

  handleCartItemClick(event) {
    const button = event.target.closest("button")
    if (!button) return

    const action = button.dataset.action
    const id = button.dataset.id
    const item = this.items.find((item) => item.id === id)

    if (!item) return

    switch (action) {
      case "increase":
        this.updateQuantity(id, item.quantity + 1)
        break
      case "decrease":
        this.updateQuantity(id, item.quantity - 1)
        break
      case "remove":
        this.removeFromCart(id)
        break
    }
  }

  bindEvents() {
    const cartBtn = document.getElementById("cartBtn")
    const closeCart = document.getElementById("closeCart")
    const overlay = document.getElementById("overlay")

    if (cartBtn) {
      cartBtn.addEventListener("click", () => this.toggleCart())
    }

    if (closeCart) {
      closeCart.addEventListener("click", () => this.closeCart())
    }

    if (overlay) {
      overlay.addEventListener("click", () => this.closeCart())
    }
  }

  toggleCart() {
    const cartSidebar = document.getElementById("cartSidebar")
    const overlay = document.getElementById("overlay")

    if (cartSidebar && overlay) {
      cartSidebar.classList.toggle("open")
      overlay.classList.toggle("active")

      // Prevent body scroll when cart is open
      document.body.style.overflow = cartSidebar.classList.contains("open") ? "hidden" : ""
    }
  }

  closeCart() {
    const cartSidebar = document.getElementById("cartSidebar")
    const overlay = document.getElementById("overlay")

    if (cartSidebar && overlay) {
      cartSidebar.classList.remove("open")
      overlay.classList.remove("active")
      document.body.style.overflow = ""
    }
  }

  showNotification(message) {
    // Remove existing notifications to prevent spam
    const existingNotifications = document.querySelectorAll(".notification")
    existingNotifications.forEach((notification) => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    })

    const notification = document.createElement("div")
    notification.className = "notification"
    notification.innerHTML = `
      <div class="notification-content">
        <i data-lucide="check-circle"></i>
        <span>${message}</span>
      </div>
    `

    document.body.appendChild(notification)

    // Use requestAnimationFrame for smoother animations
    requestAnimationFrame(() => {
      notification.style.transform = "translateX(0)"
    })

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => {
        if (notification.parentNode) {
          document.body.removeChild(notification)
        }
      }, 300)
    }, 3000)
  }

  saveCart() {
    try {
      localStorage.setItem("cart", JSON.stringify(this.items))
    } catch (error) {
      console.warn("Could not save cart to localStorage:", error)
    }
  }

  loadNewProducts() {
    const products = [
      { id: "1", name: "Carnet minimaliste", price: "12€", image: "/placeholder-xbeqo.png" },
      { id: "2", name: "Bougie parfumée", price: "18€", image: "/placeholder-xbeqo.png" },
      { id: "3", name: "Tote bag canvas", price: "15€", image: "/placeholder-xbeqo.png" },
      { id: "4", name: "Plante déco", price: "22€", image: "/placeholder-xbeqo.png" },
    ]

    const grid = document.getElementById("newProductsGrid")
    if (grid) {
      const fragment = document.createDocumentFragment()

      products.forEach((product) => {
        const productElement = this.createProductElement(product)
        fragment.appendChild(productElement)
      })

      grid.appendChild(fragment)
    }
  }

  createProductElement(product) {
    const div = document.createElement("div")
    div.className = "product-card"
    div.innerHTML = `
      <div class="product-image">
        <picture>
          <source data-srcset="${ImageOptimizer.getOptimizedImageUrl(product.image, 300)}" type="image/webp">
          <img class="product-bg lazy-load" 
               data-src="${product.image}" 
               alt="${product.name}"
               loading="lazy"
               width="300" 
               height="300">
        </picture>
        <button class="add-to-cart" data-product='${JSON.stringify(product).replace(/"/g, "&quot;")}' onclick="event.stopPropagation(); window.cart.addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})">
          <i data-lucide="plus"></i>
        </button>
      </div>
      <div class="product-content">
        <h3>${product.name}</h3>
        <p class="product-price">${product.price}</p>
      </div>
    `

    return div
  }
}

// Search functionality
class EnhancedSearch {
  constructor() {
    this.initEventListeners()
  }

  initEventListeners() {
    const searchInput = document.getElementById("searchInput")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.handleSearch(e.target.value)
      })

      searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          this.performSearch(e.target.value)
        }
      })
    }
  }

  handleSearch(query) {
    // Debounce search
    clearTimeout(this.searchTimeout)
    this.searchTimeout = setTimeout(() => {
      if (query.length > 2) {
        this.showSearchSuggestions(query)
      } else {
        this.hideSearchSuggestions()
      }
    }, 300)
  }

  showSearchSuggestions(query) {
    // Mock search suggestions
    const suggestions = ["Carnet minimaliste", "Bougie parfumée", "Tote bag canvas", "Plante déco"].filter((item) =>
      item.toLowerCase().includes(query.toLowerCase()),
    )

    // Implementation would show dropdown with suggestions
    console.log("Search suggestions:", suggestions)
  }

  hideSearchSuggestions() {
    // Hide suggestions dropdown
  }

  performSearch(query) {
    window.location.href = `shop.html?search=${encodeURIComponent(query)}`
  }
}

class MobileMenu {
  constructor() {
    this.isOpen = false
    this.initEventListeners()
  }

  initEventListeners() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn")
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", () => {
        this.toggleMobileMenu()
      })
    }

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (this.isOpen && !e.target.closest(".mobile-menu") && !e.target.closest(".mobile-nav")) {
        this.closeMobileMenu()
      }
    })

    // Handle window resize
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && this.isOpen) {
        this.closeMobileMenu()
      }
    })
  }

  toggleMobileMenu() {
    if (this.isOpen) {
      this.closeMobileMenu()
    } else {
      this.openMobileMenu()
    }
  }

  openMobileMenu() {
    this.isOpen = true
    this.createMobileNav()
    document.body.style.overflow = "hidden"
  }

  closeMobileMenu() {
    this.isOpen = false
    const mobileNav = document.querySelector(".mobile-nav")
    if (mobileNav) {
      mobileNav.remove()
    }
    document.body.style.overflow = ""
  }

  createMobileNav() {
    const mobileNav = document.createElement("div")
    mobileNav.className = "mobile-nav"
    mobileNav.innerHTML = `
            <div class="mobile-nav-overlay"></div>
            <div class="mobile-nav-content">
                <div class="mobile-nav-header">
                    <span class="mobile-nav-title">Menu</span>
                    <button class="mobile-nav-close">
                        <i data-lucide="x"></i>
                    </button>
                </div>
                <nav class="mobile-nav-links">
                    <a href="index.html" class="mobile-nav-link">Accueil</a>
                    <a href="shop.html" class="mobile-nav-link">Boutique</a>
                    <a href="about.html" class="mobile-nav-link">À propos</a>
                    <a href="contact.html" class="mobile-nav-link">Contact</a>
                </nav>
                <div class="mobile-nav-search">
                    <input type="text" placeholder="Rechercher..." class="mobile-search-input">
                    <button class="mobile-search-btn">
                        <i data-lucide="search"></i>
                    </button>
                </div>
            </div>
        `

    // Add styles
    mobileNav.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: 1001;
            display: flex;
        `

    const overlay = mobileNav.querySelector(".mobile-nav-overlay")
    overlay.style.cssText = `
            flex: 1;
            background: rgba(0, 0, 0, 0.5);
        `

    const content = mobileNav.querySelector(".mobile-nav-content")
    content.style.cssText = `
            width: 280px;
            background: white;
            height: 100%;
            display: flex;
            flex-direction: column;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
        `

    const header = mobileNav.querySelector(".mobile-nav-header")
    header.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            border-bottom: 1px solid var(--border-color);
        `

    const links = mobileNav.querySelector(".mobile-nav-links")
    links.style.cssText = `
            flex: 1;
            padding: 1rem 0;
        `

    const linkElements = mobileNav.querySelectorAll(".mobile-nav-link")
    linkElements.forEach((link) => {
      link.style.cssText = `
                display: block;
                padding: 1rem;
                color: var(--text-primary);
                text-decoration: none;
                font-weight: 500;
                border-bottom: 1px solid var(--border-color);
                transition: background-color 0.2s;
            `
      link.addEventListener("click", () => {
        this.closeMobileMenu()
      })
    })

    const search = mobileNav.querySelector(".mobile-nav-search")
    search.style.cssText = `
            padding: 1rem;
            border-top: 1px solid var(--border-color);
            display: flex;
            gap: 0.5rem;
        `

    // Event listeners
    overlay.addEventListener("click", () => {
      this.closeMobileMenu()
    })

    mobileNav.querySelector(".mobile-nav-close").addEventListener("click", () => {
      this.closeMobileMenu()
    })

    document.body.appendChild(mobileNav)

    // Initialize Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }

    // Animate in
    setTimeout(() => {
      content.style.transform = "translateX(0)"
    }, 10)
  }
}

class ProductPage {
  constructor() {
    if (window.location.pathname.includes("product.html")) {
      this.initProductPage()
    }
  }

  initProductPage() {
    this.currentProduct = this.getProductFromUrl()
    this.selectedColor = "beige"
    this.quantity = 1

    this.loadProductData()
    this.initEventListeners()
  }

  getProductFromUrl() {
    const urlParams = new URLSearchParams(window.location.search)
    const productId = urlParams.get("id") || "1"

    // Mock product data
    const products = {
      1: {
        id: "1",
        name: "Carnet minimaliste",
        price: "12€",
        image: "public/placeholder-xbeqo.png",
        description: "Carnet parfait pour tes notes quotidiennes",
      },
      2: {
        id: "2",
        name: "Bougie parfumée",
        price: "18€",
        image: "public/placeholder-xbeqo.png",
        description: "Bougie aux senteurs relaxantes",
      },
      3: {
        id: "3",
        name: "Tote bag canvas",
        price: "15€",
        image: "public/placeholder-xbeqo.png",
        description: "Sac en toile résistant et stylé",
      },
      4: {
        id: "4",
        name: "Plante déco",
        price: "22€",
        image: "public/placeholder-xbeqo.png",
        description: "Petite plante pour décorer ton espace",
      },
    }

    return products[productId] || products["1"]
  }

  loadProductData() {
    document.getElementById("productName").textContent = this.currentProduct.name
    document.getElementById("productPrice").textContent = this.currentProduct.price
    document.getElementById("productBreadcrumb").textContent = this.currentProduct.name
    document.getElementById("mainProductImage").src = ImageOptimizer.getOptimizedImageUrl(
      this.currentProduct.image,
      600,
    )
  }

  initEventListeners() {
    // Color selection
    document.querySelectorAll(".color-option").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".color-option").forEach((b) => b.classList.remove("active"))
        e.target.classList.add("active")
        this.selectedColor = e.target.dataset.color
      })
    })

    // Quantity controls
    document.querySelectorAll(".quantity-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const isIncrease = e.target.textContent === "+"
        const quantityEl = document.getElementById("quantity")
        let newQuantity = Number.parseInt(quantityEl.textContent)

        if (isIncrease) {
          newQuantity++
        } else if (newQuantity > 1) {
          newQuantity--
        }

        quantityEl.textContent = newQuantity
        this.quantity = newQuantity
      })
    })

    // Add to cart
    document.querySelector(".btn-primary").addEventListener("click", () => {
      const productToAdd = {
        ...this.currentProduct,
        color: this.selectedColor,
        quantity: this.quantity,
      }
      window.cart.addToCart(productToAdd)
    })

    // Tab functionality
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const tabName = e.target.textContent.toLowerCase().includes("description")
          ? "description"
          : e.target.textContent.toLowerCase().includes("avis")
            ? "reviews"
            : "shipping"
        this.showTab(tabName)
      })
    })
  }

  showTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"))
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"))

    document.querySelector(`[onclick="showTab('${tabName}')"]`).classList.add("active")
    document.getElementById(tabName).classList.add("active")
  }
}

class ShopPage {
  constructor() {
    if (window.location.pathname.includes("shop.html")) {
      this.initShopPage()
    }
  }

  initShopPage() {
    this.products = this.getAllProducts()
    this.filteredProducts = [...this.products]
    this.currentCategory = "all"
    this.currentSort = "name"

    this.loadProducts()
    this.initEventListeners()
    this.handleUrlParams()
  }

  getAllProducts() {
    return [
      {
        id: "1",
        name: "Carnet minimaliste",
        price: "12€",
        category: "papeterie",
        image: "public/placeholder-xbeqo.png",
      },
      { id: "2", name: "Bougie parfumée", price: "18€", category: "deco", image: "public/placeholder-xbeqo.png" },
      {
        id: "3",
        name: "Tote bag canvas",
        price: "15€",
        category: "accessoires",
        image: "public/placeholder-xbeqo.png",
      },
      { id: "4", name: "Plante déco", price: "22€", category: "deco", image: "public/placeholder-xbeqo.png" },
      { id: "5", name: "Agenda 2024", price: "16€", category: "papeterie", image: "public/placeholder-xbeqo.png" },
      { id: "6", name: "Mug céramique", price: "14€", category: "lifestyle", image: "public/placeholder-xbeqo.png" },
      { id: "7", name: "Coussin déco", price: "25€", category: "deco", image: "public/placeholder-xbeqo.png" },
      { id: "8", name: "Trousse canvas", price: "11€", category: "accessoires", image: "public/placeholder-xbeqo.png" },
    ]
  }

  handleUrlParams() {
    const urlParams = new URLSearchParams(window.location.search)
    const category = urlParams.get("category")
    const search = urlParams.get("search")

    if (category) {
      this.filterByCategory(category)
    }

    if (search) {
      this.searchProducts(search)
    }
  }

  initEventListeners() {
    // Category filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const category = e.target.dataset.category
        this.filterByCategory(category)
      })
    })

    // Sort dropdown
    const sortSelect = document.getElementById("sortSelect")
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        this.sortProducts(e.target.value)
      })
    }

    // Search
    const searchInput = document.getElementById("shopSearch")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchProducts(e.target.value)
      })
    }
  }

  filterByCategory(category) {
    this.currentCategory = category

    if (category === "all") {
      this.filteredProducts = [...this.products]
    } else {
      this.filteredProducts = this.products.filter((product) => product.category === category)
    }

    this.loadProducts()
    this.updateActiveFilter(category)
  }

  searchProducts(query) {
    if (!query) {
      this.filteredProducts = [...this.products]
    } else {
      this.filteredProducts = this.products.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase()),
      )
    }

    this.loadProducts()
  }

  sortProducts(sortBy) {
    this.currentSort = sortBy

    this.filteredProducts.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return Number.parseFloat(a.price.replace("€", "")) - Number.parseFloat(b.price.replace("€", ""))
        case "price-high":
          return Number.parseFloat(b.price.replace("€", "")) - Number.parseFloat(a.price.replace("€", ""))
        case "name":
        default:
          return a.name.localeCompare(b.name)
      }
    })

    this.loadProducts()
  }

  updateActiveFilter(category) {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.classList.remove("active")
      if (btn.dataset.category === category) {
        btn.classList.add("active")
      }
    })
  }

  loadProducts() {
    const productsGrid = document.getElementById("productsGrid")
    if (!productsGrid) return

    productsGrid.innerHTML = this.filteredProducts
      .map(
        (product) => `
      <div class="product-card" onclick="viewProduct('${product.id}')">
        <div class="product-image">
          <img src="${ImageOptimizer.getOptimizedImageUrl(product.image, 300)}" alt="${product.name}">
          <button class="quick-add-btn" onclick="event.stopPropagation(); window.cart.addToCart(${JSON.stringify(product).replace(/"/g, "&quot;")})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
        <div class="product-content">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${product.price}</p>
        </div>
      </div>
    `,
      )
      .join("")
  }
}

function viewProduct(productId) {
  window.location.href = `product.html?id=${productId}`
}

function goToCheckout() {
  if (window.cart.items.length === 0) {
    window.cart.showNotification("Votre panier est vide")
    return
  }
  window.location.href = "checkout.html"
}

function changeMainImage(src) {
  document.getElementById("mainProductImage").src = src
}

function changeQuantity(delta) {
  const quantityEl = document.getElementById("quantity")
  let newQuantity = Number.parseInt(quantityEl.textContent) + delta
  if (newQuantity < 1) newQuantity = 1
  quantityEl.textContent = newQuantity
}

function showTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.remove("active"))
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"))

  event.target.classList.add("active")
  document.getElementById(tabName).classList.add("active")
}

function addToCart() {
  if (window.productPage) {
    const productToAdd = {
      ...window.productPage.currentProduct,
      color: window.productPage.selectedColor,
      quantity: window.productPage.quantity,
    }
    window.cart.addToCart(productToAdd)
  }
}

function toggleCart() {
  window.cart.toggleCart()
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  window.lucide = window.lucide || {}
  window.lucide.createIcons = window.lucide.createIcons || (() => {})

  // Initialize app components
  window.productPage = new ProductPage()
  window.shopPage = new ShopPage()
  window.search = new EnhancedSearch()

  let touchStartY = 0
  let touchEndY = 0

  document.addEventListener("touchstart", (e) => {
    touchStartY = e.changedTouches[0].screenY
  })

  document.addEventListener("touchend", (e) => {
    touchEndY = e.changedTouches[0].screenY
    handleSwipe()
  })

  function handleSwipe() {
    const swipeThreshold = 50
    const diff = touchStartY - touchEndY

    // Swipe up to close cart if it's open
    if (diff > swipeThreshold) {
      const cartSidebar = document.getElementById("cartSidebar")
      if (cartSidebar && cartSidebar.classList.contains("open")) {
        window.cart.closeCart()
      }
    }
  }
})

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.querySelectorAll(".category-card, .product-card").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Performance optimizations
const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Lazy loading implementation
class LazyLoader {
  constructor() {
    this.imageObserver = null
    this.init()
  }

  init() {
    if ("IntersectionObserver" in window) {
      this.imageObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target
              this.loadImage(img)
              observer.unobserve(img)
            }
          })
        },
        {
          rootMargin: "50px 0px",
          threshold: 0.01,
        },
      )

      this.observeImages()
    } else {
      // Fallback for older browsers
      this.loadAllImages()
    }
  }

  observeImages() {
    const lazyImages = document.querySelectorAll(".lazy-load")
    lazyImages.forEach((img) => this.imageObserver.observe(img))
  }

  loadImage(element) {
    const src = element.dataset.src
    const srcset = element.dataset.srcset

    if (srcset) {
      element.srcset = srcset
    }
    if (src) {
      if (element.tagName === "IMG") {
        element.src = src
      } else {
        element.style.backgroundImage = `url(${src})`
      }
    }

    element.classList.add("loaded")
  }

  loadAllImages() {
    const lazyImages = document.querySelectorAll(".lazy-load")
    lazyImages.forEach((img) => this.loadImage(img))
  }
}

// Image compression and optimization
class ImageOptimizer {
  static getOptimizedImageUrl(originalUrl, width = null, quality = 80) {
    // Convert to WebP if supported
    const supportsWebP = this.supportsWebP()
    let optimizedUrl = originalUrl

    if (supportsWebP && !originalUrl.includes(".webp")) {
      optimizedUrl = originalUrl.replace(/\.(jpg|jpeg|png)$/i, ".webp")
    }

    // Add size and quality parameters if needed
    if (width || quality !== 80) {
      const separator = optimizedUrl.includes("?") ? "&" : "?"
      const params = []
      if (width) params.push(`w=${width}`)
      if (quality !== 80) params.push(`q=${quality}`)
      optimizedUrl += separator + params.join("&")
    }

    return optimizedUrl
  }

  static supportsWebP() {
    if (typeof this._supportsWebP !== "undefined") {
      return this._supportsWebP
    }

    const canvas = document.createElement("canvas")
    canvas.width = 1
    canvas.height = 1
    this._supportsWebP = canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0
    return this._supportsWebP
  }
}

// Enhanced PerformanceMonitor class with performance optimizations
class PerformanceMonitor {
  constructor() {
    this.metrics = {}
    this.init()
  }

  init() {
    if ("performance" in window) {
      this.measurePageLoad()
      this.measureResourceTiming()
      this.measureUserTiming()
    }
  }

  measurePageLoad() {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType("navigation")[0]
        this.metrics.pageLoad = {
          domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
          loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
          firstPaint: this.getFirstPaint(),
          firstContentfulPaint: this.getFirstContentfulPaint(),
        }

        this.reportMetrics()
      }, 0)
    })
  }

  measureResourceTiming() {
    const resources = performance.getEntriesByType("resource")
    this.metrics.resources = resources.map((resource) => ({
      name: resource.name,
      duration: resource.duration,
      size: resource.transferSize,
    }))
  }

  measureUserTiming() {
    // Custom timing marks
    performance.mark("cart-init-start")
    // ... cart initialization code ...
    performance.mark("cart-init-end")
    performance.measure("cart-init", "cart-init-start", "cart-init-end")
  }

  getFirstPaint() {
    const paintEntries = performance.getEntriesByType("paint")
    const firstPaint = paintEntries.find((entry) => entry.name === "first-paint")
    return firstPaint ? firstPaint.startTime : null
  }

  getFirstContentfulPaint() {
    const paintEntries = performance.getEntriesByType("paint")
    const fcp = paintEntries.find((entry) => entry.name === "first-contentful-paint")
    return fcp ? fcp.startTime : null
  }

  reportMetrics() {
    // Send metrics to analytics service
    console.log("Performance Metrics:", this.metrics)
  }
}

// Initialize performance monitoring
const performanceMonitor = new PerformanceMonitor()

// Initialize lazy loading
const lazyLoader = new LazyLoader()

// Initialize cart
window.cart = new Cart()

const throttledScrollHandler = debounce(() => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const header = document.querySelector(".header")

  // Hide header on scroll down, show on scroll up (mobile only)
  if (window.innerWidth < 768) {
    if (scrollTop > 100) {
      header.style.transform = "translateY(-100%)"
    } else {
      header.style.transform = "translateY(0)"
    }
  }
}, 16) // ~60fps

window.addEventListener("scroll", throttledScrollHandler, { passive: true })

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration)
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError)
      })
  })
}
