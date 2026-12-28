// Everything the page says about the videos. job = which of the five colours it uses. tags = the filters it belongs to.
// Credits are honest: made by Praveen, made with AI, or made from a reference.
const V = (id, title, kind, job, tags, credit, w = 16, h = 9, silent = 0) => ({ id, title, kind, job, tags, credit, w, h, silent });
export const videos = [
  V('toko-launch', 'Toko Menus launch film', 'Product launch', 'motion', 'Motion Launch', 'Edit by Praveen. Sound made with Claude (AI).'),
  V('moon', 'Destroying the Moon', 'Vox style editing', 'edit', 'Editing Documentary', 'Edited by Praveen from a reference, in a trending style.', 9, 16),
  V('robots', 'Paper robots', 'Motion graphics intro', 'motion', 'Motion', 'Motion graphics intro editing by Praveen.'),
  V('shannon', 'Claude Shannon', 'Documentary editing', 'edit', 'Editing Documentary', 'Made by Praveen.', 9, 16),
  V('fizz', 'Fizz Coffee', 'App launch with sound effects', 'motion', 'Motion Launch', 'Made by Praveen.'),
  V('wine', 'The wine puzzle', 'Illustration and motion graphics', 'motion', 'Motion Illustration', 'Made by Praveen in Adobe Illustrator and After Effects.', 9, 16),
  V('cuts', 'Fast cuts', 'Beat sync and velocity edits', 'edit', 'Editing', 'Made by Praveen.'),
  V('discipline', 'Discipline', 'Faceless video editing', 'edit', 'Editing', 'Made by Praveen.', 9, 16),
  V('darkside', 'Dark Side of the Moon', 'Documentary edit', 'edit', 'Editing Documentary', 'Edited by Praveen from a reference, in a trending style.'),
  V('science', 'Light and the brain', 'Illustrated explainer', 'motion', 'Motion Illustration', 'Made by Praveen.', 9, 16),
  V('elon', 'Elon Musk', 'Story edit', 'edit', 'Editing Documentary', 'Edited by Praveen from a reference, in a trending style.'),
  V('bank', 'The secret bank meeting', 'History documentary', 'edit', 'Editing Documentary', 'Made by Praveen.', 9, 16),
  V('nobel', 'Brain cells on and off', 'AI video and editing', 'edit', 'Editing AI', 'Edited by Praveen, with AI pictures.', 9, 16),
  V('river-ai', 'The river, finished shot', 'Blender shot with an AI look', 'shoot', '3D AI', 'Blender shot by Praveen. Look made with AI (PixVerse).'),
  V('blueprint', 'Flying blueprint', 'Drawing in motion', 'motion', 'Motion Illustration', 'Made by Praveen.', 16, 9, 1),
  V('coffee', 'Coffee app', 'Figma and animation', 'motion', 'Motion Launch', 'App screens from a Figma community design. Animated by Praveen.', 16, 9, 1),
  V('river', 'The river, in clay', 'Blender film plan', 'shoot', '3D', 'Made in Blender by Praveen.', 16, 9, 1),
  V('river-clay', 'The river, before', 'One shot in plain clay', 'shoot', '3D', 'Made in Blender by Praveen.', 16, 9, 1),
  V('keyboard', 'Keyboard, from words to 3D', 'Screen film', 'edit', '3D AI', 'Edited by Praveen. The keyboard was designed with Claude (AI).', 1, 1, 1),
  V('toko-explainer', 'Toko Menus explainer', 'App explainer', 'market', 'Launch AI', 'Made with Claude (AI).'),
  V('toko-restaurants', 'Toko Menus for restaurants', '3D film', 'market', '3D Launch AI', 'Made with Claude (AI).'),
  V('toko-sweets', 'Toko Menus for sweet shops', 'Business Reel', 'market', 'Launch AI', 'Made with Claude (AI). Voices from ElevenLabs.', 9, 16),
  V('shop', 'Open at night', 'UGC style sample', 'market', 'UGC AI', 'Sample made in After Effects with Claude (AI). Free Pexels video, ElevenLabs voice. Not a real customer.', 9, 16),
  V('ugc', 'My order came', 'UGC style sample', 'market', 'UGC AI', 'Sample edit made with Claude (AI) from free Pexels video. Not a real customer.', 9, 16),
];
export const rows = [
  ['toko-launch', 'moon', 'robots', 'shannon', 'fizz', 'wine', 'cuts', 'discipline', 'darkside', 'science'],
  ['elon', 'bank', 'river-ai', 'nobel', 'blueprint', 'toko-sweets', 'coffee', 'shop', 'keyboard', 'toko-restaurants', 'ugc', 'toko-explainer'],
];
export const filters = [['All', 'All'], ['Motion', 'Motion graphics'], ['Editing', 'Editing'], ['Documentary', 'Documentary'], ['Launch', 'Launch films'], ['Illustration', 'Illustration'], ['3D', '3D'], ['AI', 'Made with AI'], ['UGC', 'UGC style']];
// r, b, h = where the picture stands in the card. see = videos or places to go
export const jobs = [
  { key: 'script', name: 'Script writing', pic: 'write', at: '--r:0;--b:3%;--h:73%', text: 'The idea first, then the words. I wrote the scripts for Amrutha Food Hub.', see: [['#numbers', 'See the numbers']] },
  { key: 'shoot', name: 'Shooting', pic: 'shoot', at: '--r:7%;--b:3%;--h:84%', extra: ['t-clap', 'left:5%;bottom:7%;width:29%;height:auto;rotate:-7deg'], text: 'I shot the videos for Amrutha Food Hub, then edited and posted them.', see: [['#numbers', 'See the numbers']] },
  { key: 'edit', name: 'Editing', pic: 'edit', at: '--r:-14%;--b:3%;--h:74%', text: 'Rhythm, cuts and sound. Documentary, Vox style, beat sync and faceless videos.', see: ['shannon', 'moon', 'cuts'] },
  { key: 'motion', name: 'Motion graphics', pic: 'move', at: '--r:-4%;--b:2%;--h:75%', text: 'Launch films, product animation, explainers and Reels. This is my job today.', see: ['robots', 'fizz', 'wine'] },
  { key: 'market', name: 'Digital marketing', pic: 'market', at: '--r:0;--b:2%;--h:84%', text: 'Meta Ads, SEO, Reels, scripts and content plans. 40K+ followers in about 3 months, on my own pages.', see: [['#numbers', 'See the numbers']] },
];
export const tools = [['Ae', 'After Effects', '#00005b', '#a6a6ff'], ['Pr', 'Premiere Pro', '#00005b', '#e2a0ff'], ['Ps', 'Photoshop', '#001e36', '#31a8ff'], ['Ai', 'Illustrator', '#330000', '#ff9a00'], ['Cc', 'CapCut Pro', '#f6f5f0', '#14120e'], ['Fi', 'Figma', '#f24e1e', '#fff'], ['Bl', 'Blender', '#ea7600', '#14120e'], ['El', 'ElevenLabs', '#f6f5f0', '#14120e']];
export const needs = ['Launch film', 'Motion graphics', 'Video editing', 'Reels', 'Scripts', 'Shooting', 'Marketing', 'A full-time role'];
