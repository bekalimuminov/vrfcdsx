let form = document.getElementById('form');
let title = document.getElementById('title');
let description = document.getElementById('description');
let img_url = document.getElementById('img_url');
let category = document.getElementById('category');
let condition = document.getElementById('condition');
let submit = document.getElementById('submit');
let empty = document.getElementById('empty');


empty.style.display = 'grid';
empty.style.gridTemplateColumns = 'repeat(auto-fit, minmax(250px, 1fr))';
empty.style.gap = '20px';
empty.style.padding = '20px';
empty.style.justifyItems = 'center';
empty.style.background = '#f9f9f9';

form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSubmit();
});

async function formSubmit() {
    try {
        let data = {
            title: title.value,
            description: description.value,
            img_url: img_url.value,
            category: category.value,
            condition: condition.value
        };
        let card = document.createElement('div');
        card.style.border = '1px solid #ccc';
        card.style.padding = '10px';
        card.style.margin = '10px 0';
        card.style.borderRadius = '10px';
        card.style.width = '250px';
        card.style.boxShadow = '0 0 5px rgba(0,0,0,0.1)';

        card.innerHTML = `
            <img src="${data.img_url}" alt="${data.title}" width="100%">
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <p><strong>Category:</strong> ${data.category}</p>
            <p><strong>Condition:</strong> ${data.condition}</p>
        `;
        empty.appendChild(card);
        let res = await fetch("https://effective-mobile.duckdns.org/api/docs/", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        let response = await res.json();
        console.log("Server javobi:", response);

        form = "";
    } catch (err) {
        console.log(err);
    }
}