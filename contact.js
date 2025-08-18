class ContactForm {
  constructor() {
    this.init()
  }

  init() {
    this.initEventListeners()

    // Initialize Lucide icons
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons()
    }
  }

  initEventListeners() {
    const form = document.getElementById("contactForm")
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault()
        this.handleSubmit(e)
      })
    }

    // Form validation
    const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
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
    const form = document.getElementById("contactForm")
    const requiredFields = form.querySelectorAll("input[required], select[required], textarea[required]")
    let isValid = true

    requiredFields.forEach((field) => {
      if (!this.validateField(field)) {
        isValid = false
      }
    })

    return isValid
  }

  handleSubmit(e) {
    if (!this.validateForm()) {
      this.showNotification("Veuillez remplir tous les champs obligatoires", "error")
      return
    }

    const form = e.target
    const formData = new FormData(form)
    const submitBtn = form.querySelector('button[type="submit"]')

    // Show loading state
    const originalText = submitBtn.textContent
    submitBtn.textContent = "Envoi en cours..."
    submitBtn.disabled = true

    // Simulate form submission
    setTimeout(() => {
      this.showNotification("Message envoyé avec succès ! Nous vous répondrons sous 24h.")
      form.reset()

      // Reset button
      submitBtn.textContent = originalText
      submitBtn.disabled = false
    }, 2000)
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

// Initialize contact form when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ContactForm()
})
