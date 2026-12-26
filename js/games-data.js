/**
 * Parlour Suite catalog & fallback release metadata.
 * Live version numbers, release notes, APK sizes, and direct download links are
 * refreshed automatically on page load via the GitHub Releases REST API.
 */
window.PARLOUR_GAMES = [
  {
    slug: "jigsaw",
    repo: "Parlour-Jigsaw",
    webUrl: "https://sf49ers64.github.io/Parlour-Jigsaw/",
    title: "Parlour - Jigsaw",
    tagline: "Interlocking puzzles & solo classical piano",
    description:
      "Pull up a chair at a green baize table and assemble 50 hand-picked artworks, expansion packs, or your own photos—from a 9-piece warm-up to a 500-piece Grand Salon, backed by a calm solo-piano soundtrack.",
    icon: "assets/icons/jigsaw.png",
    banner: "assets/banners/jigsaw.webp",
    roster: [
      "50 Built-in Artworks",
      "Your Own Photos",
      "Expansion Packs",
      "9 to 500 Pieces",
      "Solo Piano Soundtrack"
    ],
    highlights: [
      "Real interlocking tabs cut fresh every game, with piece joining anywhere on the board.",
      "Sorting tools: edge-only filter, loose-piece sweep, finished preview, and faint board guide.",
      "Pinch-to-zoom with flush board bounds, multi-puzzle auto-save, and ZIP expansion pack support on Android.",
      "12 full-length public-domain solo-piano pieces (Bach, Satie, Debussy, Chopin, Schumann, Beethoven, Brahms) plus the Grand Parlour Overture."
    ],
    fallback: {
      tag: "v9.23",
      published: "2026-12-25",
      apkName: "Parlour-Jigsaw-v9.23.apk",
      apkUrl: "https://github.com/sf49ers64/Parlour-Jigsaw/releases/download/v9.23/Parlour-Jigsaw-v9.23.apk",
      apkMb: "92.7 MB",
      notes: "Includes 12 full-length public-domain solo-piano pieces, ZIP Expansion Pack support on Android, and instant WebAssembly browser play."
    }
  },
  {
    slug: "solitaire",
    repo: "Parlour-Solitaire",
    webUrl: "https://sf49ers64.github.io/Parlour-Solitaire/",
    title: "Parlour - Solitaire",
    tagline: "Six vintage patience card games on baize",
    description:
      "Inspired by classic Hoyle parlour card packs. Six timeless solitaire variants in one cosy room with single-tap moves, 50-step undo, auto-complete, dead-deal detection, and a four-colour deck option.",
    icon: "assets/icons/solitaire.png",
    banner: "assets/banners/solitaire.jpg",
    roster: ["Klondike", "FreeCell", "Yukon", "Pyramid", "TriPeaks", "Aces Up"],
    highlights: [
      "Klondike (Draw 1 & Draw 3), FreeCell, Yukon, Pyramid, TriPeaks, and Aces Up—all with built-in rules.",
      "Smart tap-to-move, up to 50 levels of undo, one-tap auto-complete, and dead-deal alerts.",
      "Optional four-colour deck for fast suit reading at a glance.",
      "Mentors cheer your streaks and offer hints whenever a column looks knotted."
    ],
    fallback: {
      tag: "v9.8",
      published: "2026-12-23",
      apkName: "Parlour-Solitaire-v9.8.apk",
      apkUrl: "https://github.com/sf49ers64/Parlour-Solitaire/releases/download/v9.8/Parlour-Solitaire-v9.8.apk",
      apkMb: "24.5 MB",
      notes: "Latest signed Android APK release with six solitaire games, four table finishes, mentors, original parlour soundtrack, and instant browser play."
    }
  },
  {
    slug: "games",
    repo: "Parlour-Games",
    webUrl: "https://sf49ers64.github.io/Parlour-Games/",
    title: "Parlour - Board Games",
    tagline: "Six classic tabletop boards vs AI or a friend",
    description:
      "Walnut and maple boards, tactile piece sounds, and six beloved tabletop classics. Challenge Novice, Club, or Master parlour rivals—or pass the phone back and forth for two-player games.",
    icon: "assets/icons/games.png",
    banner: "assets/banners/games.webp",
    roster: ["Chess", "Checkers", "Backgammon", "Reversi", "Four in a Row", "Yacht Dice"],
    highlights: [
      "Full Chess rules (castling, en passant, promotion, stalemate), American Checkers, Backgammon, Reversi, Four in a Row, and Yacht Dice.",
      "Play solo against Capt. Redbeard (Novice), Lady Evelyn (Club), or Prof. Barnaby (Master), or Pass & Play locally.",
      "Move hints, undo support, optional board coordinates, and built-in rulebooks."
    ],
    fallback: {
      tag: "v8.10",
      published: "2026-12-26",
      apkName: "Parlour-Games-v8.10.apk",
      apkUrl: "https://github.com/sf49ers64/Parlour-Games/releases/download/v8.10/Parlour-Games-v8.10.apk",
      apkMb: "26.0 MB",
      notes: "Latest signed Android APK release featuring six classic board games, three AI skill tiers, local Pass & Play, and instant browser play."
    }
  },
  {
    slug: "casino",
    repo: "Parlour-Casino",
    webUrl: "https://sf49ers64.github.io/Parlour-Casino/",
    title: "Parlour - Casino",
    tagline: "Six classic casino tables — play chips only",
    description:
      "Take a seat at a vintage baize table with zero real money, zero purchases, and free rebuys anytime. Pick your host to set table stakes from Parlour to High Roller across six casino favourites.",
    icon: "assets/icons/casino.png",
    banner: "assets/banners/casino.webp",
    roster: ["Blackjack", "Texas Hold'em", "Video Poker", "Roulette", "Baccarat", "Classic Slots"],
    highlights: [
      "100% play chips only—no real money, no microtransactions, and instant free rebuys.",
      "6-deck Blackjack (3:2), heads-up Texas Hold'em, 9/6 Jacks or Better Video Poker, European & American Roulette, Punto Banco Baccarat, and 3-reel brass Slots.",
      "Choose your host to set table stakes (10–100, 25–250, or 100–1,000 chips) and poker AI strength."
    ],
    fallback: {
      tag: "v7.5",
      published: "2026-12-26",
      apkName: "Parlour-Casino-v7.5.apk",
      apkUrl: "https://github.com/sf49ers64/Parlour-Casino/releases/download/v7.5/Parlour-Casino-v7.5.apk",
      apkMb: "14.6 MB",
      notes: "Latest signed Android APK release with six play-chip casino table games, three hosts, and instant browser play."
    }
  },
  {
    slug: "cards",
    repo: "Parlour-Cards",
    webUrl: "https://sf49ers64.github.io/Parlour-Cards/",
    title: "Parlour - Cards",
    tagline: "Six traditional card games & Pass & Play",
    description:
      "A traditional multi-game card table built for quick hands or evening tournaments. Includes exact Gin Rummy meld solving, full Cribbage pegging and show scoring, Spades, and privacy-shielded Pass & Play.",
    icon: "assets/icons/cards.png",
    banner: "assets/banners/cards.webp",
    roster: ["Cribbage", "Gin Rummy", "Spades", "Crazy Eights", "Go Fish", "War"],
    highlights: [
      "Six classic card games: Cribbage (61-point sprint with full pegging & Show), Gin Rummy (optimal meld solver), two-player Spades, Crazy Eights, Go Fish, and War.",
      "Local Pass & Play mode with a privacy cover between turns so hands stay hidden.",
      "Optional four-colour deck, hints, undo, and an in-app Rulebook."
    ],
    fallback: {
      tag: "v9.4",
      published: "2026-12-23",
      apkName: "parlour-cards-v9.4.apk",
      apkUrl: "https://github.com/sf49ers64/Parlour-Cards/releases/download/v9.4/parlour-cards-v9.4.apk",
      apkMb: "15.1 MB",
      notes: "Latest signed Android APK release with six traditional card games, Pass & Play privacy cover, three parlour rivals, and instant browser play."
    }
  }
];

window.PARLOUR_MENTORS = [
  {
    id: "captain",
    name: "Capt. Redbeard",
    tier: "Novice · Parlour Stakes",
    role: "Harbor Navigator & Riverboat Dealer",
    portrait: "assets/mentors/captain.webp",
    bio: "A hearty retired sea captain who anchors every puzzle from the four corners inward and welcomes newcomers to friendly, low-stakes tables by brass lantern light.",
    quote: "“Nothing finer than a calm evening, a sturdy green baize table, and good company.”"
  },
  {
    id: "evelyn",
    name: "Lady Evelyn",
    tier: "Club · Salon Stakes",
    role: "Parlour Curator & Grand Salon Hostess",
    portrait: "assets/mentors/evelyn.webp",
    bio: "Curator of the Grand Drawing Room. She spots subtle colour harmony in jigsaws, plays crisp Club-level strategy across board and card games, and hosts balanced Salon tables.",
    quote: "“The tea is poured and the cards are freshly dealt. Take your time—every move has its home.”"
  },
  {
    id: "barnaby",
    name: "Prof. Barnaby",
    tier: "Master · High Roller",
    role: "Master Scholar & Probability Tactician",
    portrait: "assets/mentors/barnaby.webp",
    bio: "Author of monographs on spatial geometry and classical pastimes. Calm, observant, and formidable at Master difficulty—yet always delighted to explain a clever hint.",
    quote: "“Adjusting my spectacles—let us study the board methodically. Logic meets art.”"
  }
];
