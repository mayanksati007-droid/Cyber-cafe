import { QuoteItem, TrackInfo } from '../types';

export const NOSTALGIC_QUOTES: QuoteItem[] = [
  {
    id: '1',
    text: '"Remember waiting 15 minutes for a single 200KB image to load line by line?"',
    author: 'Cabin #04 Regular',
    year: '1999',
    tag: '56k Life',
  },
  {
    id: '2',
    text: '"Fire in the hole! LAN party on Mansion map starting in 5 minutes on PC-08!"',
    author: 'CS 1.6 Squad',
    year: '2001',
    tag: 'LAN Gaming',
  },
  {
    id: '3',
    text: '"ASL Plz? Add me on Yahoo Messenger: cool_guy_99@yahoo.com"',
    author: 'Chat Room Explorer',
    year: '2000',
    tag: 'Yahoo Chat',
  },
  {
    id: '4',
    text: '"Bhaiya 1 ghante ka recharge kar do, 20 rupaye cash. Aur Maggi bhi de dena!"',
    author: 'After-School Gang',
    year: '2002',
    tag: 'Cafe Memories',
  },
  {
    id: '5',
    text: '"Don\'t pick up the landline phone! You\'ll disconnect my Napster download!"',
    author: 'MP3 Collector',
    year: '1998',
    tag: 'Dial-Up War',
  },
  {
    id: '6',
    text: '"Insert Floppy Disk A:\\ to copy your school project document before timer expires."',
    author: 'Cyber Cafe Operator',
    year: '1999',
    tag: 'Storage Retro',
  },
  {
    id: '7',
    text: '"Welcome to Orkut & MSN Messenger. Custom status: Listening to Vengaboys..."',
    author: 'Nostalgia Log',
    year: '2003',
    tag: 'Early Social',
  }
];

export const CAFE_PLAYLIST_ID = 'RDATgifqdGhlIGJlc3Qgb2YgOTBz';

export const DEFAULT_PLAYLIST_TRACKS: TrackInfo[] = [
  {
    id: '1',
    title: 'Blue (Da Ba Dee)',
    artist: 'Eiffel 65',
    duration: '03:40',
    youtubeId: '68ugkg9ReZw'
  },
  {
    id: '2',
    title: 'Boom, Boom, Boom, Boom!!',
    artist: 'Vengaboys',
    duration: '03:22',
    youtubeId: 'llyiQ4I-mcQ'
  },
  {
    id: '3',
    title: 'Around The World (La La La La La)',
    artist: 'ATC',
    duration: '03:35',
    youtubeId: 'IRvGZffXhfk'
  },
  {
    id: '4',
    title: 'Sandstorm',
    artist: 'Darude',
    duration: '03:45',
    youtubeId: 'y6120QOlsfU'
  },
  {
    id: '5',
    title: 'Barbie Girl',
    artist: 'Aqua',
    duration: '03:16',
    youtubeId: 'ZyhrYis509A'
  },
  {
    id: '6',
    title: 'Rhythm Is a Dancer',
    artist: 'Snap!',
    duration: '03:41',
    youtubeId: 'KkhGkRyg8m0'
  },
  {
    id: '7',
    title: 'What Is Love',
    artist: 'Haddaway',
    duration: '04:29',
    youtubeId: 'HEXWRTEbj1I'
  },
  {
    id: '8',
    title: 'The Rhythm of the Night',
    artist: 'Corona',
    duration: '04:24',
    youtubeId: 'u3ltZmI546Q'
  },
  {
    id: '9',
    title: 'Scatman (Ski-Ba-Bop-Ba-Dop-Bop)',
    artist: 'Scatman John',
    duration: '03:30',
    youtubeId: 'Hy8kmNEo1i8'
  },
  {
    id: '10',
    title: 'Better Off Alone',
    artist: 'Alice Deejay',
    duration: '03:36',
    youtubeId: 'Lgs9OI23s8M'
  }
];

export const INITIAL_YAHOO_MESSAGES = [
  { sender: 'cyber_star99', text: 'Hey!! ASL plz?', time: '16:42' },
  { sender: 'xX_n00b_killer_Xx', text: 'bro setup CS 1.6 de_dust2 server fast!', time: '16:43' },
  { sender: 'angel_priya2000', text: 'brb mom is using landline phone :-)', time: '16:45' },
  { sender: 'cafe_operator', text: 'Your time on Cabin #07 has 15 minutes left.', time: '16:48' }
];

export const CS_RADIO_COMMANDS = [
  { cmd: 'Fire in the hole!', icon: '💣' },
  { cmd: 'Roger that!', icon: '📻' },
  { cmd: 'Affirmative!', icon: '👍' },
  { cmd: 'Enemy spotted!', icon: '🎯' },
  { cmd: 'Bomb has been planted!', icon: '⚠️' },
  { cmd: 'Sector Clear!', icon: '✅' }
];

export const RETRO_FAVORITES_LINKS = [
  { name: 'Google (1998 Beta)', url: 'https://google.com', snippet: 'Search the Web using 10,000 pages index' },
  { name: 'Yahoo! Search & Chat', url: 'https://yahoo.com', snippet: 'Directory, Mail, Finance, Games & Chatrooms' },
  { name: 'Miniclip Flash Games', url: 'https://miniclip.com', snippet: 'Play 8-Ball Pool, Bush Shootout & Heli Attack' },
  { name: 'Altavista Digital Search', url: 'https://altavista.com', snippet: 'The most powerful web index of the 20th century' },
  { name: 'Napster MP3 Sharing', url: 'https://napster.com', snippet: 'Peer-to-peer audio file sharing revolution' }
];
