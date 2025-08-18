class OrderConfirmation {
  constructor() {
    this.orderData = JSON.parse(localStorage.getItem("lastOrder"))
    this.init()
  }

  init() {
    if (!this.orderData) {
      // Redirect to home if no order data
      window.location.href = "index.html"
      return
    }

    this.displayOrderDetails()

    // Initialize Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }
  }

  displayOrderDetails() {
    // Order number and basic info
    document.getElementById("orderNumber").textContent = `#${this.orderData.orderNumber}`
    document.getElementById("orderDate").textContent = this.orderData.date
    document.getElementById("orderTotal").textContent = `${this.orderData.totals.total.toFixed(2)}€`

    // Payment method
    const paymentMethods = {
      card: "Carte bancaire",
      bancontact: "Bancontact",
      paypal: "PayPal",
    }
    document.getElementById("paymentMethod").textContent = paymentMethods[this.orderData.payment.method]

    // Shipping method
    const shippingMethods = {
      standard: "Livraison standard",
      express: "Livraison express",
      pickup: "Point relais",
    }

    const deliveryTimes = {
      standard: "3-5 jours ouvrés",
      express: "1-2 jours ouvrés",
      pickup: "2-4 jours ouvrés",
    }

    document.getElementById("shippingMethod").textContent = shippingMethods[this.orderData.shipping.method]
    document.getElementById("estimatedDelivery").textContent = deliveryTimes[this.orderData.shipping.method]

    // Shipping address
    const address = this.orderData.customer.address
    document.getElementById("shippingAddress").innerHTML = `
            <p><strong>${this.orderData.customer.firstName} ${this.orderData.customer.lastName}</strong></p>
            <p>${address.street}</p>
            <p>${address.postalCode} ${address.city}</p>
            <p>${this.getCountryName(address.country)}</p>
        `
  }

  getCountryName(countryCode) {
    const countries = {
      BE: "Belgique",
      FR: "France",
      NL: "Pays-Bas",
      DE: "Allemagne",
    }
    return countries[countryCode] || countryCode
  }
}

// Initialize confirmation when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new OrderConfirmation()
})
