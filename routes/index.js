const express = require('express');
const router = express.Router();

// Data tautan
const links = [
  {
    id: 1,
    title: 'Saluran WhatsApp CHANZ',
    description: 'Update & pengumuman resmi',
    icon: 'whatsapp',
    iconBg: 'linear-gradient(140deg,#25d366,#0a6d3b)',
    category: 'Official Store Information',
    badge: 'OFFICIAL',
    badgeColor: 'official',
    url: 'https://chat.whatsapp.com/G7V6Ms9SYkfCxSEz5ZtNeQ',
  },
  {
    id: 2,
    title: 'Grup Bot CHANZ',
    description: 'Komunitas & diskusi bot',
    icon: 'group',
    iconBg: 'linear-gradient(140deg,#38bdf8,#0369a1)',
    category: 'Official Store Information',
    badge: null,
    url: 'https://chat.whatsapp.com/G7V6Ms9SYkfCxSEz5ZtNeQ',
  },
  {
    id: 3,
    title: 'Telegram CHANZ',
    description: 'Informasi resmi via Telegram',
    icon: 'telegram',
    iconBg: 'linear-gradient(140deg,#2aabee,#126ca8)',
    category: 'Official Store Information',
    badge: 'OFFICIAL',
    badgeColor: 'official',
    url: 'https://t.me/ichanxd',
  },
  {
    id: 4,
    title: 'Web Bot',
    description: 'Akses layanan bot berbasis web',
    icon: 'robot',
    iconBg: 'linear-gradient(140deg,#a78bfa,#4c1d95)',
    badge: 'BOT',
    badgeColor: 'bot',
    url: 'https://zxcoderid.web.id/',
  },
  {
    id: 5,
    title: 'Webstore ZXcoderID',
    description: 'Shop, store, dan market resmi',
    icon: 'store',
    iconBg: 'linear-gradient(140deg,#34d399,#047857)',
    badge: 'STORE',
    badgeColor: 'store',
    url: 'https://shop.zxcoderid.web.id/',
  },
  {
    id: 6,
    title: 'Auto Reaction Bot',
    description: 'Automate Reaction For Channel Whatsapp',
    icon: 'dollar',
    iconBg: 'linear-gradient(140deg,#fb923c,#b45309)',
    badge: 'NEW',
    badgeColor: 'new',
    url: 'https://auto-reaction.zxcoderid.web.id/',
  },
];

const siteData = {
  name: 'CHANZ INFO',
  tagline: 'PUSAT TAUTAN RESMI',
  status: 'ONLINE',
  year: new Date().getFullYear(),
  community: 'ZXcoderID COMMUNITY',
};

// Home page
router.get('/', (req, res) => {
  res.render('index', {
    title: 'CHANZ Info - Pusat Tautan Resmi',
    site: siteData,
    links,
  });
});

module.exports = router;
