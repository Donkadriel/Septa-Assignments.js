document.addEventListener("DOMContentLoaded", () => {



    // middle-body-left
    fetch("data.json")
    .then(res => res.json())
    .then(data => {

        // This is the main container where all sections will go
        const mainContainer = document.getElementById("all-sections");

        // Loop through each section
        data.sections.forEach(section => {

            // Create a wrapper for the section
            const sectionWrapper = document.createElement("section");
            sectionWrapper.classList.add("featured");

            // Create the section title
            const title = document.createElement("h2");
            title.innerText = section.sectionTitle;

            // Create the grid container
            const grid = document.createElement("div");
            grid.classList.add("display-grid");

            // Loop through articles in this section
            section.articles.forEach(article => {

                // Create each article card
                const card = document.createElement("div");
                card.classList.add("article-card");

                card.innerHTML = `
                    <img src="${article.image}">
                    <h3>${article.heading}</h3>
                    <p>${article.paragraph}</p>

                    <div class="button2">
                        ${article.buttons.map(btn => `<span>${btn}</span>`).join("")}
                    </div>

                    <div class="name">
                        <p>${article.author}</p>
                        <p>${article.date}</p>
                    </div>
                `;

                // Add card to this section's grid
                grid.appendChild(card);
            });

            // Add title + grid to section wrapper
            sectionWrapper.appendChild(title);
            sectionWrapper.appendChild(grid);

            // Add this whole section to the main container
            mainContainer.appendChild(sectionWrapper);
        });

    });

    
      

    // middle-body-right

    // Load the JSON file
    fetch("data.json")
        .then(res => res.json())
        .then(data => {

            // Get the container in HTML
            const sidebarContainer = document.getElementById("sidebar-container");

            // ---------------------------
            // LOOP THROUGH ALL CATEGORY BLOCKS
            // ---------------------------

            data.sidebar.categories.forEach(section => {

                // Create wrapper for each category block
                const categoryDiv = document.createElement("div");
                categoryDiv.classList.add("categories");

                // Add the title
                categoryDiv.innerHTML = `<h3>${section.title}</h3>`;

                // Create the tags container
                const tagsDiv = document.createElement("div");
                tagsDiv.classList.add("tags");

                // Loop items and add them as spans
                section.items.forEach(item => {
                    const span = document.createElement("span");
                    span.textContent = item;
                    tagsDiv.appendChild(span);
                });

                // Add tags into category block
                categoryDiv.appendChild(tagsDiv);

                // Add the whole category block to sidebar
                sidebarContainer.appendChild(categoryDiv);
            });




            // ---------------------------
            // JOIN SECTION
            // ---------------------------

            const joinData = data.sidebar.join;

            const joinDiv = document.createElement("div");
            joinDiv.classList.add("join");

            joinDiv.innerHTML = `
                <h3>${joinData.title}</h3>
                <p>${joinData.text}</p>
                <button>${joinData.button}</button>
            `;

            sidebarContainer.appendChild(joinDiv);

        })
        .catch(err => console.error("Error loading JSON:", err));

});
