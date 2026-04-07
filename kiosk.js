// ==========================================
// 1. DATA SOURCES (메뉴 DB)
// 요구사항: 파일(menu.md)의 모든 롯데리아 메뉴를 포함.
// ==========================================
const generalMenuData = {
    burger: [
        { id: 'b1', name: '리아 불고기', price: 4700, img: '🍔' },
        { id: 'b2', name: '리아 새우', price: 4700, img: '🍔' },
        { id: 'b3', name: '데리버거', price: 3400, img: '🍔' },
        { id: 'b4', name: '치킨버거', price: 4000, img: '🍔' },
        { id: 'b5', name: '핫크리스피치킨버거', price: 5900, img: '🍔' },
        { id: 'b6', name: '티렉스버거', price: 4800, img: '🍔' },
        { id: 'b7', name: '더블엑스투', price: 6800, img: '🍔' },
        { id: 'b8', name: '사각새우더블버거', price: 5700, img: '🍔' },
        { id: 'b9', name: '모짜렐라인더버거', price: 7100, img: '🍔' },
        { id: 'b10', name: '한우불고기버거', price: 8400, img: '🍔' },
        { id: 'b11', name: '더블 한우불고기', price: 10400, img: '🍔' },
        { id: 'b12', name: '한우 트러플머쉬룸 버거', price: 9300, img: '🍔' },
        { id: 'b13', name: '빅불버거', price: 7100, img: '🍔' },
        { id: 'b14', name: '클래식 치즈버거', price: 5200, img: '🍔' },
        { id: 'b15', name: '마라로드 비프', price: 5400, img: '🍔' },
        { id: 'b16', name: '마라로드 치킨', price: 5400, img: '🍔' },
        { id: 'b17', name: '마라로드 새우', price: 5400, img: '🍔' },
        { id: 'b18', name: '맛피아 모짜렐라', price: 7800, img: '🍔' },
        { id: 'b19', name: '통다리 크리스피 치킨버거', price: 6500, img: '🍔' }
    ],
    chicken: [
        { id: 'c1', name: '치킨 1조각', price: 2900, img: '🍗' },
        { id: 'c2', name: '치킨 하프팩', price: 10500, img: '🍗' },
        { id: 'c3', name: '치킨 풀팩', price: 19900, img: '🍗' },
        { id: 'c4', name: '순살치킨 하프팩', price: 9900, img: '🍗' },
        { id: 'c5', name: '순살치킨 풀팩', price: 18900, img: '🍗' },
        { id: 'c6', name: '화이어윙', price: 3400, img: '🍗' },
        { id: 'c7', name: '치킨휠레', price: 3300, img: '🍗' }
    ],
    side: [
        { id: 's1', name: '포테이토', price: 1800, img: '🍟' },
        { id: 's2', name: '양념감자', price: 2300, img: '🍟' },
        { id: 's3', name: '치즈스틱', price: 2400, img: '🧀' },
        { id: 's4', name: '롱치즈스틱', price: 3000, img: '🧀' },
        { id: 's5', name: '치킨너겟', price: 1900, img: '🍖' },
        { id: 's6', name: '통오징어링', price: 2700, img: '🦑' },
        { id: 's7', name: '콘샐러드', price: 2000, img: '🌽' },
        { id: 's8', name: '쉑쉑치킨', price: 3000, img: '🍗' },
        { id: 's9', name: '우이락 고추튀김', price: 3500, img: '🌶️' },
        { id: 's10', name: '못난이치즈감자', price: 2800, img: '🥔' }
    ],
    dessert: [
        { id: 'd1', name: '소프트콘', price: 900, img: '🍦' },
        { id: 'd2', name: '선데 아이스크림 (플레인)', price: 1900, img: '🍨' },
        { id: 'd3', name: '선데 아이스크림 (딸기)', price: 1900, img: '🍨' },
        { id: 'd4', name: '선데 아이스크림 (초코)', price: 1900, img: '🍨' },
        { id: 'd5', name: '토네이도 (초코쿠키)', price: 2800, img: '🍨' },
        { id: 'd6', name: '토네이도 (스트로베리)', price: 2800, img: '🍨' },
        { id: 'd7', name: '토네이도 (더블초코)', price: 3000, img: '🍨' },
        { id: 'd8', name: '팥빙수', price: 5500, img: '🍧' }
    ],
    beverage: [
        { id: 'v1', name: '콜라', price: 2000, img: '🥤' },
        { id: 'v2', name: '사이다', price: 2000, img: '🥤' },
        { id: 'v3', name: '제로콜라', price: 2000, img: '🥤' },
        { id: 'v4', name: '아이스티', price: 2200, img: '🍹' },
        { id: 'v5', name: '레몬에이드', price: 3000, img: '🍹' },
        { id: 'v6', name: '자몽에이드', price: 3000, img: '🍹' },
        { id: 'v7', name: '망고젤리쿨러', price: 3200, img: '🧃' },
        { id: 'v8', name: '오렌지주스', price: 2500, img: '🧃' },
        { id: 'v9', name: '우유', price: 1500, img: '🥛' },
        { id: 'v10', name: '아메리카노', price: 2500, img: '☕' },
        { id: 'v11', name: '카페라떼', price: 3000, img: '☕' },
        { id: 'v12', name: '핫초코', price: 2500, img: '☕' }
    ]
};

// ==========================================
// 다국어/사투리 번역 및 퍼지(Fuzzy) 매핑 사전
// ==========================================
const translationDictionary = [
    // 영어 분기
    { keywords: ['불고기버거','bulgogi','bamboo','불고기'], target: '리아 불고기' },
    { keywords: ['새우버거','shrimp','새우','새우 버거'], target: '리아 새우' },
    { keywords: ['hamburger','burger','햄버거','버거'], target: '리아 불고기' }, // fallback for general burger
    { keywords: ['chicken','치킨','닭튀김','닭'], target: '순살치킨 하프팩' },
    { keywords: ['french fries','potato','감자튀김','감튀','감자'], target: '포테이토' },
    { keywords: ['coke','cola','가스 활명수','까만물','콜라'], target: '콜라' },
    { keywords: ['coffee','아메리카노','커피','따뜻한물'], target: '아메리카노' },
    { keywords: ['cider', '사이다', '스프라이트'], target: '사이다' },
    { keywords: ['ice cream', '아이스크림', '콘'], target: '소프트콘' },
    // 중국어 분기
    { keywords: ['汉堡','hànbǎo'], target: '리아 불고기' },
    { keywords: ['可乐','kělè'], target: '콜라' },
    { keywords: ['炸鸡','zhájī'], target: '치킨 하프팩' },
    { keywords: ['薯条','shǔtiáo'], target: '포테이토' },
    // 일본어 분기
    { keywords: ['ハンバーガー','한바가'], target: '리아 불고기' },
    { keywords: ['コーラ','코라'], target: '콜라' },
    { keywords: ['フライドポテト','후라이도포테토'], target: '포테이토' },
    // 8도, 제주 등 팔도 사투리 매칭
    { keywords: ['주이소','주소','줘','주라','내놔라','주게','줍서','주쇼','달라'], target: '' }, // 버려지는 억양
    { keywords: ['감저','지실','머스마'], target: '포테이토' },
    { keywords: ['얼음물'], target: '사이다' },
    { keywords: ['뜨신물', '따신물'], target: '아메리카노' }
];

// ==========================================
// 2. STATE (장바구니 및 페이징 상태)
// ==========================================
let cart = [];
let currentSelectedItem = null;
let basePriceForCurrentItem = 0;

let currentPage = 1;
const itemsPerPage = 6; 
let currentCategoryItems = [];
let maxPage = 1;

// ==========================================
// 3. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
    setupPaginationArrows();
    setupModals();
    setupOptionInterceptors();
    setupIdleDetection();
    loadCategory('burger');
});

function setupTabs() {
    const tabs = document.querySelectorAll('#generalTabs button');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            loadCategory(e.target.dataset.cat);
            resetIdleTimer();
        });
    });
}

function loadCategory(category) {
    currentCategoryItems = generalMenuData[category] || [];
    maxPage = Math.ceil(currentCategoryItems.length / itemsPerPage) || 1;
    currentPage = 1;
    renderGridPage();
}

function renderGridPage() {
    const grid = document.getElementById('generalMenuGrid');
    grid.innerHTML = '';
    const startIndex = (currentPage - 1) * itemsPerPage;
    const itemsToDisplay = currentCategoryItems.slice(startIndex, startIndex + itemsPerPage);
    
    itemsToDisplay.forEach(item => {
        const d = document.createElement('div');
        d.className = 'menu-item';
        d.innerHTML = `<div class="menu-img">${item.img}</div><div class="menu-name">${item.name}</div><div class="menu-price">${item.price.toLocaleString()}원</div>`;
        d.addEventListener('click', () => openOptionModal(item));
        grid.appendChild(d);
    });
    updatePaginationArrowsAndDots();
}

function setupPaginationArrows() {
    document.getElementById('prevPageBtn').addEventListener('click', () => { if(currentPage > 1) { currentPage--; renderGridPage(); resetIdleTimer(); } });
    document.getElementById('nextPageBtn').addEventListener('click', () => { if(currentPage < maxPage) { currentPage++; renderGridPage(); resetIdleTimer(); } });
}
function updatePaginationArrowsAndDots() {
    document.getElementById('prevPageBtn').disabled = (currentPage === 1);
    document.getElementById('nextPageBtn').disabled = (currentPage === maxPage);
    const d = document.getElementById('pageDots');
    d.innerHTML = '';
    for(let i=1; i<=maxPage; i++){
        d.innerHTML += `<div class="dot ${i === currentPage ? 'active' : ''}"></div>`;
    }
}

// ------------------------------------
// Option Modals & Cart
// ------------------------------------
function openModal(id) { document.getElementById(id).classList.add('active'); resetIdleTimer(); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); resetIdleTimer(); }

function setupOptionInterceptors() {
    document.querySelectorAll('input[name="setType"]').forEach(r => r.addEventListener('change', (e) => {
        document.getElementById('setOptionsConfig').style.display = e.target.value === 'set' ? 'block' : 'none';
        calculateEstimatedPrice();
    }));
    document.getElementById('sideSelect').addEventListener('change', calculateEstimatedPrice);
    document.getElementById('drinkSelect').addEventListener('change', calculateEstimatedPrice);
    document.querySelectorAll('.topping-cb').forEach(cb => cb.addEventListener('change', calculateEstimatedPrice));
}

function calculateEstimatedPrice() {
    if(!currentSelectedItem) return;
    let extraPrice = 0;
    if(document.querySelector('input[name="setType"]:checked').value === 'set') {
        extraPrice += 2500 + parseInt(document.getElementById('sideSelect').value || 0) + parseInt(document.getElementById('drinkSelect').value || 0);
    }
    document.querySelectorAll('.topping-cb:checked').forEach(cb => extraPrice += parseInt(cb.dataset.price || 0));
    document.getElementById('estimatedExtraPrice').textContent = extraPrice.toLocaleString();
}

function openOptionModal(item) {
    currentSelectedItem = item; basePriceForCurrentItem = item.price;
    document.getElementById('optionMenuName').textContent = item.name;
    document.getElementById('optionMenuPrice').textContent = item.price.toLocaleString() + '원';
    document.querySelector('input[name="setType"][value="single"]').checked = true;
    document.getElementById('setOptionsConfig').style.display = 'none';
    document.getElementById('sideSelect').value = '0'; document.getElementById('drinkSelect').value = '0';
    document.querySelectorAll('.topping-cb').forEach(c => c.checked = false);
    calculateEstimatedPrice();
    openModal('optionModal');
}

function setupModals() {
    document.getElementById('openCartBtn').addEventListener('click', openCartModal);
    document.getElementById('easyCheckCartBtn').addEventListener('click', openCartModal); 
    document.getElementById('addToCartBtn').addEventListener('click', () => {
        let finalPrice = basePriceForCurrentItem; let details = [];
        const isSet = document.querySelector('input[name="setType"]:checked').value === 'set';
        let itemName = currentSelectedItem.name;
        if(isSet) {
            itemName += ' 세트'; finalPrice += 2500;
            if(document.getElementById('sideSelect').value !== "0") { details.push("사이드 변경"); finalPrice += parseInt(document.getElementById('sideSelect').value); }
            if(document.getElementById('drinkSelect').value !== "0") { details.push("음료 변경"); finalPrice += parseInt(document.getElementById('drinkSelect').value); }
        }
        document.querySelectorAll('.topping-cb:checked').forEach(cb => { details.push(cb.value); finalPrice += parseInt(cb.dataset.price || 0); });
        cart.push({ name: itemName, price: finalPrice, detailStr: details.length > 0 ? details.join(', ') : '' });
        updateCartBadge(); closeModal('optionModal');
    });

    document.getElementById('voiceStartBtn').addEventListener('click', startConversationalVoiceOrdering);
    document.getElementById('simCardInsertBtn').addEventListener('click', () => { closeModal('cardInsertModal'); openAuthModal(); });
}

function updateCartBadge() { document.getElementById('cartBadge').textContent = cart.length; }
window.removeItemFromCart = function(index) { cart.splice(index, 1); updateCartBadge(); openCartModal(); }

function openCartModal() {
    const list = document.getElementById('cartItemsList');
    list.innerHTML = ''; let total = 0;
    if (cart.length === 0) {
        list.innerHTML = '<p style="text-align:center; padding: 30px; font-weight:bold;">장바구니가 비어있습니다.</p>';
        document.getElementById('cartTotalPrice').textContent = '0원';
    } else {
        cart.forEach((it, idx) => {
            total += it.price;
            list.innerHTML += `<div class="cart-item-row"><div style="flex:1;"><strong style="font-size:1.1rem">${it.name}</strong><br><span style="font-size:0.8rem;color:#777">${it.detailStr}</span></div><div style="text-align:right;"><strong>${it.price.toLocaleString()}원</strong><br><button onclick="removeItemFromCart(${idx})" style="color:red;border:none;background:none;font-size:0.9rem">삭제 ✕</button></div></div>`;
        });
        document.getElementById('cartTotalPrice').textContent = total.toLocaleString() + '원';
    }
    openModal('cartModal');
}

function openPaymentMethod() {
    if(cart.length === 0) { alert('우선 메뉴를 골라 장바구니에 담아주세요.'); return; }
    closeModal('cartModal'); openModal('paymentMethodModal');
}
function openCreditCardModal() { closeModal('paymentMethodModal'); openModal('cardInsertModal'); speakMessage("결제하실 신용카드를 끝까지 밀어 넣어주세요."); }
function openAuthModal() { closeModal('paymentMethodModal'); openModal('authModal'); }
function processFinalPayment() { closeModal('authModal'); openModal('completeModal'); speakMessage("결제가 완료되었습니다. 주문 번호를 확인하세요."); }
function resetAll() {
    cart = []; updateCartBadge();
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('idleOverlay').classList.remove('active');
    loadCategory('burger'); resetIdleTimer();
}

// ==========================================
// 7. Conversational Voice AI State Machine
// ==========================================
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let voiceState = 'IDLE'; // IDLE, INITIAL_ORDER, CONFIRM_RECOMMEND, ASK_MORE
let pendingRecommendedMenu = null;
let recognizer = null;

function startConversationalVoiceOrdering() {
    if(!SpeechRecognition) { alert('현재 웹 브라우저가 음성 인식을 지원하지 않습니다. 크롬 브라우저를 이용해주세요.'); return; }
    
    voiceState = 'INITIAL_ORDER';
    openModal('voiceListeningModal');
    
    document.getElementById('voiceMainTitle').textContent = '듣고 있습니다...';
    document.getElementById('voiceSubtitle').textContent = '원하시는 메뉴를 말씀주세요 (세트, 사투리 모두 알아듣습니다)';
    
    speakMessage("어떤 메뉴를 주문하시겠습니까?");
    
    setTimeout(() => { listen(); }, 1500); // Wait for TTS
}

function listen() {
    recognizer = new SpeechRecognition();
    recognizer.lang = 'ko-KR'; 
    recognizer.interimResults = false;
    recognizer.maxAlternatives = 1;

    document.getElementById('voiceWave').style.display = 'flex';

    recognizer.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById('voiceSubtitle').innerHTML = `인식된 문장:<br><strong style="color:var(--brand-red)">"${transcript}"</strong>`;
        evalTranscript(transcript);
    };

    recognizer.onerror = () => {
        document.getElementById('voiceSubtitle').innerHTML = '다시 한 번 명확하게 말씀해 주시겠어요?';
        speakMessage("잘 알아듣지 못했습니다. 다시 한 번 말씀해 주세요.");
        setTimeout(() => { listen(); }, 2000);
    };

    try{ recognizer.start(); }catch(e){}
}

function stopVoiceListening() {
    voiceState = 'IDLE';
    closeModal('voiceListeningModal');
    if(recognizer) recognizer.stop();
}

// 결제 혹은 추가 거절을 나타내는 언어 필터링
function isNegativeOrFinishPhase(text) {
    const tx = text.replace(/\s+/g, '').toLowerCase();
    const negs = ['없어','없다','괜찮아','아니','결제','다했어','끝','no','됐다','안해','충분','그만'];
    for(let n of negs) { if(tx.includes(n)) return true; }
    return false;
}
function isPositivePhase(text) {
    const tx = text.replace(/\s+/g, '').toLowerCase();
    const pos = ['응','어','네','좋아','추가','해줘','yes','ok','맞아','그랭'];
    for(let p of pos) { if(tx.includes(p)) return true; }
    return false;
}

function evalTranscript(transcript) {
    const rawText = transcript.replace(/\s+/g, '').toLowerCase();
    const allMenusLists = [...generalMenuData.burger, ...generalMenuData.chicken, ...generalMenuData.side, ...generalMenuData.dessert, ...generalMenuData.beverage];

    if (voiceState === 'INITIAL_ORDER' || voiceState === 'ASK_MORE') {
        // [1] 결제창 이동 로직
        if (voiceState === 'ASK_MORE' && isNegativeOrFinishPhase(rawText)) {
            voiceState = 'IDLE';
            document.getElementById('voiceSubtitle').textContent = '결제를 진행합니다.';
            speakMessage("네, 알겠습니다. 곧바로 결제를 진행하겠습니다. 카드를 준비해주세요.");
            setTimeout(() => { 
                closeModal('voiceListeningModal'); 
                openPaymentMethod(); 
            }, 3000);
            return; // 종료
        }

        let foundMenu = null;
        
        // [2] 딕셔너리 매칭 (사투리 및 외국어)
        for(let dict of translationDictionary) {
            for(let key of dict.keywords) {
                if(rawText.includes(key) && dict.target) {
                    foundMenu = dict.target;
                    break;
                }
            }
            if(foundMenu) break;
        }

        // [3] 직접 매칭 
        if(!foundMenu) {
            allMenusLists.forEach(menu => {
                if (rawText.includes(menu.name.replace(/\s+/g, '').toLowerCase())) {
                    foundMenu = menu.name;
                }
            });
        }

        if (foundMenu) {
            let finalName = foundMenu;
            let finalPrice = 0;
            const originalObj = allMenusLists.find(m => m.name === foundMenu);
            if(originalObj) {
                finalPrice = originalObj.price;
                if(rawText.includes('세트')) {
                    finalName += ' 세트';
                    finalPrice += 2500;
                }
                cart.push({ name: finalName, price: finalPrice, detailStr: '음성 NLP 주문처리' });
                updateCartBadge();
                
                voiceState = 'ASK_MORE';
                speakMessage(`${finalName}를 추가했습니다. 또 추가하실 다른 메뉴가 있으신가요?`);
                setTimeout(() => { listen(); }, 3500);
            }
        } else {
            // [4] 매칭 실패시 동적 추천
            pendingRecommendedMenu = generalMenuData.burger[0]; // 리아 불고기 (안전한 추천)
            voiceState = 'CONFIRM_RECOMMEND';
            speakMessage(`말씀하신 메뉴를 정확히 이해하지 못했습니다. 혹시 롯데리아의 대표 메뉴인 ${pendingRecommendedMenu.name}는 어떠신가요? 담아드릴까요?`);
            setTimeout(() => { listen(); }, 6000);
        }

    } else if (voiceState === 'CONFIRM_RECOMMEND') {
        if(isPositivePhase(rawText)) {
            cart.push({ name: pendingRecommendedMenu.name, price: pendingRecommendedMenu.price, detailStr: '음성 기반 인공지능 추천' });
            updateCartBadge();
            voiceState = 'ASK_MORE';
            speakMessage("추천 메뉴를 담았습니다! 혹시 더 필요하신 것이 있으실까요?");
            setTimeout(() => { listen(); }, 3500);
        } else {
            voiceState = 'IDLE';
            speakMessage("네, 알겠습니다. 원하시는 메뉴를 생각하시거나 화면을 터치하여 장바구니 결제를 마쳐주세요.");
            setTimeout(() => { closeModal('voiceListeningModal'); openCartModal(); }, 4000);
        }
    }
}

// ==========================================
// 8. 10초 무반응 모드 (Idle) + TTS 공감 멘트
// ==========================================
let idleTimer;
function setupIdleDetection() {
    const events = ['click', 'touchstart', 'mousemove', 'scroll'];
    events.forEach(ev => document.body.addEventListener(ev, resetIdleTimer, true));
    startIdleTimer();
}

function startIdleTimer() {
    idleTimer = setTimeout(() => {
        const overlay = document.getElementById('idleOverlay');
        if(!overlay.classList.contains('active') && !document.querySelector('.modal.active')) {
            overlay.classList.add('active');
            let ment = "천천히 하셔도 괜찮습니다. 당황하지 마시고 원하시는 메뉴를 언제든 편하게 고르세요.";
            speakMessage(ment);
        }
    }, 10000);
}

function resetIdleTimer() {
    clearTimeout(idleTimer);
    startIdleTimer();
}

function closeIdlePopup() {
    document.getElementById('idleOverlay').classList.remove('active');
    if(window.speechSynthesis) window.speechSynthesis.cancel();
    resetIdleTimer();
}

function speakMessage(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
}
