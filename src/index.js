import "./styles.css";
import { createHeroContainer } from "./nav-home.js";
import { createAboutContainer } from "./nav-about.js";
import { createMenuContainer } from "./nav-menu.js";


//const content container
const contentContainer = document.querySelector(".content")

//default content container
contentContainer.appendChild(createHeroContainer())

// body container dec and event listener click events
const navContainer = document.querySelector("nav")
navContainer.addEventListener("click", (e) => {
    const id = e.target.id
    if (id == "nav-menu") {
        contentContainer.replaceChildren()
        contentContainer.appendChild(createMenuContainer())
    }
    if (id == "nav-about") {
        contentContainer.replaceChildren()
        contentContainer.appendChild(createAboutContainer())
    }
    if (id == "nav-home") {
        contentContainer.replaceChildren()
        contentContainer.appendChild(createHeroContainer())
    }
})



// const menuContainer = createMenuContainer()
// contentContainer.appendChild(menuContainer)

// const aboutContainer = createAboutContainer()
// contentContainer.appendChild(aboutContainer)

// const heroContainer = createHeroContainer()
// contentContainer.appendChild(heroContainer)
