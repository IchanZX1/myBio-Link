const express = require('express');
const router = express.Router();

// Data tautan
const links = [
  {
    id: 1,
    title: 'Saluran WhatsApp Nexa',
    description: 'Update & pengumuman resmi',
    icon: 'whatsapp',
    iconBg: 'linear-gradient(140deg,#25d366,#0a6d3b)',
    badge: 'OFFICIAL',
    badgeColor: 'official',
    url: 'https://whatsapp.com/channel/0029Vb7TkCcD38CStrAMMb3N',
  },
  {
    id: 2,
    title: 'Grup Bot Nexa',
    description: 'Komunitas & diskusi bot',
    icon: 'group',
    iconBg: 'linear-gradient(140deg,#38bdf8,#0369a1)',
    badge: null,
    url: 'https://chat.whatsapp.com/Figeaa78x9XAa6K6Wkd3d5?mode=gi_t',
  },
  {
    id: 3,
    title: 'NEXA REDEM',
    description: 'Redeem reward & hadiah eksklusif',
    icon: 'dollar',
    iconBg: 'linear-gradient(140deg,#fb923c,#b45309)',
    badge: 'NEW',
    badgeColor: 'new',
    url: 'https://whatsapp.com/channel/0029Vb7QoGaGE56qLZXp1H1j',
  },
];

const siteData = {
  name: 'NEXA INFO',
  tagline: 'PUSAT TAUTAN RESMI',
  status: 'ONLINE',
  year: new Date().getFullYear(),
  community: 'NEXA COMMUNITY',
};

// Home page
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Nexa Info - Pusat Tautan Resmi',
    site: siteData,
    links,
  });
});

module.exports = router;
