const apiKey = "dbe611f7b4654bc7972b8307c55a142a";

const newsContainer = document.getElementById("newsContainer");

window.onload = () => {
    fetchNews(`https://newsapi.org/v2/top-headlines?country=in&category=general&apiKey=${apiKey}`);
};

function fetchNews(url) {
    fetch(url)
        .then(res => res.json())
        .then(data => displayNews(data.articles))
        .catch(err => console.log(err));
}

function displayNews(articles) {
    newsContainer.innerHTML = "";

    if (!articles || articles.length === 0) {
        newsContainer.innerHTML = "<h3 style='text-align:center'>No news found</h3>";
        return;
    }

    articles.forEach(article => {
        const card = document.createElement("div");
        card.className = "news-card";

        card.innerHTML = `
            <img src="${article.urlToImage || 'https://via.placeholder.com/300'}"
                 style="width:100%;border-radius:10px;margin-bottom:10px;">
            <h3>${article.title}</h3>
            <p>${article.description || "No description available."}</p>
            <small>Source: ${article.source.name}</small><br><br>
            <a href="${article.url}" target="_blank">Read Full Article →</a>
        `;

        newsContainer.appendChild(card);
    });
}

function searchNews() {
    const query = document.getElementById("searchInput").value;
    fetchNews(`https://newsapi.org/v2/everything?q=${query}&apiKey=${apiKey}`);
}

function getCategoryNews(category) {
    fetchNews(`https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${apiKey}`);
}
