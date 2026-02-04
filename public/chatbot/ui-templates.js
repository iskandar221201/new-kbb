/**
 * KBB - Custom UI Templates
 * Modern, clean, professional chatbot styling
 * User bubble: RIGHT side, Bot bubble: LEFT side
 */
window.ASSISTANT_TEMPLATES = {
    // User Message - RIGHT SIDE with gradient background
    renderUserMessage: (text) => `
        <div class="bubble-row user-row">
            <div class="bubble user-bubble">
                <p>${text}</p>
            </div>
            <div class="bubble-meta user-meta">Anda • Baru saja</div>
        </div>`,

    // Assistant Message Container - LEFT SIDE with avatar
    renderAssistantContainer: (contentHTML, result) => `
        <div class="bubble-row bot-row">
            <div class="bot-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <div class="bubble-content">
                <div class="bubble bot-bubble">${contentHTML}</div>
                <div class="bubble-meta bot-meta">KBB Assistant</div>
            </div>
        </div>`,

    // Result Card - Clean design with high contrast
    renderResultCard: (item, idx, isPrimary) => {
        const price = item.sale_price || item.price_numeric;
        const priceDisplay = price === 0 ? 'GRATIS' : (price ? `Rp ${price.toLocaleString('id-ID')}` : 'Hubungi Kami');
        const hasDiscount = item.sale_price && item.price_numeric && item.sale_price < item.price_numeric;

        return `
        <div class="result-card ${isPrimary ? 'featured' : ''}" style="animation-delay: ${idx * 80}ms">
            ${item.image_url ? `
                <div class="card-image">
                    <img src="${item.image_url}" alt="${item.title}" loading="lazy">
                    <div class="card-badges">
                        <span class="badge category">${item.category}</span>
                        ${item.badge_text ? `<span class="badge promo">${item.badge_text}</span>` : ''}
                        ${item.is_recommended ? `<span class="badge recommended">⭐ Rekomendasi</span>` : ''}
                    </div>
                </div>
            ` : ''}
            <div class="card-body">
                <h4 class="card-title">${item.title}</h4>
                ${item.description ? `<p class="card-desc">${item.description.substring(0, 120)}${item.description.length > 120 ? '...' : ''}</p>` : ''}
                <div class="card-footer">
                    <div class="card-price">
                        <span class="price-label">Mulai dari</span>
                        <span class="price-value">${priceDisplay}</span>
                        ${hasDiscount ? `<span class="price-original">Rp ${item.price_numeric.toLocaleString('id-ID')}</span>` : ''}
                    </div>
                    <a href="${item.cta_url || item.url || '#'}" target="_blank" class="card-btn">
                        ${item.cta_label || 'Lihat Detail'}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 5l7 7-7 7M5 12h16" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </a>
                </div>
            </div>
        </div>`;
    }
};
