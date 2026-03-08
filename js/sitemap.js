document.addEventListener("DOMContentLoaded", () => {
    if (hoverNodes.length > 0) {
        hoverNodes[0].focus();
    }
});

const preview = document.getElementById("preview");
const previewImg = document.getElementById("preview-img");
const previewTitle = document.getElementById("preview-title");
const hoverNodes = document.querySelectorAll(".hover-node");
let currentFocusIndex = -1;

function showPreview(node, x, y) {
    const title = node.getAttribute("data-title");
    const image = node.getAttribute("data-image");
    
    previewTitle.textContent = title;
    previewImg.src = image;
    preview.style.display = "block";
    preview.style.opacity = "1";
    
    if (x && y) {
        preview.style.left = x + 15 + "px";
        preview.style.top = y + 15 + "px";
    }
}

function hidePreview() {
    preview.style.opacity = "0";
    setTimeout(() => preview.style.display = "none", 200);
}

hoverNodes.forEach((node, index) => {
    node.setAttribute('tabindex', '0');
    
    node.addEventListener("mouseenter", () => showPreview(node));
    node.addEventListener("mousemove", (e) => {
        preview.style.left = e.pageX + 15 + "px";
        preview.style.top = e.pageY + 15 + "px";
    });
    node.addEventListener("mouseleave", hidePreview);

    node.addEventListener("focus", (e) => {
        const rect = node.getBoundingClientRect();
        const x = rect.left + window.scrollX + rect.width/2;
        const y = rect.bottom + window.scrollY;
        
        showPreview(node, x, y);
        currentFocusIndex = index;
    });
    node.addEventListener("blur", hidePreview);
});

document.addEventListener("keydown", (e) => {
    if (currentFocusIndex < 0) return;
    
    let nextIndex = currentFocusIndex;
    
    switch (e.key) {
        case "ArrowRight":
            nextIndex = (currentFocusIndex + 1) % hoverNodes.length;
            break;
        case "ArrowLeft":
            nextIndex = (currentFocusIndex - 1 + hoverNodes.length) % hoverNodes.length;
            break;
        case "Enter":
            hoverNodes[currentFocusIndex].click();
            break;
        default:
            return;
    }
    
    if (nextIndex !== currentFocusIndex) {
        hoverNodes[nextIndex].focus();
        e.preventDefault();
    }
});