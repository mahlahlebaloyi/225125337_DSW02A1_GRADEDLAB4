document.addEventListener("DOMContentLoaded", function () {
    const pics = document.getElementById("pics");
    const favorites = document.getElementById("favorites");
    const actions = document.getElementById("actions");

    //Create message area
    const message = document.createElement("p");
    document.body.insertBefore(message, actions);

    //Create counter
    const counter = document.createElement("p");
    document.body.insertBefore(counter, actions);

    let selectionCount = 0;

    //store original order
    const originalImages = Array.from(pics.querySelectorAll("img"));

    //Style all the images
    originalImages.forEach((img, index) => {
        img.style.width = "115px";
        img.style.height = "110px";
        img.title = img.alt;
        img.dataset.index = index;
    });

    updateCounter();

    //Add click event to all images
    document.querySelectorAll("img.mandela").forEach(img => {
        img.addEventListener("click", function () {

            //ignore heading image
            if (img.parentElement.tagName === "H1") return;

            //move to favorites
            if (img.parentElement.id === "pics") {
                favorites.appendChild(img);
                img.style.border = "3px solid green";

                selectionCount++;

                addAction(`Moved ${img.src} to favorites`);

                message.innerText = `Image ${parseInt(img.dataset.index) + 1} selected as favorite number ${selectionCount}`;

                if (selectionCount === 6) {
                    message.innerText = "All images have been selected!";
                }

            } else if (img.parentElement.id === "favorites") {
                //rvert back to original order
                img.style.border = "";

                const originalIndex = parseInt(img.dataset.index);

                let inserted = false;
                const currentPics = Array.from(pics.children);

                for (let i = 0; i < currentPics.length; i++) {
                    if (parseInt(currentPics[i].dataset.index) > originalIndex) {
                        pics.insertBefore(img, currentPics[i]);
                        inserted = true;
                        break;
                    }
                }

                if (!inserted) {
                    pics.appendChild(img);
                }

                selectionCount--;

                addAction(`Reverted ${img.src} back to the main list`);
            }

            updateCounter();
        });
    });

    //d bullet to actions list
    function addAction(text) {
        const li = document.createElement("li");
        li.innerText = text;
        actions.appendChild(li);
    }

    //update counter
    function updateCounter() {
        counter.innerText = `Remaining images: ${6 - selectionCount}`;
    }
});