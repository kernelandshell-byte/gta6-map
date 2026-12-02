/* In-game style blips for the NLM GTA 6 map: dark disc, coloured ring per group, white glyph. 24x24 glyph space. */
(function () {
  'use strict';
  var G = {
    burst: [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M12 12 L10.8 7.5 Q12 3.4 13.2 7.5 Z" transform="rotate(' + a + ' 12 12)"/>'; }).join(''),
    card: '<rect x="7" y="4.5" width="10" height="15" rx="1.6" transform="rotate(-10 12 12)"/><rect x="9.3" y="7.3" width="5.4" height="5" rx=".6" fill="#17181c" transform="rotate(-10 12 12)"/>',
    book: '<path d="M4.5 6.5c2.6-.9 5-.6 7 .9v11c-2-1.4-4.4-1.8-7-.9zM19.5 6.5c-2.6-.9-5-.6-7 .9v11c2-1.4 4.4-1.8 7-.9z"/>',
    watch: '<rect x="9" y="3.5" width="6" height="17" rx="2"/><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="3.4" fill="#17181c"/><path d="M12 10v2.4l1.4 1" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    brush: '<path d="M16.8 4.2l3 3-7.6 7.6-3-3z"/><path d="M8.3 12.6l3.1 3.1c-.3 2.6-2.7 4.4-6.4 4.1.9-1.1 1-2.2 1-3.2 0-2 .9-3.4 2.3-4z"/>',
    spray: '<rect x="8" y="9" width="8" height="11" rx="1.5"/><rect x="10" y="6" width="4" height="3"/><circle cx="17.5" cy="4.5" r=".9"/><circle cx="19.5" cy="6.5" r=".9"/><circle cx="19.8" cy="3.6" r=".9"/>',
    note: '<path d="M10 5.5l9-2v11.2a2.8 2.4 0 1 1-1.6-2.2V7.3L11.6 8.6v8.1A2.8 2.4 0 1 1 10 14.5z"/>',
    meteor: '<circle cx="15.5" cy="15.5" r="4.3"/><path d="M4 4l8.2 6.4-1.6 1.6zM7 3.5l7 5.6-1 1zM3.5 7l5.6 7-1 1z"/>',
    anchor: '<circle cx="12" cy="5.6" r="2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M11 7.4h2V18h-2z"/><path d="M5 13c0 4 3.4 6.5 7 6.5s7-2.5 7-6.5l-2 1.2c-.4 2.6-2.4 3.9-5 3.9s-4.6-1.3-5-3.9z"/><path d="M8.5 10h7v1.6h-7z"/>',
    question: '<path d="M8.6 8.8C8.6 6.3 10.2 5 12.2 5c2.1 0 3.6 1.3 3.6 3.2 0 2.7-3 2.8-3 5.6h-2.1c0-3.6 3-3.7 3-5.5 0-.9-.6-1.5-1.5-1.5-1 0-1.6.7-1.6 2zM10.6 15.6h2.2v2.4h-2.2z"/>',
    safe: '<rect x="4.5" y="5" width="15" height="14" rx="1.5"/><circle cx="12" cy="12" r="4" fill="#17181c"/><circle cx="12" cy="12" r="1.4"/><path d="M12 8.6v1.2M15.4 12h-1.2M12 15.4v-1.2M8.6 12h1.2" stroke="#fff" stroke-width="1"/>',
    atm: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><rect x="7" y="13" width="10" height="6" rx=".8"/><path d="M12.6 7.3v.9c1 .2 1.6.8 1.7 1.6h-1.2c-.1-.4-.4-.6-.9-.6s-.8.2-.8.5.3.5 1.1.7c1.3.3 1.9.8 1.9 1.7 0 .8-.6 1.4-1.8 1.6v.9h-1v-.9c-1.1-.2-1.8-.9-1.8-1.8h1.2c.1.5.5.8 1.1.8.6 0 .9-.2.9-.6 0-.3-.3-.5-1.2-.7-1.2-.3-1.8-.8-1.8-1.6s.6-1.4 1.6-1.6v-.9z" fill="#17181c"/>',
    gem: '<path d="M7.5 5h9l3.5 4.5L12 20 4 9.5z"/><path d="M4 9.5h16M9.5 5l2.5 4.5L14.5 5M12 9.5V20" stroke="#17181c" stroke-width="1" fill="none"/>',
    bank: '<path d="M12 3.5l8.5 4.5v1.5h-17V8z"/><path d="M5.5 10.5h2v6h-2zM9.4 10.5h2v6h-2zM12.6 10.5h2v6h-2zM16.5 10.5h2v6h-2zM3.5 17.5h17v2.5h-17z"/>',
    ring: '<circle cx="12" cy="14" r="5.6" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M9.5 3.5h5l1.5 2.5-4 3-4-3z"/>',
    cash: '<rect x="3" y="7" width="18" height="10" rx="1.2"/><circle cx="12" cy="12" r="2.6" fill="#17181c"/><path d="M5 9h2M17 15h2" stroke="#17181c" stroke-width="1.4"/>',
    gun: '<path d="M3.5 8h15l1.5-1.5h1v4h-6.5l-1 1.5H11l-1.3 6.5H5.5l1.4-6.5H3.5z"/><path d="M11 12.5c.4 1.3 1.6 1.5 2.5 1.2" stroke="#fff" stroke-width="1.2" fill="none"/>',
    shirt: '<path d="M8.8 4L4 6.8l1.8 3.8 2-1V20h8.4V9.6l2 1 1.8-3.8L15.2 4c-.6 1.4-1.8 2.2-3.2 2.2S9.4 5.4 8.8 4z"/>',
    shoe: '<path d="M3.5 9.5c2.5.3 4.2-.6 5.5-3l2 .4c-.3 1.3.4 2.3 2.2 2.6l5.8 2.4c1.5.6 1.9 2.5 1.6 4.1H3.5z"/><path d="M3.5 17h17v1.8h-17z"/>',
    scissors: '<circle cx="7" cy="17" r="2.6" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="17" cy="17" r="2.6" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M8.6 15L16.5 4M15.4 15L7.5 4" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>',
    tattoo: '<path d="M14.5 3.5l6 6-1.4 1.4-1.1-1.1-6.6 6.6-2.8-2.8 6.6-6.6-1.1-1.1z"/><path d="M8 13.4l2.6 2.6-1.8 1.8-2.6-2.6zM6.7 16.9l.4.4L4 20.4l-.4-.4z"/>',
    tv: '<rect x="3.5" y="6.5" width="17" height="11" rx="1.5"/><rect x="5.5" y="8.5" width="13" height="7" rx=".6" fill="#17181c"/><path d="M8.5 3.5L12 6.3l3.5-2.8M8 19.5h8" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    basket: '<path d="M3.5 9.5h17l-2 9.5h-13z"/><path d="M7.5 9.5L10 4.5M16.5 9.5L14 4.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M9 12v4.5M12 12v4.5M15 12v4.5" stroke="#17181c" stroke-width="1.3"/>',
    bottle: '<path d="M10.5 3.5h3v3.6c1.6.8 2.5 2.2 2.5 4V20.5H8V11.1c0-1.8.9-3.2 2.5-4z"/><rect x="9" y="12" width="6" height="4.5" fill="#17181c"/>',
    glass: '<path d="M5 4.5h14L13.2 12v6.2l3.3 1.3v1H7.5v-1l3.3-1.3V12z"/><path d="M8 7h8" stroke="#17181c" stroke-width="1.2"/>',
    disco: '<circle cx="12" cy="13" r="6.5"/><path d="M12 3.5v3M5.5 13h13M12 6.5v13M7.2 9h9.6M7.2 17h9.6" stroke="#17181c" stroke-width="1"/>',
    cup: '<path d="M5 8.5h11v5.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.3 2.3 0 0 1 0 4.6H16" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M8.5 3.5c-.8 1 .8 1.6 0 2.8M11.5 3.5c-.8 1 .8 1.6 0 2.8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    burger: '<path d="M4.5 10.5C4.5 6.8 7.8 5 12 5s7.5 1.8 7.5 5.5z"/><rect x="3.8" y="11.6" width="16.4" height="2.4" rx="1.2"/><path d="M4.5 15.2h15v1.3a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5z"/>',
    cart: '<path d="M4 6.5h16v3c0 1-1 1.6-2 1.6s-2-.6-2-1.6c0 1-1 1.6-2 1.6s-2-.6-2-1.6c0 1-1 1.6-2 1.6s-2-.6-2-1.6c0 1-1 1.6-2 1.6s-2-.6-2-1.6z"/><path d="M5.5 12h13v5.5h-13z"/><circle cx="8" cy="19.2" r="1.4"/><circle cx="16" cy="19.2" r="1.4"/>',
    fuel: '<rect x="4.5" y="4" width="9" height="16" rx="1.2"/><rect x="6.3" y="6" width="5.4" height="4" rx=".5" fill="#17181c"/><path d="M13.5 9h2.2c.9 0 1.5.6 1.5 1.5v6c0 .6.4 1 1 1s1-.4 1-1V8.3L17 6.2" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>',
    plug: '<path d="M13.2 3.5L6.5 13h4.3l-1.6 7.5L17.5 10H13z"/>',
    wrench: '<path d="M14.8 3.6a4.8 4.8 0 0 0-4.6 6.3L3.9 16.2a1.9 1.9 0 0 0 2.7 2.7l6.3-6.3a4.8 4.8 0 0 0 6.3-4.6l-2.6 2.6-2.9-.7-.7-2.9z"/>',
    spraycan: '<rect x="7" y="8.5" width="8" height="12" rx="1.6"/><rect x="9" y="5.5" width="4" height="3"/><path d="M15.5 6.5l4-1.5M15.5 8l4.5.5M15.5 5l3-2.5" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>',
    drop: '<path d="M12 3.5c3.2 4.6 5.6 7.7 5.6 10.7a5.6 5.6 0 0 1-11.2 0c0-3 2.4-6.1 5.6-10.7z"/>',
    garage: '<path d="M12 3.5L20.5 9v11h-17V9z"/><rect x="7" y="12" width="10" height="8" fill="#17181c"/><path d="M7 14.3h10M7 16.6h10" stroke="#fff" stroke-width="1"/>',
    car: '<path d="M5.2 10.5l1.8-4.2c.3-.7 1-1.1 1.7-1.1h6.6c.7 0 1.4.4 1.7 1.1l1.8 4.2c1 .3 1.7 1.2 1.7 2.3V17H3.5v-4.2c0-1.1.7-2 1.7-2.3z"/><path d="M7.2 10.2l1.2-3h7.2l1.2 3z" fill="#17181c"/><rect x="4.5" y="16.5" width="3.5" height="3" rx="1"/><rect x="16" y="16.5" width="3.5" height="3" rx="1"/>',
    key: '<circle cx="8" cy="12" r="4.3"/><circle cx="7.2" cy="12" r="1.5" fill="#17181c"/><path d="M11.6 10.9H21v2.4h-1.6v2.4h-2v-2.4h-1.5v1.9h-2v-1.9h-2.3z"/>',
    bus: '<rect x="5" y="3.5" width="14" height="15" rx="2.5"/><rect x="6.8" y="6" width="10.4" height="5.5" rx=".6" fill="#17181c"/><circle cx="8.3" cy="15" r="1.2" fill="#17181c"/><circle cx="15.7" cy="15" r="1.2" fill="#17181c"/><rect x="6.5" y="18" width="2.5" height="2.5" rx=".6"/><rect x="15" y="18" width="2.5" height="2.5" rx=".6"/>',
    train: '<rect x="6" y="3" width="12" height="14" rx="3"/><rect x="7.8" y="5.5" width="8.4" height="4.5" rx=".6" fill="#17181c"/><circle cx="9.2" cy="13.5" r="1.1" fill="#17181c"/><circle cx="14.8" cy="13.5" r="1.1" fill="#17181c"/><path d="M8.5 17l-2.5 3.5M15.5 17l2.5 3.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
    boat: '<path d="M11 3.5v9H5.5z"/><path d="M12.6 5l5.4 7.5h-5.4z"/><path d="M3 14h18l-2.6 4.5H5.6z"/>',
    ball: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16M6.3 6.3c2.8 2.6 2.8 8.8 0 11.4M17.7 6.3c-2.8 2.6-2.8 8.8 0 11.4" stroke="#17181c" stroke-width="1.2" fill="none"/>',
    eight: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="11" r="3.8" fill="#17181c"/><text x="12" y="13.7" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="6.4" fill="#fff">8</text>',
    target: '<circle cx="12" cy="12" r="8" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="1.6"/>',
    dumbbell: '<rect x="3" y="9" width="2.6" height="6" rx=".6"/><rect x="5.6" y="7" width="3" height="10" rx=".8"/><rect x="18.4" y="9" width="2.6" height="6" rx=".6"/><rect x="15.4" y="7" width="3" height="10" rx=".8"/><rect x="8.6" y="10.8" width="6.8" height="2.4"/>',
    lotus: '<path d="M12 5c1.8 2 2.6 4.2 2.6 6.4S13.8 15.6 12 17c-1.8-1.4-2.6-3.4-2.6-5.6S10.2 7 12 5z"/><path d="M4 10.5c2.6 0 5 1.6 6.4 4.2.4.8.7 1.5.8 2.3-3.6.1-6.6-2.4-7.2-6.5zM20 10.5c-2.6 0-5 1.6-6.4 4.2-.4.8-.7 1.5-.8 2.3 3.6.1 6.6-2.4 7.2-6.5z"/><path d="M5 19h14" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    flag: '<path d="M7 3.5h1.8v17H7z"/><path d="M8.8 4l9.2 3.6-9.2 3.8z"/><ellipse cx="9.5" cy="20" rx="5" ry="1.2"/>',
    joystick: '<rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M11 7.5h2V14h-2z"/><circle cx="12" cy="6" r="2.8"/><circle cx="16.5" cy="12.6" r="1.2"/>',
    ramp: '<path d="M3 19.5L17 9.5v10z"/><path d="M14.5 5.5c1.4-1 3.4-.7 4.4.7l1.5 2.2" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="6.5" cy="12" r="1.6"/><circle cx="11" cy="8.6" r="1.6"/>',
    chute: '<path d="M3.5 10.5C3.5 6 7.3 3.5 12 3.5s8.5 2.5 8.5 7z"/><path d="M4 10.8l6.5 6.2M20 10.8L13.5 17M12 10.8V17" stroke="#fff" stroke-width="1.1"/><rect x="10" y="16.5" width="4" height="4.5" rx="1"/>',
    knife: '<path d="M4 18.5L17.5 5c1.2 1.6 1.4 3.8.3 5.6L9.2 19.2z"/><path d="M3.5 19l2.2 2.2 2-2-2.2-2.2z"/>',
    drone: '<rect x="9" y="10" width="6" height="4" rx="1"/><path d="M6 7l3.5 3.5M18 7l-3.5 3.5M6 17l3.5-3.5M18 17l-3.5-3.5" stroke="#fff" stroke-width="1.6"/><ellipse cx="6" cy="6.5" rx="3" ry="1"/><ellipse cx="18" cy="6.5" rx="3" ry="1"/><ellipse cx="6" cy="17.5" rx="3" ry="1"/><ellipse cx="18" cy="17.5" rx="3" ry="1"/>',
    checker: '<path d="M6 3.5h1.8v17H6z"/><rect x="7.8" y="4" width="11" height="8"/><path d="M7.8 4h2.75v2.67H7.8zM13.3 4h2.75v2.67H13.3zM10.55 6.67h2.75v2.67h-2.75zM16.05 6.67h2.75v2.67h-2.75zM7.8 9.33h2.75V12H7.8zM13.3 9.33h2.75V12H13.3z" fill="#17181c"/>',
    paw: '<ellipse cx="12" cy="15.5" rx="4.4" ry="3.8"/><ellipse cx="6.2" cy="10.3" rx="1.8" ry="2.3"/><ellipse cx="9.6" cy="6.6" rx="1.8" ry="2.4"/><ellipse cx="14.4" cy="6.6" rx="1.8" ry="2.4"/><ellipse cx="17.8" cy="10.3" rx="1.8" ry="2.3"/>',
    crash: '<path d="M12 2.5l1.6 4.6 4.6-2-2 4.6 4.8 1.4-4.4 2.4 2.8 4.1-4.9-.8-.2 4.7-2.3-4.1-3.7 3.1.6-4.9-4.9.4 3.6-3.4L3.5 8.9l4.8-.4-.9-4.8 3.6 3.2z"/>',
    skull: '<path d="M12 3.5c4.4 0 7.5 3 7.5 7 0 2.4-1.1 4.2-2.9 5.2v3.3h-2.3v-1.8h-1.4V19h-1.8v-1.8h-1.4V19H7.4v-3.3C5.6 14.7 4.5 12.9 4.5 10.5c0-4 3.1-7 7.5-7z"/><circle cx="9" cy="11" r="2" fill="#17181c"/><circle cx="15" cy="11" r="2" fill="#17181c"/><path d="M12 13.2l1 2h-2z" fill="#17181c"/>',
    briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="1.6"/><path d="M9 7.5V5.6c0-.6.5-1.1 1.1-1.1h3.8c.6 0 1.1.5 1.1 1.1v1.9" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M3.5 12.5h17" stroke="#17181c" stroke-width="1.3"/><rect x="10.5" y="11.3" width="3" height="2.6" rx=".5" fill="#17181c"/>',
    alert: '<path d="M10.7 4.2h2.6l-.5 10.3h-1.6zM10.6 16.5h2.8v2.8h-2.8z"/>',
    bridge: '<path d="M2.5 9.5h19v2h-19z"/><path d="M4 11.5v8h2.5v-3a5.5 5.5 0 0 1 11 0v3H20v-8z"/><path d="M5 9.5L7.5 5h9L19 9.5" stroke="#fff" stroke-width="1.4" fill="none"/>',
    bird: '<path d="M14.5 3.5c1.8 0 3 1.2 3 2.6 0 .6-.2 1.1-.5 1.5l2.5.6-2.6 1c-.4 1.6-1.4 2.8-2.9 3.6l1 7.2h-1.5l-1.2-6.6c-.4.1-.9.1-1.3.1C7.4 13.5 4.5 11 4 7.5c2 1.6 4.6 2 7 1.4.6-3.3 1.7-5.4 3.5-5.4z"/><circle cx="15.3" cy="6" r=".8" fill="#17181c"/>',
    fish: '<path d="M3 12c2.6-3.6 6-5.4 9.5-5.4 3 0 5.4 1.6 6.8 3.6L21.5 7v10l-2.2-3.2c-1.4 2-3.8 3.6-6.8 3.6C9 17.4 5.6 15.6 3 12z"/><circle cx="8" cy="11" r="1.2" fill="#17181c"/>',
    chest: '<path d="M4 10.5h16V19H4z"/><path d="M4 10.5C4 7 6 5 9 5h6c3 0 5 2 5 5.5z"/><path d="M4 11.5h16" stroke="#17181c" stroke-width="1.4"/><rect x="10.5" y="10" width="3" height="4" rx=".6" fill="#17181c"/>',
    badge: '<path d="M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9.5-4.1-1.8-7-5.3-7-9.5V6z"/><path d="M12 7.5l1.3 2.7 3 .4-2.2 2.1.5 3L12 14.3l-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#17181c"/>',
    cross: '<path d="M9.3 3.5h5.4v5.8h5.8v5.4h-5.8v5.8H9.3v-5.8H3.5V9.3h5.8z"/>',
    house: '<path d="M12 3.5L21 11h-2.5v9.5h-13V11H3z"/><rect x="10" y="14" width="4" height="6.5" fill="#17181c"/>'
  };
  var GROUP_COLORS = {
    'Collectibles': '#ff4fa3', 'Exploration': '#b38bff', 'Robberies': '#ff5a4f', 'Shops': '#4fb3ff',
    'Food & Drink': '#ffa53a', 'Vehicles': '#ffd23a', 'Transport': '#36d6c3', 'Activities': '#62d96b',
    'Stunts': '#a874ff', 'Racing': '#2fd1ff', 'Illegal Operations': '#d43c3c', 'Events': '#e8e8e8', 'Services': '#7d9cff'
  };
  var CAT_GLYPH = {
    waink_landmarks: 'burst', waink_curiosities: 'burst', waink_sculptures: 'burst', waink_billboards: 'burst',
    cards: 'card', magazines: 'book', watches: 'watch', murals: 'brush', street_art: 'spray', playlists: 'note', meteorites: 'meteor',
    underwater: 'anchor', easter_eggs: 'question', safes: 'safe', atms: 'atm', jewelry: 'gem', banks: 'bank', big_banks: 'bank',
    pawn: 'ring', payday: 'cash', ammunation: 'gun', clothes_casual: 'shirt', clothes_foot: 'shoe', clothes_sport: 'shirt',
    clothes_souvenir: 'shirt', clothes_formal: 'shirt', thrift: 'shirt', hair: 'scissors', tattoo: 'tattoo', electronics: 'tv',
    convenience: 'basket', liquor: 'bottle', bars: 'glass', clubs: 'disco', cafes: 'cup', fast_food: 'burger', street_food: 'cart',
    gas: 'fuel', chargers: 'plug', mod_shop: 'wrench', pay_spray: 'spraycan', car_wash: 'drop', garages: 'garage', standout: 'car',
    rentals: 'key', bus: 'bus', trains: 'train', ferries: 'boat', hoops: 'ball', pool: 'eight', ranges: 'target', gyms: 'dumbbell',
    meditations: 'lotus', golf: 'flag', minigolf: 'flag', arcade: 'joystick', stunt_jumps: 'ramp', base_jumps: 'chute',
    knife_flights: 'knife', drones: 'drone', race_challenges: 'checker', animal_crackers: 'paw', hit_n_run: 'crash',
    raceways: 'checker', criminals: 'skull', operations: 'briefcase', encounters: 'alert',
    under_bridge: 'bridge', flamingos: 'bird', fishing: 'fish', no_flusher: 'spray', book_swaps: 'book', kenton: 'chest', towables: 'atm',
    unique_weapons: 'gun', vehicle_requests: 'car', police: 'badge', hospitals: 'cross', marinas: 'boat', safehouses: 'house'
  };
  function svg(cat, group, size) {
    var g = G[CAT_GLYPH[cat]] || G.alert, ring = GROUP_COLORS[group] || '#fff';
    return '<svg viewBox="0 0 32 32" width="' + (size || 26) + '" height="' + (size || 26) + '" aria-hidden="true"><circle cx="16" cy="16" r="14.4" class="bg" fill="#17181c" stroke="' + ring + '" stroke-width="2.2"/><g class="gl" fill="#fff" transform="translate(4 4)">' + g + '</g></svg>';
  }
  var cache = {};
  function url(cat, group) {
    var k = cat + '|' + group;
    if (!cache[k]) cache[k] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(cat, group, 52).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
    return cache[k];
  }
  window.NLM_ICONS = { svg: svg, url: url, colors: GROUP_COLORS, glyphFor: function (c) { return CAT_GLYPH[c]; } };
})();
