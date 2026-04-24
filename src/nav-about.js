import image from "./img/about-image.jpg"

export const createAboutContainer = () => {
    const aboutContainer = document.createElement("div")
    aboutContainer.classList.add("about-container")
    
    const aboutImage = document.createElement("img")
    aboutImage.src = image
    aboutContainer.appendChild(aboutImage)

    aboutContainer.appendChild(document.createElement("br"))

    const paragraph = document.createElement("p")
    paragraph.textContent = "My best friend's favourite restaurant, we joke about going here all the time. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin lacinia porttitor purus sed ultrices. Pellentesque scelerisque rutrum urna. Morbi varius augue justo, id ornare mi tempus id. Donec efficitur sem ac lacus dictum luctus. Duis dapibus dui ac consectetur fermentum. Etiam dignissim velit sit amet odio vestibulum, eget viverra leo facilisis. Curabitur vehicula, magna et bibendum pretium, odio leo viverra sem, sed tristique magna ante sit amet nulla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Aenean id vehicula libero. Quisque at bibendum ligula. Integer eget dictum nibh, pretium egestas lorem. Nunc tincidunt tortor ac velit volutpat aliquet."
    aboutContainer.appendChild(paragraph)

    const style = document.createElement("style")
    style.textContent = `
        .about-container {
        margin: auto;
        height: 400px;
        width: 800px;
    }
    `
    aboutContainer.appendChild(style)

    return aboutContainer
} 