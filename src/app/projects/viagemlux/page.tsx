'use client';

import React, { useEffect } from 'react';

export default function ViagemLuxPage() {
  useEffect(() => {
    // Injetar o CSS do ViagemLux
    const styleEl = document.createElement('style');
    styleEl.id = 'viagemlux-styles';
    styleEl.textContent = `
/* ============================================================================
   VIAGEMLUX - DESIGN LUXUOSO E SOFISTICADO
   ============================================================================ */

   * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #1a1611;
    --secondary: #2d2418;
    --gold: #d4af37;
    --gold-light: #f4e4bc;
    --gold-dark: #b8941f;
    --white: #ffffff;
    --cream: #faf8f5;
    --gray: #8b8680;
    --gray-light: #e5e1dc;
    --gray-dark: #4a4540;
    --black: #0a0806;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Montserrat', -apple-system, sans-serif;
    line-height: 1.7;
    color: var(--primary);
    background: var(--cream);
}

.container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 24px;
}

.container-wide {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 40px;
}

/* ============================================================================
   TYPOGRAPHY
   ============================================================================ */

h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
    font-weight: 600;
    line-height: 1.2;
    color: var(--primary);
}

.section-label {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 16px;
}

.section-title {
    font-size: 48px;
    margin-bottom: 24px;
    color: var(--primary);
}

.section-description {
    font-size: 16px;
    line-height: 1.9;
    color: var(--gray-dark);
    margin-bottom: 20px;
}

/* ============================================================================
   HEADER
   ============================================================================ */

.header {
    background: var(--white);
    border-bottom: 1px solid var(--gray-light);
    position: sticky;
    top: 0;
    z-index: 1000;
    padding: 20px 0;
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
}

.logo-icon {
    width: 28px;
    height: 28px;
    stroke: var(--gold);
}

.logo-text {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 2px;
    color: var(--primary);
}

/* Navigation */
.nav-desktop {
    display: flex;
    gap: 48px;
}

.nav-link {
    background: none;
    border: none;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    color: var(--primary);
    cursor: pointer;
    position: relative;
    padding: 8px 0;
    transition: color 0.3s ease;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 1px;
    background: var(--gold);
    transition: width 0.3s ease;
}

.nav-link:hover {
    color: var(--gold);
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

/* Mobile Menu */
.mobile-menu-btn {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
}

.hamburger {
    display: block;
    width: 24px;
    height: 2px;
    background: var(--primary);
    position: relative;
}

.hamburger::before,
.hamburger::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 2px;
    background: var(--primary);
    left: 0;
}

.hamburger::before { top: -7px; }
.hamburger::after { bottom: -7px; }

.nav-mobile {
    display: none;
    flex-direction: column;
    gap: 0;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--gray-light);
}

.nav-mobile.active {
    display: flex;
}

.nav-link-mobile {
    width: 100%;
    padding: 16px 0;
    background: none;
    border: none;
    border-bottom: 1px solid var(--gray-light);
    text-align: left;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    color: var(--primary);
    cursor: pointer;
    transition: color 0.3s ease;
}

.nav-link-mobile:hover,
.nav-link-mobile.active {
    color: var(--gold);
}

/* ============================================================================
   PAGES
   ============================================================================ */

.page {
    display: none;
}

.page.active {
    display: block;
    animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ============================================================================
   HERO SECTION
   ============================================================================ */

.hero {
    position: relative;
    height: 85vh;
    min-height: 600px;
    display: flex;
    align-items: center;
    margin-bottom: 120px;
}

.hero-background {
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.hero-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.5);
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(26, 22, 17, 0.85) 0%, rgba(26, 22, 17, 0.5) 100%);
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 700px;
}

.hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 72px;
    font-weight: 700;
    color: var(--white);
    margin-bottom: 24px;
    line-height: 1.1;
}

.hero-subtitle {
    font-size: 20px;
    color: var(--gold-light);
    margin-bottom: 48px;
    letter-spacing: 0.5px;
}

.btn-hero {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 18px 40px;
    background: var(--gold);
    color: var(--primary);
    border: none;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-hero:hover {
    background: var(--gold-dark);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(212, 175, 55, 0.3);
}

.btn-hero svg {
    width: 18px;
    height: 18px;
}

/* ============================================================================
   STATS SECTION
   ============================================================================ */

.stats-section {
    padding: 80px 0;
    background: var(--white);
    border-top: 1px solid var(--gray-light);
    border-bottom: 1px solid var(--gray-light);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 48px;
}

.stat-item {
    text-align: center;
}

.stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 56px;
    font-weight: 700;
    color: var(--gold);
    margin-bottom: 12px;
}

.stat-label {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--gray);
}

/* ============================================================================
   ABOUT SECTION
   ============================================================================ */

.about-section {
    padding: 120px 0;
}

.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
}

.about-image {
    position: relative;
}

.about-image img {
    width: 100%;
    height: 600px;
    object-fit: cover;
}

.about-image::after {
    content: '';
    position: absolute;
    top: 20px;
    right: -20px;
    bottom: -20px;
    left: 20px;
    border: 2px solid var(--gold);
    z-index: -1;
}

.features-list {
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 15px;
    font-weight: 500;
    color: var(--primary);
}

.feature-item svg {
    width: 20px;
    height: 20px;
    stroke: var(--gold);
    flex-shrink: 0;
}

/* ============================================================================
   TESTIMONIALS
   ============================================================================ */

.testimonials-section {
    padding: 120px 0;
    background: var(--secondary);
}

.testimonials-header {
    text-align: center;
    margin-bottom: 64px;
}

.testimonials-header .section-title {
    color: var(--white);
}

.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 48px;
}

.testimonial-card {
    background: rgba(255, 255, 255, 0.05);
    padding: 48px;
    border: 1px solid rgba(212, 175, 55, 0.2);
}

.quote-icon {
    font-family: 'Playfair Display', serif;
    font-size: 80px;
    color: var(--gold);
    line-height: 1;
    margin-bottom: 24px;
}

.testimonial-text {
    font-size: 17px;
    line-height: 1.8;
    color: var(--gray-light);
    margin-bottom: 32px;
    font-style: italic;
}

.testimonial-author {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.testimonial-author strong {
    font-size: 15px;
    font-weight: 600;
    color: var(--white);
}

.testimonial-author span {
    font-size: 13px;
    color: var(--gold);
}

/* ============================================================================
   CTA SECTION
   ============================================================================ */

.cta-section {
    padding: 120px 0;
    background: var(--primary);
}

.cta-content {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
}

.cta-content h2 {
    font-family: 'Playfair Display', serif;
    font-size: 52px;
    color: var(--white);
    margin-bottom: 24px;
}

.cta-content p {
    font-size: 18px;
    color: var(--gray-light);
    margin-bottom: 48px;
}

.btn-cta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 20px 48px;
    background: var(--gold);
    color: var(--primary);
    border: none;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-cta:hover {
    background: var(--gold-dark);
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(212, 175, 55, 0.4);
}

.btn-cta svg {
    width: 18px;
    height: 18px;
}

/* ============================================================================
   CATALOG PAGE
   ============================================================================ */

.catalog-hero,
.login-hero {
    padding: 80px 0 40px;
    background: var(--secondary);
    text-align: center;
    margin-bottom: 64px;
}

.page-title {
    font-family: 'Playfair Display', serif;
    font-size: 56px;
    color: var(--white);
    margin-bottom: 16px;
}

.page-subtitle {
    font-size: 18px;
    color: var(--gold-light);
}

.catalog-controls {
    display: flex;
    gap: 24px;
    margin-bottom: 48px;
    flex-wrap: wrap;
}

.search-wrapper {
    flex: 1;
    min-width: 320px;
    position: relative;
}

.search-wrapper svg {
    position: absolute;
    left: 20px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    stroke: var(--gray);
}

.search-wrapper input {
    width: 100%;
    padding: 18px 20px 18px 56px;
    background: var(--white);
    border: 1px solid var(--gray-light);
    font-size: 15px;
    font-family: 'Montserrat', sans-serif;
    color: var(--primary);
    transition: all 0.3s ease;
}

.search-wrapper input:focus {
    outline: none;
    border-color: var(--gold);
}

.search-wrapper input::placeholder {
    color: var(--gray);
}

.filter-chips {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

.chip {
    padding: 12px 24px;
    background: var(--white);
    border: 1px solid var(--gray-light);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--primary);
    cursor: pointer;
    transition: all 0.3s ease;
}

.chip:hover {
    border-color: var(--gold);
    color: var(--gold);
}

.chip.active {
    background: var(--gold);
    border-color: var(--gold);
    color: var(--primary);
}

.results-info {
    margin-bottom: 40px;
    font-size: 14px;
    color: var(--gray);
    letter-spacing: 0.5px;
}

.packages-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
    margin-bottom: 80px;
}

.package-card {
    background: var(--white);
    border: 1px solid var(--gray-light);
    transition: all 0.4s ease;
    position: relative;
    overflow: hidden;
}

.package-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
    border-color: var(--gold);
}

.package-image-wrapper {
    position: relative;
    height: 280px;
    overflow: hidden;
}

.package-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
}

.package-card:hover .package-image {
    transform: scale(1.08);
}

.package-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent);
}

.featured-badge {
    position: absolute;
    top: 20px;
    left: 20px;
    padding: 8px 16px;
    background: var(--gold);
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
}

.rating-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    padding: 8px 12px;
    background: var(--white);
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
}

.rating-star {
    color: var(--gold);
}

.favorite-btn {
    position: absolute;
    bottom: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    background: var(--white);
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
}

.favorite-btn:hover {
    background: var(--gold);
}

.favorite-btn svg {
    width: 20px;
    height: 20px;
    stroke: var(--primary);
}

.favorite-btn.active svg {
    fill: #dc2626;
    stroke: #dc2626;
}

.package-content {
    padding: 32px;
}

.package-header {
    margin-bottom: 16px;
}

.package-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    color: var(--primary);
    margin-bottom: 8px;
}

.category-badge {
    display: inline-block;
    padding: 4px 12px;
    background: var(--cream);
    color: var(--gray-dark);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.package-description {
    font-size: 14px;
    line-height: 1.7;
    color: var(--gray-dark);
    margin-bottom: 24px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.package-highlights {
    margin-bottom: 24px;
}

.highlight-item {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
    font-size: 13px;
    color: var(--gray-dark);
}

.highlight-item svg {
    width: 16px;
    height: 16px;
    stroke: var(--gold);
    flex-shrink: 0;
}

.package-footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding-top: 24px;
    border-top: 1px solid var(--gray-light);
}

.package-price-info .package-price-label {
    font-size: 11px;
    color: var(--gray);
    margin-bottom: 4px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.package-price {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    color: var(--gold);
}

.package-duration {
    font-size: 12px;
    color: var(--gray);
    margin-top: 4px;
}

.package-btn {
    padding: 14px 28px;
    background: var(--primary);
    color: var(--white);
    border: none;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
}

.package-btn:hover {
    background: var(--gold);
    color: var(--primary);
}

.no-results {
    text-align: center;
    padding: 80px 40px;
    background: var(--white);
    border: 1px solid var(--gray-light);
}

.no-results svg {
    width: 64px;
    height: 64px;
    stroke: var(--gray-light);
    margin-bottom: 24px;
}

.no-results h3 {
    font-size: 24px;
    margin-bottom: 12px;
}

.no-results p {
    color: var(--gray);
}

/* ============================================================================
   LOGIN PAGE
   ============================================================================ */

.login-container {
    display: flex;
    justify-content: center;
    padding: 64px 0 120px;
}

.login-box {
    background: var(--white);
    padding: 64px;
    border: 1px solid var(--gray-light);
    max-width: 520px;
    width: 100%;
}

.login-box h2 {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    margin-bottom: 12px;
}

.login-subtitle {
    font-size: 15px;
    color: var(--gray);
    margin-bottom: 40px;
}

.login-form {
    display: flex;
    flex-direction: column;
    gap: 28px;
}

.form-field label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--primary);
    margin-bottom: 12px;
}

.form-field input {
    width: 100%;
    padding: 16px;
    background: var(--cream);
    border: 1px solid var(--gray-light);
    font-size: 15px;
    font-family: 'Montserrat', sans-serif;
    color: var(--primary);
    transition: all 0.3s ease;
}

.form-field input:focus {
    outline: none;
    border-color: var(--gold);
    background: var(--white);
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
}

.checkbox {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: var(--gray-dark);
}

.checkbox input {
    width: 16px;
    height: 16px;
}

.link {
    color: var(--gold);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.link:hover {
    color: var(--gold-dark);
}

.btn-submit {
    width: 100%;
    padding: 18px;
    background: var(--gold);
    color: var(--primary);
    border: none;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-submit:hover {
    background: var(--gold-dark);
}

.form-footer {
    text-align: center;
    font-size: 14px;
    color: var(--gray-dark);
}

/* ============================================================================
   FOOTER
   ============================================================================ */

.footer {
    background: var(--primary);
    color: var(--gray-light);
    padding: 80px 0 40px;
    margin-top: 120px;
}

.footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 64px;
    margin-bottom: 64px;
}

.footer-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
}

.footer-logo svg {
    width: 28px;
    height: 28px;
    stroke: var(--gold);
}

.footer-logo span {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 2px;
    color: var(--white);
}

.footer-column p {
    font-size: 14px;
    line-height: 1.8;
}

.footer-column h4 {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--white);
    margin-bottom: 20px;
}

.footer-column ul {
    list-style: none;
}

.footer-column li {
    margin-bottom: 12px;
}

.footer-column a {
    color: var(--gray-light);
    text-decoration: none;
    font-size: 14px;
    transition: color 0.3s ease;
}

.footer-column a:hover {
    color: var(--gold);
}

.footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 40px;
    border-top: 1px solid rgba(212, 175, 55, 0.2);
    font-size: 13px;
}

.footer-links {
    display: flex;
    gap: 32px;
}

.footer-links a {
    color: var(--gray-light);
    text-decoration: none;
    transition: color 0.3s ease;
}

.footer-links a:hover {
    color: var(--gold);
}

/* ============================================================================
   SCROLL TO TOP
   ============================================================================ */

.scroll-top {
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 56px;
    height: 56px;
    background: var(--gold);
    border: none;
    display: none;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 999;
}

.scroll-top.visible {
    display: flex;
}

.scroll-top:hover {
    background: var(--gold-dark);
    transform: translateY(-4px);
}

.scroll-top svg {
    width: 24px;
    height: 24px;
    stroke: var(--primary);
}

/* ============================================================================
   RESPONSIVE
   ============================================================================ */

@media (max-width: 1024px) {
    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 32px;
    }

    .about-content {
        grid-template-columns: 1fr;
        gap: 48px;
    }

    .packages-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .footer-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .nav-desktop {
        display: none;
    }

    .mobile-menu-btn {
        display: block;
    }

    .container-wide {
        padding: 0 24px;
    }

    .hero-title {
        font-size: 48px;
    }

    .hero-subtitle {
        font-size: 16px;
    }

    .section-title {
        font-size: 36px;
    }

    .stats-grid {
        grid-template-columns: 1fr;
    }

    .testimonials-grid {
        grid-template-columns: 1fr;
    }

    .packages-grid {
        grid-template-columns: 1fr;
    }

    .footer-grid {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .footer-bottom {
        flex-direction: column;
        gap: 20px;
        text-align: center;
    }

    .login-box {
        padding: 40px 32px;
    }
}

@media (max-width: 480px) {
    .hero-title {
        font-size: 36px;
    }

    .page-title {
        font-size: 40px;
    }

    .catalog-controls {
        flex-direction: column;
    }

    .search-wrapper {
        min-width: 100%;
    }
}    `;
    document.head.appendChild(styleEl);

    // Injetar o JavaScript do ViagemLux
    const scriptData = document.createElement('script');
    scriptData.id = 'viagemlux-data';
    scriptData.textContent = `
// data.js - Dados dos pacotes de viagem

const travelPackages = [
    {
        id: 1,
        destination: 'Paris, França',
        country: 'França',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
        price: 8500,
        duration: '7 dias',
        rating: 4.9,
        reviews: 245,
        description: 'Explore a Cidade Luz com guias especializados',
        highlights: ['Torre Eiffel', 'Museu do Louvre', 'Cruzeiro no Sena'],
        category: 'cultural',
        featured: true
    },
    {
        id: 2,
        destination: 'Tóquio, Japão',
        country: 'Japão',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
        price: 12000,
        duration: '10 dias',
        rating: 5.0,
        reviews: 189,
        description: 'Imersão na cultura japonesa moderna e tradicional',
        highlights: ['Templos históricos', 'Culinária autêntica', 'Monte Fuji'],
        category: 'cultural',
        featured: true
    },
    {
        id: 3,
        destination: 'Santorini, Grécia',
        country: 'Grécia',
        image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
        price: 9200,
        duration: '6 dias',
        rating: 4.8,
        reviews: 312,
        description: 'Pôr do sol mágico nas ilhas gregas',
        highlights: ['Praias paradisíacas', 'Vilas brancas', 'Gastronomia local'],
        category: 'praia',
        featured: false
    },
    {
        id: 4,
        destination: 'Machu Picchu, Peru',
        country: 'Peru',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800',
        price: 6800,
        duration: '5 dias',
        rating: 4.9,
        reviews: 428,
        description: 'Aventura nas ruínas incas',
        highlights: ['Trilha Inca', 'Cultura milenar', 'Paisagens únicas'],
        category: 'aventura',
        featured: true
    },
    {
        id: 5,
        destination: 'Maldivas',
        country: 'Maldivas',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
        price: 15000,
        duration: '8 dias',
        rating: 5.0,
        reviews: 567,
        description: 'Paraíso tropical com águas cristalinas',
        highlights: ['Bangalôs overwater', 'Mergulho', 'Spa de luxo'],
        category: 'praia',
        featured: false
    },
    {
        id: 6,
        destination: 'Dubai, EAU',
        country: 'Emirados Árabes',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
        price: 10500,
        duration: '6 dias',
        rating: 4.7,
        reviews: 201,
        description: 'Luxo e modernidade no deserto',
        highlights: ['Burj Khalifa', 'Safari no deserto', 'Shopping de luxo'],
        category: 'urbano',
        featured: false
    }
];    `;
    document.body.appendChild(scriptData);

    const scriptMain = document.createElement('script');
    scriptMain.id = 'viagemlux-script';
    scriptMain.textContent = `
// script-luxury.js - Versão Luxuosa

let currentPage = 'home';
let currentCategory = 'all';
let favorites = [];

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeScrollButton();
    initializeMobileMenu();
    renderPackages();
    updateActiveNavLinks();
});

// ============================================================================
// NAVEGAÇÃO
// ============================================================================

function navigateTo(page) {
    currentPage = page;
    
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    const pageElement = document.getElementById(`${page}Page`);
    if (pageElement) {
        pageElement.classList.add('active');
    }
    
    updateActiveNavLinks();
    scrollToTop();
    closeMobileMenu();
}

function initializeNavigation() {
    updateActiveNavLinks();
}

function updateActiveNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
    
    document.querySelectorAll('.nav-link-mobile').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ============================================================================
// MENU MOBILE
// ============================================================================

function initializeMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
        mobileNav.classList.remove('active');
    }
}

// ============================================================================
// CATÁLOGO DE PACOTES
// ============================================================================

function renderPackages() {
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filtered = getFilteredPackages();
    
    if (filtered.length === 0) {
        document.getElementById('noResults').style.display = 'block';
        document.getElementById('resultsCount').textContent = 'Nenhum destino encontrado';
        return;
    }
    
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('resultsCount').textContent = `Exibindo ${filtered.length} ${filtered.length === 1 ? 'destino exclusivo' : 'destinos exclusivos'}`;
    
    filtered.forEach(pkg => {
        const card = createPackageCard(pkg);
        grid.appendChild(card);
    });
}

function createPackageCard(pkg) {
    const card = document.createElement('div');
    card.className = 'package-card';
    
    const isFavorite = favorites.includes(pkg.id);
    
    card.innerHTML = `
        <div class="package-image-wrapper">
            <img src="${pkg.image}" alt="${pkg.destination}" class="package-image">
            <div class="package-overlay"></div>
            ${pkg.featured ? '<div class="featured-badge">Destaque</div>' : ''}
            <div class="rating-badge">
                <span class="rating-star">★</span>
                <span style="font-weight: 600; color: #1a1611;">${pkg.rating}</span>
            </div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${pkg.id})">
                <svg viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
            </button>
        </div>
        <div class="package-content">
            <div class="package-header">
                <h3 class="package-title">${pkg.destination}</h3>
                <span class="category-badge">${pkg.category}</span>
            </div>
            <p class="package-description">${pkg.description}</p>
            <div class="package-highlights">
                ${pkg.highlights.slice(0, 2).map(h => `
                    <div class="highlight-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        <span>${h}</span>
                    </div>
                `).join('')}
            </div>
            <div class="package-footer">
                <div class="package-price-info">
                    <div class="package-price-label">A partir de</div>
                    <div class="package-price">R$ ${pkg.price.toLocaleString('pt-BR')}</div>
                    <div class="package-duration">${pkg.duration}</div>
                </div>
                <button class="package-btn">Reservar</button>
            </div>
        </div>
    `;
    
    return card;
}

function getFilteredPackages() {
    const searchQuery = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    return travelPackages.filter(pkg => {
        const matchesSearch = pkg.destination.toLowerCase().includes(searchQuery) ||
                            pkg.country.toLowerCase().includes(searchQuery);
        const matchesCategory = currentCategory === 'all' || pkg.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
}

function filterPackages() {
    renderPackages();
}

function filterByCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.chip').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    renderPackages();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(fav => fav !== id);
    } else {
        favorites.push(id);
    }
    
    renderPackages();
}

// ============================================================================
// SCROLL
// ============================================================================

function initializeScrollButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================================================
// LOGIN
// ============================================================================

function handleLogin(event) {
    event.preventDefault();
    alert('Funcionalidade de login ainda não implementada. Este é um projeto de estudos!');
    return false;
}    `;
    document.body.appendChild(scriptMain);

    // Cleanup
    return () => {
      document.getElementById('viagemlux-styles')?.remove();
      document.getElementById('viagemlux-data')?.remove();
      document.getElementById('viagemlux-script')?.remove();
    };
  }, []);

  const htmlContent = `
    <!-- Header -->
    <header id="header" class="header">
        <div class="container-wide">
            <div class="header-content">
                <div class="logo" onclick="navigateTo('home')">
                    <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                    </svg>
                    <span class="logo-text">VIAGEMLUX</span>
                </div>

                <nav class="nav-desktop">
                    <button class="nav-link" onclick="navigateTo('home')" data-page="home">Início</button>
                    <button class="nav-link" onclick="navigateTo('catalogo')" data-page="catalogo">Destinos</button>
                    <button class="nav-link" onclick="navigateTo('login')" data-page="login">Conta</button>
                </nav>

                <button class="mobile-menu-btn" id="mobileMenuBtn">
                    <span class="hamburger"></span>
                </button>
            </div>

            <nav class="nav-mobile" id="mobileNav">
                <button class="nav-link-mobile" onclick="navigateTo('home')" data-page="home">Início</button>
                <button class="nav-link-mobile" onclick="navigateTo('catalogo')" data-page="catalogo">Destinos</button>
                <button class="nav-link-mobile" onclick="navigateTo('login')" data-page="login">Conta</button>
            </nav>
        </div>
    </header>

    <!-- Main Content -->
    <main id="mainContent">
        <!-- Home Page -->
        <div id="homePage" class="page active">
            <!-- Hero Section -->
            <section class="hero">
                <div class="hero-background">
                    <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600" alt="Destinos de Luxo" class="hero-image">
                    <div class="hero-overlay"></div>
                </div>
                <div class="container-wide">
                    <div class="hero-content">
                        <h1 class="hero-title">Experiências Extraordinárias</h1>
                        <p class="hero-subtitle">Destinos exclusivos para quem valoriza a excelência</p>
                        <button class="btn-hero" onclick="navigateTo('catalogo')">
                            Explorar Destinos
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            <!-- Stats Section -->
            <section class="stats-section">
                <div class="container">
                    <div class="stats-grid">
                        <div class="stat-item">
                            <div class="stat-number">50K+</div>
                            <div class="stat-label">Clientes Exclusivos</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">120+</div>
                            <div class="stat-label">Destinos Premium</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">15</div>
                            <div class="stat-label">Anos de Expertise</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">98%</div>
                            <div class="stat-label">Satisfação Garantida</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- About Section -->
            <section class="about-section">
                <div class="container">
                    <div class="about-content">
                        <div class="about-text">
                            <span class="section-label">Sobre Nós</span>
                            <h2 class="section-title">Excelência em Cada Detalhe</h2>
                            <p class="section-description">
                                Na ViagemLux, compreendemos que o luxo transcende o destino. É sobre a curadoria meticulosa, 
                                o atendimento impecável e a criação de momentos que permanecem na memória para sempre.
                            </p>
                            <p class="section-description">
                                Com mais de 15 anos de experiência no segmento de viagens exclusivas, oferecemos acesso 
                                privilegiado aos destinos mais refinados do mundo, sempre com o padrão de excelência que 
                                nossos clientes merecem.
                            </p>
                            <div class="features-list">
                                <div class="feature-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                        <polyline points="22 4 12 14.01 9 11.01"/>
                                    </svg>
                                    <span>Consultoria Personalizada 24/7</span>
                                </div>
                                <div class="feature-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                        <polyline points="22 4 12 14.01 9 11.01"/>
                                    </svg>
                                    <span>Acesso a Experiências Exclusivas</span>
                                </div>
                                <div class="feature-item">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                        <polyline points="22 4 12 14.01 9 11.01"/>
                                    </svg>
                                    <span>Garantia de Satisfação Total</span>
                                </div>
                            </div>
                        </div>
                        <div class="about-image">
                            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" alt="Luxo e Sofisticação">
                        </div>
                    </div>
                </div>
            </section>

            <!-- Testimonials -->
            <section class="testimonials-section">
                <div class="container">
                    <div class="testimonials-header">
                        <span class="section-label">Depoimentos</span>
                        <h2 class="section-title">Experiências Inesquecíveis</h2>
                    </div>
                    <div class="testimonials-grid">
                        <div class="testimonial-card">
                            <div class="quote-icon">"</div>
                            <p class="testimonial-text">
                                A ViagemLux transformou nossa lua de mel em Paris em uma experiência absolutamente mágica. 
                                Cada detalhe foi pensado com requinte e sofisticação. Impecável.
                            </p>
                            <div class="testimonial-author">
                                <strong>Marina Santos</strong>
                                <span>Empresária, São Paulo</span>
                            </div>
                        </div>
                        <div class="testimonial-card">
                            <div class="quote-icon">"</div>
                            <p class="testimonial-text">
                                Profissionalismo exemplar. A curadoria de experiências no Japão superou todas as expectativas. 
                                Voltaremos a viajar exclusivamente com a ViagemLux.
                            </p>
                            <div class="testimonial-author">
                                <strong>Carlos Oliveira</strong>
                                <span>Advogado, Rio de Janeiro</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA Section -->
            <section class="cta-section">
                <div class="container">
                    <div class="cta-content">
                        <h2>Pronto para sua próxima jornada exclusiva?</h2>
                        <p>Entre em contato com nossos especialistas e descubra destinos extraordinários</p>
                        <button class="btn-cta" onclick="navigateTo('catalogo')">
                            Consultar Destinos
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </section>
        </div>

        <!-- Catalog Page -->
        <div id="catalogoPage" class="page">
            <div class="catalog-hero">
                <div class="container">
                    <h1 class="page-title">Destinos Exclusivos</h1>
                    <p class="page-subtitle">Experiências curadas para viajantes exigentes</p>
                </div>
            </div>

            <div class="container">
                <!-- Search and Filters -->
                <div class="catalog-controls">
                    <div class="search-wrapper">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.35-4.35"/>
                        </svg>
                        <input type="text" id="searchInput" placeholder="Buscar destino..." oninput="filterPackages()">
                    </div>
                    <div class="filter-chips">
                        <button class="chip active" data-category="all" onclick="filterByCategory('all')">Todos</button>
                        <button class="chip" data-category="cultural" onclick="filterByCategory('cultural')">Cultural</button>
                        <button class="chip" data-category="praia" onclick="filterByCategory('praia')">Praia</button>
                        <button class="chip" data-category="aventura" onclick="filterByCategory('aventura')">Aventura</button>
                        <button class="chip" data-category="urbano" onclick="filterByCategory('urbano')">Urbano</button>
                    </div>
                </div>

                <div class="results-info">
                    <span id="resultsCount">Exibindo 6 destinos exclusivos</span>
                </div>

                <!-- Packages Grid -->
                <div class="packages-grid" id="packagesGrid">
                    <!-- Packages will be inserted here by JavaScript -->
                </div>

                <!-- No Results -->
                <div class="no-results" id="noResults" style="display: none;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <h3>Nenhum destino encontrado</h3>
                    <p>Tente ajustar sua busca ou explore outras categorias</p>
                </div>
            </div>
        </div>

        <!-- Login Page -->
        <div id="loginPage" class="page">
            <div class="login-hero">
                <div class="container">
                    <h1 class="page-title">Área do Cliente</h1>
                    <p class="page-subtitle">Acesse sua conta ViagemLux</p>
                </div>
            </div>

            <div class="container">
                <div class="login-container">
                    <div class="login-box">
                        <h2>Bem-vindo de volta</h2>
                        <p class="login-subtitle">Acesse sua conta para gerenciar suas reservas</p>

                        <form class="login-form" onsubmit="handleLogin(event)">
                            <div class="form-field">
                                <label>E-mail</label>
                                <input type="email" placeholder="seu@email.com" required>
                            </div>

                            <div class="form-field">
                                <label>Senha</label>
                                <input type="password" placeholder="Digite sua senha" required>
                            </div>

                            <div class="form-options">
                                <label class="checkbox">
                                    <input type="checkbox">
                                    <span>Manter conectado</span>
                                </label>
                                <a href="#" class="link">Esqueceu a senha?</a>
                            </div>

                            <button type="submit" class="btn-submit">Acessar Conta</button>

                            <p class="form-footer">
                                Novo cliente? <a href="#" class="link">Cadastre-se aqui</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-column">
                    <div class="footer-logo">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                        <span>VIAGEMLUX</span>
                    </div>
                    <p>Excelência em viagens de luxo desde 2010</p>
                </div>

                <div class="footer-column">
                    <h4>Destinos</h4>
                    <ul>
                        <li><a href="#">Europa</a></li>
                        <li><a href="#">Ásia</a></li>
                        <li><a href="#">América</a></li>
                        <li><a href="#">Oceania</a></li>
                    </ul>
                </div>

                <div class="footer-column">
                    <h4>Empresa</h4>
                    <ul>
                        <li><a href="#">Sobre</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Carreira</a></li>
                        <li><a href="#">Contato</a></li>
                    </ul>
                </div>

                <div class="footer-column">
                    <h4>Suporte</h4>
                    <ul>
                        <li><a href="#">Central de Ajuda</a></li>
                        <li><a href="#">Termos de Uso</a></li>
                        <li><a href="#">Privacidade</a></li>
                        <li><a href="#">FAQ</a></li>
                    </ul>
                </div>
            </div>

            <div class="footer-bottom">
                <p>© 2026 ViagemLux. Todos os direitos reservados.</p>
                <div class="footer-links">
                    <a href="#">Termos</a>
                    <a href="#">Privacidade</a>
                    <a href="#">Cookies</a>
                </div>
            </div>
        </div>
    </footer>

    <!-- Scroll to Top -->
    <button class="scroll-top" id="scrollTopBtn" onclick="scrollToTop()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="18 15 12 9 6 15"/>
        </svg>
    </button>

    <script src="data.js"></script>
    <script src="script.js"></script>
  `;

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </>
  );
}