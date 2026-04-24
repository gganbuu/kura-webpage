import nigiri from "./img/nigiri.jpg"

export const createMenuContainer = () => {
    const menuContainer = document.createElement("div")
    const style = document.createElement("style")
    menuContainer.classList.add("menu-container")

    style.textContent = `
        .menu-container {
            display: flex;
            flex-wrap: wrap;
            align-content: flex-start;
            margin: auto;
            height: 800px;
            width: 1000px;
            background-color: rgb(156, 99, 54);
        }

        .menu-card {
            height: 200px;
            width: 200px;
        }
        
    `;

    for (let i=0; i<18; i++) {
        const card = createMenuCard()
        menuContainer.appendChild(card)
    }
    
    menuContainer.appendChild(style);
    return menuContainer
}

const createMenuCard = () => {
    const menuCard = document.createElement("div")
    menuCard.classList.add("menu-card")
    
    const img = document.createElement("img")
    img.src = nigiri
    menuCard.appendChild(img)

    return menuCard
}

