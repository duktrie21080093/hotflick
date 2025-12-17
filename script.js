// --- QUẢN LÝ DỮ LIỆU (DATABASE GIẢ LẬP) ---
function getProducts() {
    const data = localStorage.getItem('products');
    return data ? JSON.parse(data) : [];
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

// Khởi tạo data mẫu nếu chưa có
if (!localStorage.getItem('products')) {
    const initialProducts = [
       // --- NIKE (Lifestyle & Sport) ---
        { id: 1, name: "Nike Air Jordan 1 High", brand: "Nike", price: 4500000, purpose: "Lifestyle", trendScore: 98, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80" },
        { id: 2, name: "Nike Air Force 1 '07", brand: "Nike", price: 2900000, purpose: "Lifestyle", trendScore: 95, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80" },
        { id: 3, name: "Nike Pegasus 40", brand: "Nike", price: 3200000, purpose: "Chạy bộ", trendScore: 88, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },
        { id: 4, name: "Nike Metcon 9", brand: "Nike", price: 3800000, purpose: "Gym", trendScore: 85, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80" },
        { id: 5, name: "Nike Dunk Low Panda", brand: "Nike", price: 3500000, purpose: "Lifestyle", trendScore: 99, image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQB6wbwAl7se4B6HiY9HIhvxM2lpxe53I9k3cs1AmvK07JOcUDzYpsaKPtqUBmLSlPvgO4BB-vIrD8BtWQrmYKIXisIiv8_BB9REyS1ZLw_A6hcHJE" },
        { id: 6, name: "Nike Zoom Fly 5", brand: "Nike", price: 4100000, purpose: "Chạy bộ", trendScore: 78, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=500&q=80" },
        { id: 7, name: "Nike Air Max 97", brand: "Nike", price: 4300000, purpose: "Lifestyle", trendScore: 90, image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQB-txNBgA4tgV0MsqkJukk9XfXuqNo39DiLazlATnu-GUu2MUIwCmbfPUWxunn-7U7zk5jqj-a4QWFwOJPunJI05Dvop3SsyDsQolsq5nZMvyQ2vo" },
        { id: 8, name: "Nike Vaporfly 3", brand: "Nike", price: 6500000, purpose: "Chạy bộ", trendScore: 92, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBFCmtNnDvlELLtx1Dd737iQxXhGNZG7pl4HdXMs1Rb9pQnUiZ-hRQ_G-tkL0P" },
        { id: 9, name: "Nike Blazer Mid 77", brand: "Nike", price: 2500000, purpose: "Lifestyle", trendScore: 82, image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=500&q=80" },
        { id: 10, name: "Nike Romaleos 4", brand: "Nike", price: 5200000, purpose: "Gym", trendScore: 70, image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=500&q=80" },

        // --- ADIDAS ---
        { id: 11, name: "Adidas Ultraboost Light", brand: "Adidas", price: 4500000, purpose: "Chạy bộ", trendScore: 94, image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTJzD1rsVl5ghUaM1NFj2G0_IJHGKWotO8z5OfUWMw43Uhxwzhmd30Xm3HH8h36" },
        { id: 12, name: "Adidas Superstar", brand: "Adidas", price: 2400000, purpose: "Lifestyle", trendScore: 89, image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/5643ea9848e94c1da869fd176bd19128_faec/Giay_Superstar_II_trang_IH8659_db01_00_standard.tiff.jpg" },
        { id: 13, name: "Adidas Stan Smith", brand: "Adidas", price: 2300000, purpose: "Lifestyle", trendScore: 85, image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/69721f2e7c934d909168a80e00818569_9366/Giay_Stan_Smith_trang_M20324_01_standard.jpg" },
        { id: 14, name: "Adidas Forum Low", brand: "Adidas", price: 2600000, purpose: "Lifestyle", trendScore: 91, image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcT5SBSO3wMDtwR0p11MjJZ26iEffAfykgbIWl1msqawQc7c2drSKywillFzhs4H2P6sXFhPp85sLro67HjPnE4CRAJCVgnqVqRdrSOZxpmT-9LwWNU" },
        { id: 15, name: "Adidas Yeezy 350 V2", brand: "Adidas", price: 7500000, purpose: "Lifestyle", trendScore: 97, image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=500&q=80" },
        { id: 16, name: "Adidas Dropset 2", brand: "Adidas", price: 3300000, purpose: "Gym", trendScore: 76, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80" },
        { id: 17, name: "Adidas Adizero Pro 3", brand: "Adidas", price: 5800000, purpose: "Chạy bộ", trendScore: 93, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80" },
        { id: 18, name: "Adidas Samba OG", brand: "Adidas", price: 2800000, purpose: "Lifestyle", trendScore: 100, image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/3bbecbdf584e40398446a8bf0117cf62_9366/Giay_Samba_OG_trang_B75806_01_00_standard.jpg" },

        // --- PUMA ---
        { id: 19, name: "Puma LaMelo Ball MB.03", brand: "Puma", price: 3900000, purpose: "Gym", trendScore: 92, image: "https://images.unsplash.com/photo-1628253747716-0c4f5c90fdda?auto=format&fit=crop&w=500&q=80" },
        { id: 20, name: "Puma Suede Classic", brand: "Puma", price: 1900000, purpose: "Lifestyle", trendScore: 75, image: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?auto=format&fit=crop&w=500&q=80" },
        { id: 21, name: "Puma Velocity Nitro 2", brand: "Puma", price: 2800000, purpose: "Chạy bộ", trendScore: 80, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80" },

        // --- NEW BALANCE & KHÁC ---
        { id: 22, name: "New Balance 550", brand: "New Balance", price: 3600000, purpose: "Lifestyle", trendScore: 96, image: "https://saigonsneaker.com/wp-content/uploads/2022/07/bb550pb1_nb_02_i-430x430.webp" },
        { id: 23, name: "New Balance 9060", brand: "New Balance", price: 4200000, purpose: "Lifestyle", trendScore: 94, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80" },
        { id: 24, name: "New Balance 1080v13", brand: "New Balance", price: 4100000, purpose: "Chạy bộ", trendScore: 87, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOkCRjo1mCrHlklyXmtawxdDQ95OiOtzhemg&s" },
        { id: 25, name: "Asics Gel-Kayano 30", brand: "Asics", price: 4300000, purpose: "Chạy bộ", trendScore: 89, image: "https://images.unsplash.com/photo-1616124619460-ff4ed8f4683c?auto=format&fit=crop&w=500&q=80" },
        { id: 26, name: "Asics Novablast 4", brand: "Asics", price: 3600000, purpose: "Chạy bộ", trendScore: 91, image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=500&q=80" },
        { id: 27, name: "Converse Chuck 70 High", brand: "Converse", price: 2100000, purpose: "Lifestyle", trendScore: 84, image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=500&q=80" },
        { id: 28, name: "Vans Old Skool", brand: "Vans", price: 1700000, purpose: "Lifestyle", trendScore: 83, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=80" },
        { id: 29, name: "Reebok Nano X3", brand: "Reebok", price: 3100000, purpose: "Gym", trendScore: 77, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80" },
        { id: 30, name: "Hoka Clifton 9", brand: "Hoka", price: 3900000, purpose: "Chạy bộ", trendScore: 93, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=500&q=80" }
    ];
    saveProducts(initialProducts);
}

let cart = [];
try {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
} catch (e) {
    cart = [];
}

// ==========================================
// 2. CÁC HÀM TIỆN ÍCH CHUNG & GIỎ HÀNG
// ==========================================

function formatPrice(price) {
    return price ? price.toLocaleString('vi-VN') + ' VNĐ' : '0 VNĐ';
}

function updateCartCount() {
    const countSpan = document.getElementById('cart-count');
    if (countSpan) countSpan.innerText = cart.length;
}

// Thêm vào giỏ
window.addToCart = function(id, size = null) {
    const products = getProducts();
    const product = products.find(p => p.id == id);
    
    if (product) {
        const cartItem = { 
            ...product, 
            selectedSize: size || 40 
        };
        
        cart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        const msg = size ? `Đã thêm: ${product.name} (Size ${size})` : `Đã thêm: ${product.name}`;
        alert(msg);
    }
}

// Xóa khỏi giỏ
window.removeFromCart = function(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    window.renderCart(); 
}

// Hiển thị giỏ hàng
window.renderCart = function() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px'>Giỏ hàng đang trống.</p>";
        document.getElementById('cart-total').innerText = "0";
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map((item, index) => {
        if (!item) return ''; 
        total += item.price;
        return `
            <div class="cart-item">
                <img src="${item.image}" width="60" style="border-radius:5px; margin-right:15px">
                <div style="flex:1">
                    <h4>${item.name}</h4>
                    <p style="font-size: 0.9rem; color: #666;">Size: <b>${item.selectedSize || 'Tiêu chuẩn'}</b></p>
                    <p style="color: var(--primary-color); font-weight:bold;">${formatPrice(item.price)}</p>
                </div>
                <button onclick="removeFromCart(${index})" style="background:crimson; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">Xóa</button>
            </div>
        `;
    }).join('');
    
    const totalSpan = document.getElementById('cart-total');
    if(totalSpan) totalSpan.innerText = total.toLocaleString();
}

// ==========================================
// 3. LOGIC CHO TRANG CHỦ (INDEX.HTML)
// ==========================================

// SỬA LỖI Ở ĐÂY: Logic này chạy khi KHÔNG PHẢI trang admin và KHÔNG PHẢI trang chi tiết
const isDetailPage = window.location.pathname.includes('product-detail.html');
const isAdminPage = window.location.pathname.includes('admin.html');

if (!isDetailPage && !isAdminPage) {

    // --- A. CHUYỂN ĐỔI TAB ---
    window.showSection = function(sectionId) {
        document.querySelectorAll('section').forEach(sec => {
            sec.classList.remove('active-section');
            sec.classList.add('hidden-section');
        });
        
        const target = document.getElementById(sectionId);
        if(target) {
            target.classList.remove('hidden-section');
            target.classList.add('active-section');
        }
        
        window.scrollTo(0,0);
        
        if(sectionId === 'home') renderTrending();
        if(sectionId === 'products') window.filterProducts(); 
        if(sectionId === 'cart') window.renderCart(); 
        
        const nav = document.querySelector('.nav-links');
        const burger = document.querySelector('.burger');
        if(nav && nav.classList.contains('nav-active')){
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        }
    }

    // --- B. RENDER TRANG CHỦ & SẢN PHẨM ---
    function renderTrending() {
        const trendingList = document.getElementById('trending-list');
        if (trendingList) {
            const products = getProducts();
            const sorted = [...products].sort((a, b) => b.trendScore - a.trendScore).slice(0, 4);
            trendingList.innerHTML = sorted.map(p => createProductCard(p)).join('');
        }
    }

    window.filterProducts = function() {
        const brand = document.getElementById('filter-brand').value;
        const purpose = document.getElementById('filter-purpose').value;
        const price = document.getElementById('filter-price').value;
        const products = getProducts();

        let filtered = products.filter(p => {
            return (brand === 'all' || p.brand === brand) &&
                   (purpose === 'all' || p.purpose === purpose);
        });

        if (price === 'low') filtered = filtered.filter(p => p.price < 3000000);
        if (price === 'high') filtered = filtered.filter(p => p.price >= 3000000);

        const container = document.getElementById('product-list');
        if(container) container.innerHTML = filtered.map(p => createProductCard(p)).join('');
    };

   // --- C. QUIZ LOGIC (NÂNG CẤP: HỆ THỐNG TÍNH ĐIỂM) ---
    
    // 1. Danh sách câu hỏi mở rộng (5 câu)
    const quizQuestions = [
        { 
            key: "purpose", // Khóa để lưu câu trả lời
            q: "1. Mục đích chính bạn mua giày để làm gì?", 
            options: [
                {txt: "🏃 Chạy bộ / Đi bộ", val: "Chạy bộ"}, 
                {txt: "☕ Đi chơi / Hàng ngày", val: "Lifestyle"}, 
                {txt: "💪 Tập Gym / Thể thao", val: "Gym"}
            ] 
        },
        { 
            key: "price",
            q: "2. Ngân sách dự kiến của bạn?", 
            options: [
                {txt: "💰 Tiết kiệm (Dưới 3 triệu)", val: "low"}, 
                {txt: "💎 Thoải mái (Trên 3 triệu)", val: "high"}
            ] 
        },
        { 
            key: "brand",
            q: "3. Bạn ưu tiên thương hiệu nào?", 
            // Thêm nhiều hãng hơn theo yêu cầu
            options: [
                {txt: "Nike", val: "Nike"}, 
                {txt: "Adidas", val: "Adidas"}, 
                {txt: "New Balance", val: "New Balance"}, 
                {txt: "Puma", val: "Puma"}, 
                {txt: "Asics", val: "Asics"},
                {txt: "Khác (Converse, Vans...)", val: "Other"}
            ] 
        },
        { 
            key: "style",
            q: "4. Bạn thích phong cách thiết kế nào?", 
            options: [
                {txt: "🎨 Nổi bật, Nhiều màu sắc", val: "bold"}, 
                {txt: "⚪ Tối giản, Basic (Trắng/Đen)", val: "minimal"}
            ] 
        },
        {
            key: "priority",
            q: "5. Yếu tố nào quan trọng nhất với bạn?",
            options: [
                {txt: "☁️ Độ êm ái / Hiệu năng", val: "comfort"},
                {txt: "🔥 Độ ngầu / Theo Trend", val: "hype"}
            ]
        }
    ];

    let currentQIndex = 0;
    let userAnswers = {}; // Lưu trữ: { purpose: 'Gym', price: 'low', ... }

    // Hàm bắt đầu (và cũng là hàm Reset)
    window.startQuiz = function() {
        currentQIndex = 0;
        userAnswers = {}; // Reset câu trả lời cũ
        
        // Ẩn kết quả cũ, hiện lại khu vực câu hỏi
        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-content').style.display = 'block';
        
        renderQuestion();
    }

    function renderQuestion() {
        const container = document.getElementById('quiz-content');
        const resultDiv = document.getElementById('quiz-result');

        // Nếu đã hết câu hỏi -> Tính điểm và hiện kết quả
        if (currentQIndex >= quizQuestions.length) {
            calculateAndShowResult();
            return;
        }

        const qData = quizQuestions[currentQIndex];
        
        // Render HTML câu hỏi
        container.innerHTML = `
            <div style="animation: fadeIn 0.5s;">
                <h3 style="margin-bottom:20px;">Câu ${currentQIndex + 1}/${quizQuestions.length}: ${qData.q}</h3>
                <div class="quiz-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                    ${qData.options.map(opt => `
                        <button class="quiz-option" 
                                style="padding:15px; border:1px solid #ddd; background:#fff; border-radius:8px; cursor:pointer; transition:0.2s;"
                                onmouseover="this.style.borderColor='var(--primary-color)'; this.style.color='var(--primary-color)'"
                                onmouseout="this.style.borderColor='#ddd'; this.style.color='#333'"
                                onclick="handleAnswer('${qData.key}', '${opt.val}')">
                            ${opt.txt}
                        </button>
                    `).join('')}
                </div>
                <div style="margin-top:20px; height:5px; background:#eee; border-radius:5px; overflow:hidden;">
                    <div style="height:100%; width:${((currentQIndex)/quizQuestions.length)*100}%; background:var(--primary-color); transition: width 0.3s;"></div>
                </div>
            </div>
        `;
    }

    window.handleAnswer = function(key, value) {
        userAnswers[key] = value; // Lưu câu trả lời
        currentQIndex++; // Sang câu tiếp theo
        renderQuestion(); // Vẽ lại giao diện
    }

    function calculateAndShowResult() {
        const products = getProducts();
        
        // --- THUẬT TOÁN TÍNH ĐIỂM (SCORING) ---
        const scoredProducts = products.map(p => {
            let score = 0;

            // 1. Tiêu chí QUAN TRỌNG NHẤT: Mục đích (50 điểm)
            if (p.purpose === userAnswers.purpose) score += 50;

            // 2. Tiêu chí Giá cả (20 điểm)
            if (userAnswers.price === 'low' && p.price < 3500000) score += 20;
            if (userAnswers.price === 'high' && p.price >= 3500000) score += 20;

            // 3. Tiêu chí Thương hiệu (30 điểm)
            if (p.brand === userAnswers.brand) score += 30;
            // Nếu chọn "Other" mà thương hiệu không phải Nike/Adidas/Puma thì cũng cộng điểm
            if (userAnswers.brand === 'Other' && !['Nike', 'Adidas', 'Puma', 'New Balance'].includes(p.brand)) score += 30;

            // 4. Tiêu chí phụ: Style (10 điểm) - Giả lập dựa trên từ khóa trong tên
            // Ví dụ: Giày "Air Jordan" hoặc "Yeezy" thường là Hype/Bold
            if (userAnswers.style === 'bold' && (p.name.includes('Jordan') || p.name.includes('Yeezy') || p.trendScore > 90)) score += 10;
            if (userAnswers.style === 'minimal' && (p.name.includes('Stan Smith') || p.name.includes('Force') || p.name.includes('Samba'))) score += 10;

            return { ...p, score: score };
        });

        // Sắp xếp giảm dần theo điểm
        scoredProducts.sort((a, b) => b.score - a.score);

        // Lấy sản phẩm điểm cao nhất
        const bestMatch = scoredProducts[0];

        // Hiển thị kết quả
        const contentDiv = document.getElementById('quiz-content');
        const resultDiv = document.getElementById('quiz-result');

        contentDiv.style.display = 'none'; // Ẩn câu hỏi
        
        resultDiv.innerHTML = `
            <div style="text-align:center; animation: fadeIn 0.5s;">
                <h3 style="color: var(--primary-color); font-size: 1.5rem;">🎉 Chân ái của bạn là:</h3>
                <p style="margin-bottom:20px; color:#666;">Dựa trên sở thích: ${userAnswers.purpose} - ${userAnswers.brand}...</p>
                
                ${createProductCard(bestMatch)}

                <div style="margin-top:30px; display:flex; gap:10px; justify-content:center;">
                    <button class="cta-btn" onclick="addToCart(${bestMatch.id})">Mua ngay</button>
                    <button class="cta-btn" style="background:#555;" onclick="startQuiz()">🔄 Làm lại Quiz</button>
                </div>
            </div>
        `;
        resultDiv.classList.remove('hidden');
    }
    // --- D. THANH TOÁN (CHECKOUT) ---
    window.openCheckoutModal = function() {
        if(cart.length === 0) return alert("Giỏ hàng trống!");
        document.getElementById('checkout-modal').style.display = "block";
    }
    window.closeCheckoutModal = function() {
        document.getElementById('checkout-modal').style.display = "none";
    }
    const checkoutForm = document.getElementById('checkout-form');
    if(checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            closeCheckoutModal();
            alert("🎉 Đặt hàng thành công! Chúng tôi sẽ sớm liên hệ.");
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            window.showSection('home');
        });
    }

    // Khởi tạo
    renderTrending();
    if(document.getElementById('product-list')) window.filterProducts();
    
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    if(burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }
}

// ==========================================
// 4. HÀM TẠO CARD SẢN PHẨM (DÙNG CHUNG)
// ==========================================
function createProductCard(p) {
    if(!p) return '';
    return `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${p.id}'" style="cursor:pointer">
            ${p.trendScore > 85 ? '<span class="trend-badge">🔥 Hot</span>' : ''}
            <img src="${p.image}" alt="${p.name}">
            <div class="card-info">
                <h3>${p.name}</h3>
                <p>${p.brand} | ${p.purpose}</p>
                <span class="price">${formatPrice(p.price)}</span>
                <button class="cta-btn" style="width:100%; margin-top:10px" onclick="event.stopPropagation(); addToCart(${p.id})">Thêm vào giỏ</button>
            </div>
        </div>
    `;
}

// ==========================================
// 5. LOGIC TRANG CHI TIẾT (PRODUCT-DETAIL.HTML)
// ==========================================
if (isDetailPage) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const products = getProducts();
    const product = products.find(p => p.id == productId);

    if (product) {
        const imgEl = document.getElementById('detail-img');
        if(imgEl) imgEl.src = product.image;
        
        document.getElementById('detail-name').innerText = product.name;
        document.getElementById('detail-brand').innerText = `Thương hiệu: ${product.brand}`;
        document.getElementById('detail-price').innerText = formatPrice(product.price);
        document.getElementById('detail-desc').innerText = `Đây là mẫu giày ${product.purpose} chất lượng cao từ ${product.brand}. Điểm xu hướng hiện tại đạt ${product.trendScore}/100.`;

        // --- LOGIC XỬ LÝ SIZE ---
        const sizeListDiv = document.getElementById('size-list');
        let currentSize = null; 

        const sizes = [36, 37, 38, 39, 40, 41, 42, 43, 44];
        
        if(sizeListDiv) {
            sizeListDiv.innerHTML = sizes.map(s => 
                `<button class="size-btn" onclick="selectSize(this, ${s})">${s}</button>`
            ).join('');
        }

        window.selectSize = function(btn, size) {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSize = size;
        }
        
        const addBtn = document.getElementById('detail-add-btn');
        if(addBtn) {
            addBtn.onclick = () => {
                if (!currentSize) {
                    alert("Vui lòng chọn Size trước!");
                    return;
                }
                addToCart(product.id, currentSize);
            };
        }
    }
}

// ==========================================
// 6. LOGIC TRANG ADMIN (ADMIN.HTML)
// ==========================================
if (isAdminPage) {
    
    // Gán vào window để HTML gọi được khi onchange
    window.renderAdminList = function() {
        const products = getProducts();
        const list = document.getElementById('admin-product-list');
        
        // 1. Lấy giá trị từ bộ lọc
        // (Dùng toán tử ?. để tránh lỗi nếu chưa load xong DOM)
        const filterBrand = document.getElementById('admin-filter-brand')?.value || 'all';
        const filterPurpose = document.getElementById('admin-filter-purpose')?.value || 'all';

        // 2. Lọc sản phẩm
        const filteredProducts = products.filter(p => {
            const matchBrand = (filterBrand === 'all' || p.brand === filterBrand || (filterBrand === 'Other' && !['Nike', 'Adidas', 'Puma', 'New Balance', 'Asics'].includes(p.brand)));
            const matchPurpose = (filterPurpose === 'all' || p.purpose === filterPurpose);
            return matchBrand && matchPurpose;
        });

        // 3. Render danh sách đã lọc
        if(list) {
            if (filteredProducts.length === 0) {
                list.innerHTML = "<p style='color:#777; font-style:italic;'>Không tìm thấy sản phẩm nào phù hợp.</p>";
                return;
            }

            list.innerHTML = filteredProducts.map(p => `
                <div class="admin-item">
                    <img src="${p.image}" style="width:50px; height:50px; object-fit:cover; border-radius:4px">
                    <div style="flex:1; margin-left:10px">
                        <b>${p.name}</b><br>d
                        <small>ID: ${p.id} | ${p.brand} | ${p.purpose}</small>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px">
                        <label>Trend:</label>
                        <input type="number" value="${p.trendScore}" onchange="updateTrend(${p.id}, this.value)" style="width:60px; padding:5px; border:1px solid #ddd; border-radius:4px;">
                        <button onclick="deleteProduct(${p.id})" style="background:crimson; color:white; border:none; padding:5px 10px; cursor:pointer; border-radius:4px">Xóa</button>
                    </div>
                </div>
            `).join('');
        }
    }

    // ... (Giữ nguyên các hàm updateTrend, deleteProduct, addForm bên dưới) ...

    // Gọi hàm render lần đầu khi vào trang
    window.renderAdminList();
}

    window.updateTrend = function(id, newScore) {
        let products = getProducts();
        const index = products.findIndex(p => p.id == id);
        if (index !== -1) {
            products[index].trendScore = parseInt(newScore);
            saveProducts(products);
        }
    };

    window.deleteProduct = function(id) {
        if(confirm("Xóa sản phẩm này?")) {
            let products = getProducts();
            products = products.filter(p => p.id !== id);
            saveProducts(products);
            renderAdminList();
        }
    };

    const addForm = document.getElementById('add-product-form');
    if(addForm) {
        addForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const products = getProducts();
            const newProduct = {
                id: Date.now(),
                name: document.getElementById('p-name').value,
                brand: document.getElementById('p-brand').value,
                price: parseInt(document.getElementById('p-price').value),
                image: document.getElementById('p-image').value,
                purpose: document.getElementById('p-purpose').value,
                trendScore: parseInt(document.getElementById('p-trend').value)
            };
            products.push(newProduct);
            saveProducts(products);
            alert("Đã thêm sản phẩm!");
            addForm.reset();
            renderAdminList();
        });
    }
    renderAdminList();
updateCartCount();