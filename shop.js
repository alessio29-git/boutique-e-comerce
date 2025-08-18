class Shop {
  constructor() {
    this.products = [
      { id: "1", name: "Carnet minimaliste", price: 12, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "2", name: "Bougie parfumée", price: 18, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "3", name: "Tote bag canvas", price: 15, category: "accessoires", image: "/placeholder-xbeqo.png" },
      { id: "4", name: "Plante déco", price: 22, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "5", name: "Agenda 2024", price: 16, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "6", name: "Mug céramique", price: 14, category: "lifestyle", image: "/placeholder-xbeqo.png" },
      { id: "7", name: "Coussin velours", price: 28, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "8", name: "Trousse cuir", price: 19, category: "accessoires", image: "/placeholder-xbeqo.png" },
      { id: "9", name: "Stylos gel", price: 8, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "10", name: "Diffuseur huiles", price: 32, category: "lifestyle", image: "/placeholder-xbeqo.png" },
      { id: "11", name: "Miroir rond", price: 24, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "12", name: "Sac bandoulière", price: 35, category: "accessoires", image: "/placeholder-xbeqo.png" },
      { id: "13", name: "Carnet ligné", price: 10, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "14", name: "Théière verre", price: 26, category: "lifestyle", image: "/placeholder-xbeqo.png" },
      { id: "15", name: "Cadre photo", price: 13, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "16", name: "Pochette tissu", price: 11, category: "accessoires", image: "/placeholder-xbeqo.png" },
      { id: "17", name: "Washi tape set", price: 9, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "18", name: "Bouteille inox", price: 21, category: "lifestyle", image: "/placeholder-xbeqo.png" },
      { id: "19", name: "Vase céramique", price: 29, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "20", name: "Porte-cartes", price: 17, category: "accessoires", image: "/placeholder-xbeqo.png" },
      { id: "21", name: "Bloc-notes", price: 7, category: "papeterie", image: "/placeholder-xbeqo.png" },
      { id: "22", name: "Tapis yoga", price: 38, category: "lifestyle", image: "/placeholder-xbeqo.png" },
      { id: "23", name: "Suspension macramé", price: 31, category: "deco", image: "/placeholder-xbeqo.png" },
      { id: "24", name: "Écharpe laine", price: 33, category: "accessoires", image: "/placeholder-xbeqo.png" },
    ]

    this.filteredProducts = [...this.products]
    this.currentView = "grid"
    this.currentPage = 1
    this.productsPerPage = 12

    this.init()
  }

  init() {
    this.initEventListeners()
    this.loadProducts()
    this.updateResultsCount()

    // Initialize Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }
  }

  initEventListeners() {
    // Filter checkboxes
    document.querySelectorAll('input[name="category"], input[name="price"]').forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        this.applyFilters()
      })
    })

    // Clear filters
    document.getElementById("clearFilters").addEventListener("click", () => {
      this.clearFilters()
    })

    // Sort dropdown
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      this.sortProducts(e.target.value)
    })

    // View toggle
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.toggleView(e.target.closest(".view-btn").dataset.view)
      })
    })

    // Search functionality
    const searchInput = document.getElementById("searchInput")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchProducts(e.target.value)
      })
    }
  }

  applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(
      (cb) => cb.value,
    )
    const selectedPrices = Array.from(document.querySelectorAll('input[name="price"]:checked')).map((cb) => cb.value)

    this.filteredProducts = this.products.filter((product) => {
      // Category filter
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category)

      // Price filter
      let priceMatch = selectedPrices.length === 0
      if (!priceMatch) {
        priceMatch = selectedPrices.some((range) => {
          switch (range) {
            case "0-15":
              return product.price < 15
            case "15-25":
              return product.price >= 15 && product.price < 25
            case "25-35":
              return product.price >= 25 && product.price < 35
            case "35+":
              return product.price >= 35
            default:
              return false
          }
        })
      }

      return categoryMatch && priceMatch
    })

    this.currentPage = 1
    this.loadProducts()
    this.updateResultsCount()
  }

  clearFilters() {
    document.querySelectorAll('input[name="category"], input[name="price"]').forEach((checkbox) => {
      checkbox.checked = false
    })

    this.filteredProducts = [...this.products]
    this.currentPage = 1
    this.loadProducts()
    this.updateResultsCount()
  }

  sortProducts(sortBy) {
    switch (sortBy) {
      case "price-low":
        this.filteredProducts.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        this.filteredProducts.sort((a, b) => b.price - a.price)
        break
      case "name":
        this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "newest":
      default:
        // Keep original order for newest
        break
    }

    this.loadProducts()
  }

  toggleView(view) {
    this.currentView = view

    // Update active button
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view)
    })

    // Update grid class
    const grid = document.getElementById("productsGrid")
    grid.className = view === "list" ? "products-list" : "products-grid"

    this.loadProducts()
  }

  searchProducts(query) {
    if (!query.trim()) {
      this.filteredProducts = [...this.products]
    } else {
      this.filteredProducts = this.products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase()),
      )
    }

    this.currentPage = 1
    this.loadProducts()
    this.updateResultsCount()
  }

  loadProducts() {
    const grid = document.getElementById("productsGrid")
    const startIndex = (this.currentPage - 1) * this.productsPerPage
    const endIndex = startIndex + this.productsPerPage
    const productsToShow = this.filteredProducts.slice(startIndex, endIndex)

    if (productsToShow.length === 0) {
      grid.innerHTML = '<div class="no-products">Aucun produit trouvé</div>'
      return
    }

    grid.innerHTML = productsToShow
      .map((product) => {
        if (this.currentView === "list") {
          return `
                    <div class="product-card list-view">
                        <div class="product-image">
                            <div class="product-bg" style="background-image: url('${product.image}')"></div>
                        </div>
                        <div class="product-content">
                            <h3>${product.name}</h3>
                            <p class="product-category">${this.getCategoryName(product.category)}</p>
                            <p class="product-price">${product.price}€</p>
                            <button class="btn btn-primary btn-sm" onclick="window.cart.addToCart(${JSON.stringify({ ...product, price: product.price + "€" }).replace(/"/g, "&quot;")})">
                                Ajouter au panier
                            </button>
                        </div>
                    </div>
                `
        } else {
          return `
                    <div class="product-card">
                        <div class="product-image">
                            <div class="product-bg" style="background-image: url('${product.image}')"></div>
                            <button class="add-to-cart" onclick="window.cart.addToCart(${JSON.stringify({ ...product, price: product.price + "€" }).replace(/"/g, "&quot;")})">
                                <i data-lucide="plus"></i>
                            </button>
                        </div>
                        <div class="product-content">
                            <h3>${product.name}</h3>
                            <p class="product-price">${product.price}€</p>
                        </div>
                    </div>
                `
        }
      })
      .join("")

    // Re-initialize Lucide icons for new content
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }
  }

  getCategoryName(category) {
    const categoryNames = {
      accessoires: "Accessoires",
      deco: "Déco",
      papeterie: "Papeterie",
      lifestyle: "Lifestyle",
    }
    return categoryNames[category] || category
  }

  updateResultsCount() {
    const count = this.filteredProducts.length
    document.getElementById("resultsCount").textContent = `${count} produit${count > 1 ? "s" : ""}`
  }
}

// Initialize shop when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new Shop()
})
