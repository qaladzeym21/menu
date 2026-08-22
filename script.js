const menuData = [
    // --- خواردنی سەرەکی (Main) ---
    {
        id: 1,
        name: "کەباب شیشی کوردی",
        desc: "گۆشتی بەرخی تازە بە بەهاراتی کوردی، لەگەڵ نانی گەرم و تەماتەی برژاو",
        price: "13,000 IQD",
        category: "main",
        badge: "پڕفرۆشترین",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "قۆزی بەرخ لەسەر برنج",
        desc: "گۆشتی نەرمی بەرخی کوڵاو لەگەڵ برنجی کوردی، شلە و بامیە",
        price: "16,000 IQD",
        category: "main",
        badge: "تایبەت",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "یاپراخی گەڵامێو (دۆلمە)",
        desc: "یاپراخی خاوەنی تامی ترش و خۆش بە گۆشتی کوڵاو و بەهاراتی تایبەت",
        price: "11,000 IQD",
        category: "main",
        badge: "پڕفرۆشترین",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "شیش طاووق",
        desc: "سنگی مریشکی ماریناتکراو لەسەر خەڵوز بە سۆسی سێرەوە",
        price: "9,000 IQD",
        category: "main",
        badge: null,
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "بریانی گۆشت",
        desc: "برنجی بۆندار بە بەهاراتی هیندی و کوردی لەگەڵ پارچە گۆشتی بەرخ",
        price: "12,000 IQD",
        category: "main",
        badge: null,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "پەراسووی برژاو (کەس نەنناس)",
        desc: "پەراسووی بەرخی برژاو لەسەر ڕەژوو بە تامی تایبەتی چێشتخانە",
        price: "18,000 IQD",
        category: "main",
        badge: "تایبەت",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "مریشکی بێ ئێسک (گریل)",
        desc: "نیوە مریشکی برژاو لەگەڵ سەوزەواتی برژاو و فینگەری گەرم",
        price: "10,000 IQD",
        category: "main",
        badge: null,
        image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "باچە (کەلەپچە)",
        desc: "کەلەپچەی ڕەسەنی کوردی بە تامی نەریتی و زۆر پاکوخاوێن",
        price: "15,000 IQD",
        category: "main",
        badge: null,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop"
    },

    // --- پێشخواردن و شلە (Appetizer) ---
    {
        id: 9,
        name: "شۆربای نۆک",
        desc: "شۆربای بەتامی گەرم بە ئاوی گۆشت و بەهارات",
        price: "3,000 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop"
    },
    {
        id: 10,
        name: "حومس بە طحینە",
        desc: "نۆکی هاڕراو بە زەیتی زەیتوون و سۆسی تەحین",
        price: "3,500 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&auto=format&fit=crop"
    },
    {
        id: 11,
        name: "بابا غەنووج",
        desc: "باینجانی برژاو بە زەیتی زەیتوون و هەنارەوە",
        price: "4,000 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&auto=format&fit=crop"
    },
    {
        id: 12,
        name: "زەڵاتەی فەتۆش",
        desc: "سەوزەواتی تازە بە نانی برژاو و سۆسی هەنار",
        price: "3,500 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop"
    },
    {
        id: 13,
        name: "شلەی بامیە",
        desc: "شلەی بامیەی ڕەسەن بە ئاوی گۆشت و سیری بەتام",
        price: "3,000 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&auto=format&fit=crop"
    },
    {
        id: 14,
        name: "شلەی نیسک",
        desc: "شۆربا و شلەی نیسكی گەرم بۆ پێش خواردن",
        price: "2,500 IQD",
        category: "appetizer",
        badge: null,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop"
    },

    // --- خواردنەوەکان (Drink) ---
    {
        id: 15,
        name: "دۆی مەشکەی کوردی",
        desc: "دۆی ڕەسەنی کوردی بە سەهۆڵ و نەعنای تازە",
        price: "1,500 IQD",
        category: "drink",
        badge: "پڕفرۆشترین",
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400&auto=format&fit=crop"
    },
    {
        id: 16,
        name: "چای خەڵوز",
        desc: "چای دۆشاو و خەست لەسەر ڕەژوو",
        price: "1,000 IQD",
        category: "drink",
        badge: null,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop"
    },
    {
        id: 17,
        name: "ئاوی هەناری سروشتی",
        desc: "شەربەتی هەناری تەڕ و تازە بەبێ شەکر",
        price: "3,000 IQD",
        category: "drink",
        badge: null,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&auto=format&fit=crop"
    },
    {
        id: 18,
        name: "ئاوی پڕتەقاڵی فرێش",
        desc: "ئاوی پڕتەقاڵی گۆشراوی تازە",
        price: "3,000 IQD",
        category: "drink",
        badge: null,
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&auto=format&fit=crop"
    },
    {
        id: 19,
        name: "پێپسی / سڤن ئەپ",
        desc: "خواردنەوە گازییەکان بە ساردی",
        price: "1,000 IQD",
        category: "drink",
        badge: null,
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&auto=format&fit=crop"
    },

    // --- شیرینی (Dessert) ---
    {
        id: 20,
        name: "باقلاوەی بەستەنی",
        desc: "باقلاوەی گەرمی شوانی بە بەستەنی سەرەکەیەوە",
        price: "4,500 IQD",
        category: "dessert",
        badge: "تایبەت",
        image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&auto=format&fit=crop"
    },
    {
        id: 21,
        name: "کونافە بە پەنیری گەرم",
        desc: "کونافەی نابولسی بە پەنیری تواوە و شیلەی گەرم",
        price: "5,000 IQD",
        category: "dessert",
        badge: "پڕفرۆشترین",
        image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=400&auto=format&fit=crop"
    },
    {
        id: 22,
        name: "گەزۆی سلێمانی",
        desc: "شیرینی گەزۆی سەرسوڕهێنەری ڕەسەن بە فستقەوە",
        price: "3,500 IQD",
        category: "dessert",
        badge: null,
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&auto=format&fit=crop"
    },
    {
        id: 23,
        name: "شیربرنج بە دارچینی",
        desc: "شیربرنجی ساردی بەتام بە دارچینی و فستق",
        price: "2,500 IQD",
        category: "dessert",
        badge: null,
        image: "https://images.unsplash.com/photo-1517427294546-5aa121f68e8a?w=400&auto=format&fit=crop"
    },
    {
        id: 24,
        name: "میوەی وەرزشی",
        desc: "قاشە میوەی تازەی وەرز (شوتی، کاڵەک، هەنار، سێو)",
        price: "4,000 IQD",
        category: "dessert",
        badge: null,
        image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&auto=format&fit=crop"
    }
];

let currentCategory = 'all';

// رەندەرکردنی مینیو
function renderMenu(items) {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = `<p style="text-align:center; grid-column: 1/-1; color: var(--text-muted); padding: 20px;">هیچ خواردنێک نەدۆزرایەوە.</p>`;
        return;
    }

    items.forEach(item => {
        const badgeHTML = item.badge ? `<span class="badge">${item.badge}</span>` : '';
        
        const cardHTML = `
            <div class="menu-card">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    ${badgeHTML}
                </div>
                <div class="card-content">
                    <div>
                        <h3 class="card-title">${item.name}</h3>
                        <p class="card-desc">${item.desc}</p>
                    </div>
                    <div class="card-footer">
                        <span class="price">${item.price}</span>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHTML;
    });
}

// فلتەرکردنی بەشەکان
function filterMenu(category, element) {
    currentCategory = category;
    
    const buttons = document.querySelectorAll('.cat-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');

    applyFilters();
}

// گەڕان
function searchMenu() {
    applyFilters();
}

// جێبەجێکردنی هاوبەشی فلتەر و گەڕان
function applyFilters() {
    const searchValue = document.getElementById('searchInput').value.toLowerCase();

    const filtered = menuData.filter(item => {
        const matchesCategory = (currentCategory === 'all') || (item.category === currentCategory);
        const matchesSearch = item.name.toLowerCase().includes(searchValue) || item.desc.toLowerCase().includes(searchValue);
        return matchesCategory && matchesSearch;
    });

    renderMenu(filtered);
}

// دەستپێکردن
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(menuData);
});