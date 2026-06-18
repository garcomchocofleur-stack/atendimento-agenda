// ===== State =====
let selectedProduct = null;
let selectedAttendant = null;

// ===== Menu Tabs =====
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked button
    event.target.classList.add('active');
}

// ===== Scroll to Menu =====
function scrollToMenu() {
    const menuSection = document.getElementById('menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
}

// ===== Product Selection =====
function selectProduct(productName, price) {
    selectedProduct = {
        name: productName,
        price: price
    };
    openAttendantSelector();
}

// ===== Attendant Selector =====
function openAttendantSelector() {
    // Enviar direto para Henrique sem modal
    sendToWhatsApp('henrique');
}

function closeAttendantSelector() {
    selectedProduct = null;
}

function selectAttendant(attendantId) {
    // Não usado mais
}

function resetAttendantSelection() {
    // Não usado mais
}

// ===== WhatsApp Integration =====
function sendToWhatsApp(attendantId) {
    const attendantNames = {
        'henrique': 'Henrique',
        'janaina': 'Janaína',
        'yasmin': 'Yasmin'
    };

    const attendantName = attendantNames[attendantId];
    const whatsappNumber = '5569999278229';
    
    let message = `Vim pelo link do atendente ${attendantName}`;

    if (selectedProduct) {
        message += `. Gostaria de fazer um pedido do(a) ${selectedProduct.name} (R$ ${selectedProduct.price.toFixed(2)})`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Close modal and reset
    closeAttendantSelector();
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
}

// ===== Flavor Modal =====
function openFlavorModal(flavors) {
    const modal = document.getElementById('flavorModal');
    const flavorsList = document.getElementById('flavorsList');

    // Clear previous flavors
    flavorsList.innerHTML = '';

    // Add flavors
    flavors.forEach(flavor => {
        const flavorItem = document.createElement('div');
        flavorItem.className = 'flavor-item';
        flavorItem.textContent = flavor;
        flavorsList.appendChild(flavorItem);
    });

    modal.classList.add('active');
}

function closeFlavorModal() {
    const modal = document.getElementById('flavorModal');
    modal.classList.remove('active');
}

// ===== Modal Close on Outside Click =====
window.addEventListener('click', function(event) {
    const attendantModal = document.getElementById('attendantModal');
    const flavorModal = document.getElementById('flavorModal');

    if (event.target === attendantModal) {
        closeAttendantSelector();
    }

    if (event.target === flavorModal) {
        closeFlavorModal();
    }
});

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeAttendantSelector();
        closeFlavorModal();
    }
});

// ===== Smooth Scroll for Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Initialize Attendant Options =====
document.addEventListener('DOMContentLoaded', function() {
    const attendantOptions = document.querySelectorAll('.attendant-option');
    attendantOptions.forEach((option, index) => {
        const attendantIds = ['henrique', 'janaina', 'yasmin'];
        option.setAttribute('data-attendant', attendantIds[index]);
    });
});
