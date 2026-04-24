import hero from "./img/entrance-aesthetic.jpg";

export const createHeroContainer = () => {
    // hero container declaration
    const heroContainer = document.createElement("div")
    heroContainer.classList.add("hero-container")
    
    // hero-title 
    const heroTitle = document.createElement("div")
    heroTitle.classList.add("hero-title")
    heroContainer.appendChild(heroTitle)
    
    const heroH1 = document.createElement("h1")
    heroH1.textContent = "kura kura"
    heroTitle.appendChild(heroH1)
    
    const heroSubtitle = document.createElement("subtitle")
    heroSubtitle.textContent = "a japanese restaurant"
    heroTitle.appendChild(heroSubtitle)
    
    // hero-image
    const heroImage = document.createElement("img")
    heroImage.classList.add("hero-image")
    heroImage.src = hero
    heroContainer.appendChild(heroImage)

    //
    const style = document.createElement("style")
    style.textContent = `
        .hero-container {
            display: grid;
            grid-template-columns: 1fr 2fr;
            height: 100vh;
        }

        .hero-title {
            justify-self: center;
            align-self: center;
            text-align: center;
        }

        .hero-image {
            height: 100%;
        }
    `

    heroContainer.appendChild(style)

    return heroContainer
}