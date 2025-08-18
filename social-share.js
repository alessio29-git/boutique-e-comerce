// Système de partage sur les réseaux sociaux
class SocialShare {
  constructor() {
    this.init()
  }

  init() {
    this.addShareButtons()
    this.bindEvents()
  }

  addShareButtons() {
    const shareContainer = document.createElement("div")
    shareContainer.className = "social-share-container"
    shareContainer.innerHTML = `
            <div class="social-share">
                <span class="share-label">Partager :</span>
                <button class="share-btn facebook" data-platform="facebook">
                    <i class="fab fa-facebook-f"></i>
                </button>
                <button class="share-btn twitter" data-platform="twitter">
                    <i class="fab fa-twitter"></i>
                </button>
                <button class="share-btn pinterest" data-platform="pinterest">
                    <i class="fab fa-pinterest"></i>
                </button>
                <button class="share-btn whatsapp" data-platform="whatsapp">
                    <i class="fab fa-whatsapp"></i>
                </button>
                <button class="share-btn copy-link" data-platform="copy">
                    <i class="fas fa-link"></i>
                </button>
            </div>
        `

    // Ajouter aux pages produits
    const productDetails = document.querySelector(".product-details")
    if (productDetails) {
      productDetails.appendChild(shareContainer)
    }

    // Ajouter aux articles de blog
    const blogContent = document.querySelector(".blog-content")
    if (blogContent) {
      blogContent.appendChild(shareContainer)
    }
  }

  bindEvents() {
    document.addEventListener("click", (e) => {
      if (e.target.closest(".share-btn")) {
        const btn = e.target.closest(".share-btn")
        const platform = btn.dataset.platform
        this.share(platform)
      }
    })
  }

  share(platform) {
    const url = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(document.title)
    const description = encodeURIComponent(document.querySelector('meta[name="description"]')?.content || "")

    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`,
      whatsapp: `https://wa.me/?text=${title} ${url}`,
    }

    if (platform === "copy") {
      navigator.clipboard.writeText(window.location.href).then(() => {
        this.showNotification("Lien copié !")
      })
    } else if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400")
    }
  }

  showNotification(message) {
    const notification = document.createElement("div")
    notification.className = "share-notification"
    notification.textContent = message
    document.body.appendChild(notification)

    setTimeout(() => {
      notification.remove()
    }, 3000)
  }
}

// Initialiser le partage social
document.addEventListener("DOMContentLoaded", () => {
  new SocialShare()
})
