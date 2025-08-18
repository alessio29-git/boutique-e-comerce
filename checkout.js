class Checkout {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("cart")) || []
    this.shippingCosts = {
      standard: 0,
      express: 5,
      pickup: 2,
    }
    this.init()
  }

  init() {
    this.loadOrderSummary()
    this.initEventListeners()
    this.initFormValidation()

    // Initialize Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }
  }

  initEventListeners() {
    // Form submission
    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.processOrder()
    })

    // Shipping method change
    document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        this.updateShippingCost()
      })
    })

    // Payment method change
    document.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        this.toggleCardDetails()
      })
    })

    // Promo code
    document.getElementById("applyPromo").addEventListener("click", () => {
      this.applyPromoCode()
    })

    // Card number formatting
    document.getElementById("cardNumber").addEventListener("input", (e) => {
      this.formatCardNumber(e.target)
    })

    // Expiry date formatting
    document.getElementById("expiryDate").addEventListener("input", (e) => {
      this.formatExpiryDate(e.target)
    })
  }

  loadOrderSummary() {
    const summaryItems = document.getElementById("summaryItems")
    const subtotalEl = document.getElementById("subtotal")

    if (this.cart.length === 0) {
      summaryItems.innerHTML = '<p class="empty-summary">Aucun article dans le panier</p>'
      return
    }

    // Render items
    summaryItems.innerHTML = this.cart
      .map(
        (item) => `
            <div class="summary-item">
                <div class="item-image" style="background-image: url('/placeholder-xbeqo.png')"></div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Quantité: ${item.quantity}</p>
                </div>
                <div class="item-price">${(Number.parseFloat(item.price.replace("€", "")) * item.quantity).toFixed(2)}€</div>
            </div>
        `,
      )
      .join("")

    // Calculate subtotal
    const subtotal = this.cart.reduce((total, item) => {
      return total + Number.parseFloat(item.price.replace("€", "")) * item.quantity
    }, 0)

    subtotalEl.textContent = `${subtotal.toFixed(2)}€`
    this.updateTotal()
  }

  updateShippingCost() {
    const selectedShipping = document.querySelector('input[name="shipping"]:checked').value
    const shippingCostEl = document.getElementById("shippingCost")
    const cost = this.shippingCosts[selectedShipping]

    shippingCostEl.textContent = cost === 0 ? "Gratuite" : `${cost}€`
    this.updateTotal()
  }

  updateTotal() {
    const subtotal = this.cart.reduce((total, item) => {
      return total + Number.parseFloat(item.price.replace("€", "")) * item.quantity
    }, 0)

    const selectedShipping = document.querySelector('input[name="shipping"]:checked')?.value || "standard"
    const shippingCost = this.shippingCosts[selectedShipping]

    const total = subtotal + shippingCost
    document.getElementById("finalTotal").textContent = `${total.toFixed(2)}€`
  }

  toggleCardDetails() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value
    const cardDetails = document.getElementById("cardDetails")

    if (selectedPayment === "card") {
      cardDetails.style.display = "block"
      this.setCardFieldsRequired(true)
    } else {
      cardDetails.style.display = "none"
      this.setCardFieldsRequired(false)
    }
  }

  setCardFieldsRequired(required) {
    const cardFields = ["cardNumber", "expiryDate", "cvv", "cardName"]
    cardFields.forEach((fieldId) => {
      const field = document.getElementById(fieldId)
      if (field) {
        field.required = required
      }
    })
  }

  formatCardNumber(input) {
    const value = input.value.replace(/\s/g, "").replace(/[^0-9]/gi, "")
    const formattedValue = value.match(/.{1,4}/g)?.join(" ") || value
    input.value = formattedValue
  }

  formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.substring(0, 2) + "/" + value.substring(2, 4)
    }
    input.value = value
  }

  applyPromoCode() {
    const promoCode = document.getElementById("promoCode").value.trim()

    // Mock promo codes
    const validCodes = {
      WELCOME10: 0.1,
      STUDENT15: 0.15,
      FIRST20: 0.2,
    }

    if (validCodes[promoCode.toUpperCase()]) {
      const discount = validCodes[promoCode.toUpperCase()]
      this.showNotification(`Code promo appliqué ! ${discount * 100}% de réduction`)
      // Apply discount logic here
    } else {
      this.showNotification("Code promo invalide", "error")
    }
  }

  initFormValidation() {
    const form = document.getElementById("checkoutForm")
    const inputs = form.querySelectorAll("input[required], select[required]")

    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        this.validateField(input)
      })
    })
  }

  validateField(field) {
    const isValid = field.checkValidity()
    const formGroup = field.closest(".form-group")

    if (formGroup) {
      formGroup.classList.toggle("error", !isValid)
    }

    return isValid
  }

  validateForm() {
    const form = document.getElementById("checkoutForm")
    const requiredFields = form.querySelectorAll("input[required], select[required]")
    let isValid = true

    requiredFields.forEach((field) => {
      if (!this.validateField(field)) {
        isValid = false
      }
    })

    return isValid
  }

  processOrder() {
    if (!this.validateForm()) {
      this.showNotification("Veuillez remplir tous les champs obligatoires", "error")
      return
    }

    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]')
    const originalText = submitBtn.textContent
    submitBtn.textContent = "Traitement..."
    submitBtn.disabled = true

    // Simulate API call
    setTimeout(() => {
      // Save order data
      const orderData = this.collectOrderData()
      localStorage.setItem("lastOrder", JSON.stringify(orderData))

      // Clear cart
      localStorage.removeItem("cart")

      // Redirect to confirmation
      window.location.href = "confirmation.html"
    }, 2000)
  }

  collectOrderData() {
    const form = document.getElementById("checkoutForm")
    const formData = new FormData(form)

    const subtotal = this.cart.reduce((total, item) => {
      return total + Number.parseFloat(item.price.replace("€", "")) * item.quantity
    }, 0)

    const selectedShipping = document.querySelector('input[name="shipping"]:checked').value
    const shippingCost = this.shippingCosts[selectedShipping]

    return {
      orderNumber: "BQ-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 1000)).padStart(3, "0"),
      date: new Date().toLocaleDateString("fr-FR"),
      items: this.cart,
      customer: {
        email: formData.get("email"),
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        phone: formData.get("phone"),
        address: {
          street: formData.get("address"),
          city: formData.get("city"),
          postalCode: formData.get("postalCode"),
          country: formData.get("country"),
        },
      },
      shipping: {
        method: selectedShipping,
        cost: shippingCost,
      },
      payment: {
        method: formData.get("payment"),
      },
      totals: {
        subtotal: subtotal,
        shipping: shippingCost,
        total: subtotal + shippingCost,
      },
    }
  }

  showNotification(message, type = "success") {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.textContent = message

    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            color: white;
            background-color: ${type === "error" ? "#dc2626" : "#16a34a"};
            box-shadow: var(--shadow-lg);
            z-index: 1001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.transform = "translateX(0)"
    }, 100)

    setTimeout(() => {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 300)
    }, 3000)
  }
}

// Initialize checkout when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new Checkout()
})
