document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("troubleshooting-search");
    const resultsText = document.getElementById("search-results");
    const categories = document.querySelectorAll(".troubleshooting-category");

    if (!searchInput || !resultsText) {
        return;
    }

    searchInput.addEventListener("input", function () {
        const searchTerm = searchInput.value.trim().toLowerCase();
        let totalMatches = 0;

        categories.forEach(function (category) {
            const articles = category.querySelectorAll(".card");
            let categoryMatches = 0;

            articles.forEach(function (article) {
                const title = article.querySelector("h3");

                if (!title) {
                    return;
                }

                const articleTitle = title.textContent.toLowerCase();
                const matches = articleTitle.includes(searchTerm);

                article.hidden = !matches;

                if (matches) {
                    categoryMatches++;
                    totalMatches++;
                }
            });

            if (searchTerm === "") {
                category.hidden = false;
                category.open = false;
            } else {
                category.hidden = categoryMatches === 0;
                category.open = categoryMatches > 0;
            }
        });

        if (searchTerm === "") {
            resultsText.textContent = "";
        } else if (totalMatches === 1) {
            resultsText.textContent = "1 article found";
        } else {
            resultsText.textContent = totalMatches + " articles found";
        }
    });
});