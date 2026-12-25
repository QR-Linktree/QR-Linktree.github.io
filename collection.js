const CONFIG = {
  openInNewTab: false,
  recentCount: 12
};

const vinylCollection = [
  {
    id: 1,
    title: "Igor",
    artist: "Tyler, The Creator",
    releaseDate: 2019,
    genre: "Hip-Hop",
    coverUrl: "Pages/TylerTheCreator/igor-cover.jpg",
    pageUrl: "Pages/TylerTheCreator/igor.html",
    addedDate: "2025-03-22"
  },
  {
    id: 2,
    title: "Songs In The Key Of Life",
    artist: "Stevie Wonder",
    releaseDate: 1976,
    genre: "Soul",
    coverUrl: "Pages/StevieWonder/songsinthekeyoflife-cover.jpg",
    pageUrl: "Pages/StevieWonder/songsinthekeyoflife.html",
    addedDate: "2025-03-20"
  },
  {
    id: 3,
    title: "We Got It From Here…Thank You 4 Your Service",
    artist: "A Tribe Called Quest",
    releaseDate: 2016,
    genre: "Hip-Hop",
    coverUrl: "Pages/ATribeCalledQuest/wegotitfromherethank-cover.jpg",
    pageUrl: "Pages/ATribeCalledQuest/wegotitfromherethank.html",
    addedDate: "2025-01-08"
  },
  {
    id: 4,
    title: "Don Dada Mixtape Vol 1",
    artist: "Alpha Wann",
    releaseDate: 2020,
    genre: "Hip-Hop",
    coverUrl: "Pages/AlphaWann/dondadamixtapevol1-cover.jpg",
    pageUrl: "Pages/AlphaWann/dondadamixtapevol1.html",
    addedDate: "2024-06-20"
  },
  {
    id: 5,
    title: "Legend",
    artist: "Bob Marley & The Wailers",
    releaseDate: 1984,
    genre: "Reggae",
    coverUrl: "Pages/BobMarley/legend-cover.jpg",
    pageUrl: "Pages/BobMarley/legend.html",
    addedDate: "2024-12-18"
  },
  {
    id: 6,
    title: "Awaken, My Love!",
    artist: "Childish Gambino",
    releaseDate: 2016,
    genre: "Funk",
    coverUrl: "Pages/ChildishGambino/awakenmylove-cover.jpg",
    pageUrl: "Pages/ChildishGambino/awakenmylove.html",
    addedDate: "2025-03-23"
  },
  {
    id: 7,
    title: "Discovery",
    artist: "Daft Punk",
    releaseDate: 2001,
    genre: "Électronique",
    coverUrl: "Pages/DaftPunk/discovery-cover.jpg",
    pageUrl: "Pages/DaftPunk/discovery.html",
    addedDate: "2024-04-22"
  },
  {
    id: 8,
    title: "Cheat Codes",
    artist: "Danger Mouse & Black Thought",
    releaseDate: 2022,
    genre: "Hip-Hop",
    coverUrl: "Pages/DangerMouse/cheatcodes-cover.jpg",
    pageUrl: "Pages/DangerMouse/cheatcodes.html",
    addedDate: "2024-02-12"
  },
  {
    id: 9,
    title: "3 Feet High And Rising",
    artist: "De La Soul",
    releaseDate: 1989,
    genre: "Hip-Hop",
    coverUrl: "Pages/DeLaSoul/3feethigh-cover.jpg",
    pageUrl: "Pages/DeLaSoul/3feethigh.html",
    addedDate: "2024-12-24"
  },
  {
    id: 10,
    title: "The Marshall Mathers LP",
    artist: "Eminem",
    releaseDate: 2000,
    genre: "Hip-Hop",
    coverUrl: "Pages/Eminem/mmlp-cover.jpg",
    pageUrl: "Pages/Eminem/mmlp.html",
    addedDate: "2024-12-21"
  },
  {
    id: 11,
    title: "Late Registration",
    artist: "Kanye West",
    releaseDate: 2005,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/lateregistration-cover.jpg",
    pageUrl: "Pages/KanyeWest/lateregistration.html",
    addedDate: "2024-01-21"
  },
  {
    id: 12,
    title: "Graduation",
    artist: "Kanye West",
    releaseDate: 2007,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/graduation-cover.jpg",
    pageUrl: "Pages/KanyeWest/graduation.html",
    addedDate: "2024-05-11"
  },
  {
    id: 13,
    title: "My Beautiful Dark Twisted Fantasy",
    artist: "Kanye West",
    releaseDate: 2010,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/mbdtf-cover.jpg",
    pageUrl: "Pages/KanyeWest/mbdtf.html",
    addedDate: "2024-04-15"
  },
  {
    id: 14,
    title: "Ye",
    artist: "Kanye West",
    releaseDate: 2018,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/ye-cover.jpg",
    pageUrl: "Pages/KanyeWest/ye.html",
    addedDate: "2024-12-24"
  },
  {
    id: 15,
    title: "Kids See Ghosts",
    artist: "Kids See Ghosts",
    releaseDate: 2018,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/kidsseeghost-cover.jpg",
    pageUrl: "Pages/KanyeWest/kidsseeghost.html",
    addedDate: "2024-12-31"
  },
  {
    id: 16,
    title: "Jesus Is King",
    artist: "Kanye West",
    releaseDate: 2019,
    genre: "Hip-Hop",
    coverUrl: "Pages/KanyeWest/jesusisking-cover.jpg",
    pageUrl: "Pages/KanyeWest/jesusisking.html",
    addedDate: "2025-02-28"
  },
  {
    id: 17,
    title: "Good Kid, M.A.A.D City",
    artist: "Kendrick Lamar",
    releaseDate: 2012,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/gkmc-cover.jpg",
    pageUrl: "Pages/KendrickLamar/gkmc.html",
    addedDate: "2024-04-19"
  },
  {
    id: 18,
    title: "To Pimp A Butterfly",
    artist: "Kendrick Lamar",
    releaseDate: 2015,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/tpab-cover.jpg",
    pageUrl: "Pages/KendrickLamar/tpab.html",
    addedDate: "2024-01-18"
  },
  {
    id: 19,
    title: "Untitled Unmastered.",
    artist: "Kendrick Lamar",
    releaseDate: 2016,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/uu-cover.jpg",
    pageUrl: "Pages/KendrickLamar/uu.html",
    addedDate: "2024-05-29"
  },
  {
    id: 20,
    title: "Damn",
    artist: "Kendrick Lamar",
    releaseDate: 2017,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/damn-cover.jpg",
    pageUrl: "Pages/KendrickLamar/damn.html",
    addedDate: "2024-01-25"
  },
  {
    id: 21,
    title: "Mr. Morale & The Big Steppers",
    artist: "Kendrick Lamar",
    releaseDate: 2022,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/mm&tbs-cover.jpg",
    pageUrl: "Pages/KendrickLamar/mm&tbs.html",
    addedDate: "2024-03-23"
  },
  {
    id: 22,
    title: "Celeste: Complete Sound Collection",
    artist: "Lena Raine",
    releaseDate: 2018,
    genre: "Bande originale",
    coverUrl: "Pages/LenaRaine/celeste-cover.jpg",
    pageUrl: "Pages/LenaRaine/celeste.html",
    addedDate: "2024-12-31"
  },
  {
    id: 23,
    title: "MM..Food",
    artist: "MF Doom",
    releaseDate: 2004,
    genre: "Hip-Hop",
    coverUrl: "Pages/MFDoom/mmfood-cover.jpg",
    pageUrl: "Pages/MFDoom/mmfood.html",
    addedDate: "2025-03-04"
  },
  {
    id: 24,
    title: "Man On The Moon: The End Of Day",
    artist: "Kid Cudi",
    releaseDate: 2009,
    genre: "Hip-Hop",
    coverUrl: "Pages/KidCudi/manonthemoon-cover.jpg",
    pageUrl: "Pages/KidCudi/manonthemoon.html",
    addedDate: "2024-07-07"
  },
  {
    id: 25,
    title: "The Miseducation Of Lauryn Hill",
    artist: "Lauryn Hill",
    releaseDate: 1998,
    genre: "Hip-Hop",
    coverUrl: "Pages/LaurynHill/miseducation-cover.jpg",
    pageUrl: "Pages/LaurynHill/miseducation.html",
    addedDate: "2025-02-07"
  },
  {
    id: 26,
    title: "Led Zeppelin IV",
    artist: "Led Zeppelin",
    releaseDate: 1971,
    genre: "Rock",
    coverUrl: "Pages/LedZeppelin/iv-cover.jpg",
    pageUrl: "Pages/LedZeppelin/iv.html",
    addedDate: "2024-04-21"
  },
  {
    id: 27,
    title: "Madvillainy",
    artist: "Madvillain",
    releaseDate: 2004,
    genre: "Hip-Hop",
    coverUrl: "Pages/MFDoom/madvillainy-cover.jpg",
    pageUrl: "Pages/MFDoom/madvillainy.html",
    addedDate: "2024-01-20"
  },
  {
    id: 28,
    title: "Off The Wall",
    artist: "Michael Jackson",
    releaseDate: 1979,
    genre: "Soul",
    coverUrl: "Pages/MickaelJackson/offthewall-cover.jpg",
    pageUrl: "Pages/MickaelJackson/offthewall.html",
    addedDate: "2024-05-12"
  },
  {
    id: 29,
    title: "Thriller",
    artist: "Michael Jackson",
    releaseDate: 1982,
    genre: "Pop",
    coverUrl: "Pages/MickaelJackson/thriller-cover.jpg",
    pageUrl: "Pages/MickaelJackson/thriller.html",
    addedDate: "2024-12-31"
  },
  {
    id: 30,
    title: "Kind Of Blue",
    artist: "Miles Davis",
    releaseDate: 1959,
    genre: "Jazz",
    coverUrl: "Pages/MilesDavis/kindofblue-cover.jpg",
    pageUrl: "Pages/MilesDavis/kindofblue.html",
    addedDate: "2025-04-08"
  },
  {
    id: 31,
    title: "Illmatic",
    artist: "Nas",
    releaseDate: 1994,
    genre: "Hip-Hop",
    coverUrl: "Pages/Nas/illmatic-cover.jpg",
    pageUrl: "Pages/Nas/illmatic.html",
    addedDate: "2024-04-22"
  },
  {
    id: 32,
    title: "Adios Bahamas",
    artist: "Népal",
    releaseDate: 2020,
    genre: "Hip-Hop",
    coverUrl: "Pages/Nepal/adiosbahamas-cover.jpg",
    pageUrl: "Pages/Nepal/adiosbahamas.html",
    addedDate: "2024-06-27"
  },
  {
    id: 33,
    title: "The Dark Side Of The Moon",
    artist: "Pink Floyd",
    releaseDate: 1973,
    genre: "Rock",
    coverUrl: "Pages/PinkFloyd/tdsotm-cover.jpg",
    pageUrl: "Pages/PinkFloyd/tdsotm.html",
    addedDate: "2024-01-23"
  },
  {
    id: 34,
    title: "Greatest Hits II",
    artist: "Queen",
    releaseDate: 1991,
    genre: "Rock",
    coverUrl: "Pages/Queen/greatest2-cover.jpg",
    pageUrl: "Pages/Queen/greatest2.html",
    addedDate: "2024-04-10"
  },
  {
    id: 35,
    title: "Gemini Rights",
    artist: "Steve Lacy",
    releaseDate: 2022,
    genre: "Soul",
    coverUrl: "Pages/SteveLacy/geminirights-cover.jpg",
    pageUrl: "Pages/SteveLacy/geminirights.html",
    addedDate: "2025-04-05"
  },
  {
    id: 36,
    title: "Currents",
    artist: "Tame Impala",
    releaseDate: 2015,
    genre: "Rock",
    coverUrl: "Pages/TameImpala/currents-cover.jpg",
    pageUrl: "Pages/TameImpala/currents.html",
    addedDate: "2024-01-08"
  },
  {
    id: 37,
    title: "Utopia",
    artist: "Travis Scott",
    releaseDate: 2023,
    genre: "Hip-Hop",
    coverUrl: "Pages/TravisScott/utopia-cover.jpg",
    pageUrl: "Pages/TravisScott/utopia.html",
    addedDate: "2024-05-29"
  },
  {
    id: 38,
    title: "Abbey Road",
    artist: "The Beatles",
    releaseDate: 1969,
    genre: "Rock",
    coverUrl: "Pages/Beatles/abbeyroad-cover.jpg",
    pageUrl: "Pages/Beatles/abbeyroad.html",
    addedDate: "2024-04-21"
  },
  {
    id: 39,
    title: "Let It Be",
    artist: "The Beatles",
    releaseDate: 1970,
    genre: "Rock",
    coverUrl: "Pages/Beatles/letitbe-cover.jpg",
    pageUrl: "Pages/Beatles/letitbe.html",
    addedDate: "2025-01-18"
  },
  {
    id: 40,
    title: "Wolf",
    artist: "Tyler, The Creator",
    releaseDate: 2013,
    genre: "Hip-Hop",
    coverUrl: "Pages/TylerTheCreator/wolf-cover.jpg",
    pageUrl: "Pages/TylerTheCreator/wolf.html",
    addedDate: "2025-01-18"
  },
  {
    id: 41,
    title: "Scum Fuck Flower Boy",
    artist: "Tyler, The Creator",
    releaseDate: 2017,
    genre: "Hip-Hop",
    coverUrl: "Pages/TylerTheCreator/flowerboy-cover.jpg",
    pageUrl: "Pages/TylerTheCreator/flowerboy.html",
    addedDate: "2024-01-24"
  },
  {
    id: 42,
    title: "Call Me If You Get Lost: The Estate Sale",
    artist: "Tyler, The Creator",
    releaseDate: 2023,
    genre: "Hip-Hop",
    coverUrl: "Pages/TylerTheCreator/cmiygl-cover.jpg",
    pageUrl: "Pages/TylerTheCreator/cmiygl.html",
    addedDate: "2024-01-18"
  },
  {
    id: 43,
    title: "Johnny",
    artist: "Johnny Hallyday",
    releaseDate: 2019,
    genre: "Rock",
    coverUrl: "Pages/JohnnyHallyday/johnny-cover.jpg",
    pageUrl: "Pages/JohnnyHallyday/johnny.html",
    addedDate: "2024-06-13"
  },
  {
    id: 44,
    title: "Minecraft Volume Alpha",
    artist: "C418",
    releaseDate: 2011,
    genre: "Bande originale",
    coverUrl: "Pages/C418/minecraft-cover.jpg",
    pageUrl: "Pages/C418/minecraft.html",
    addedDate: "2025-04-10"
  },
  {
    id: 45,
    title: "The Low End Theory",
    artist: "A Tribe Called Quest",
    releaseDate: 1991,
    genre: "Hip-Hop",
    coverUrl: "Pages/ATribeCalledQuest/thelowendtheory-cover.jpg",
    pageUrl: "Pages/ATribeCalledQuest/thelowendtheory.html",
    addedDate: "2025-04-07"
  },
  {
    id: 46,
    title: "I Lay Down My Life For You",
    artist: "JPEGMAFIA",
    releaseDate: 2024,
    genre: "Hip-Hop",
    coverUrl: "Pages/JPEGMafia/ilaydown-cover.jpg",
    pageUrl: "Pages/JPEGMafia/ilaydown.html",
    addedDate: "2025-04-05"
  },
  {
    id: 47,
    title: "Swimming",
    artist: "Mac Miller",
    releaseDate: 2018,
    genre: "Hip-Hop",
    coverUrl: "Pages/MacMiller/swimming-cover.jpg",
    pageUrl: "Pages/MacMiller/swimming.html",
    addedDate: "2024-01-22"
  },
  {
    id: 48,
    title: "In Rainbows",
    artist: "Radiohead",
    releaseDate: 2007,
    genre: "Rock",
    coverUrl: "Pages/RadioHead/inrainbows-cover.jpg",
    pageUrl: "Pages/RadioHead/inrainbows.html",
    addedDate: "2025-02-15"
  },
  {
    id: 49,
    title: "At.Long.Last.A$AP",
    artist: "A$AP Rocky",
    releaseDate: 2015,
    genre: "Hip-Hop",
    coverUrl: "Pages/AsapRocky/atlonglastasap-cover.jpg",
    pageUrl: "Pages/AsapRocky/atlonglastasap.html",
    addedDate: "2025-04-14"
  },
  {
    id: 50,
    title: "GNX",
    artist: "Kendrick Lamar",
    releaseDate: 2024,
    genre: "Hip-Hop",
    coverUrl: "Pages/KendrickLamar/gnx-cover.jpg",
    pageUrl: "Pages/KendrickLamar/gnx.html",
    addedDate: "2025-04-17"
  },
  {
    id: 51,
    title: "Melt My Eyez See Your Future",
    artist: "Denzel Curry",
    releaseDate: 2022,
    genre: "Hip-Hop",
    coverUrl: "Pages/DenzelCurry/meltmyeyes-cover.jpg",
    pageUrl: "Pages/DenzelCurry/meltmyeyes.html",
    addedDate: "2025-04-17"
  },
  {
    id: 52,
    title: "What's Going On",
    artist: "Marvin Gaye",
    releaseDate: 1971,
    genre: "Soul",
    coverUrl: "Pages/MarvinGaye/whatsgoinon-cover.jpg",
    pageUrl: "Pages/MarvinGaye/whatsgoinon.html",
    addedDate: "2025-04-17"
  },
  {
    id: 53,
    title: "Alligator Bites Never Heal",
    artist: "Doechii",
    releaseDate: 2024,
    genre: "Hip-Hop",
    coverUrl: "Pages/Doechii/alligator-cover.jpg",
    pageUrl: "Pages/Doechii/alligator.html",
    addedDate: "2025-04-19"
  },
  {
    id: 54,
    title: "The Slow Rush",
    artist: "Tame Impala",
    releaseDate: 2020,
    genre: "Rock",
    coverUrl: "Pages/TameImpala/theslowrush-cover.jpg",
    pageUrl: "Pages/TameImpala/theslowrush.html",
    addedDate: "2025-06-09"
  },
  {
    id: 55,
    title: "Ready To Die",
    artist: "Notorious B.I.G.",
    releaseDate: 1994,
    genre: "Hip-Hop",
    coverUrl: "Pages/NotoriousBIG/readytodie-cover.jpg",
    pageUrl: "Pages/NotoriousBIG/readytodie.html",
    addedDate: "2025-06-09"
  },
  {
    id: 56,
    title: "Magic, Alive!",
    artist: "McKinley Dixon",
    releaseDate: 2025,
    genre: "Hip-Hop",
    coverUrl: "Pages/McKinleyDixon/magic-cover.jpg",
    pageUrl: "Pages/McKinleyDixon/magic.html",
    addedDate: "2025-07-15"
  },
  {
    id: 57,
    title: "Back To Black",
    artist: "Amy Winehouse",
    releaseDate: 2006,
    genre: "Soul",
    coverUrl: "Pages/AmyWinehouse/backtoblack-cover.jpg",
    pageUrl: "Pages/AmyWinehouse/backtoblack.html",
    addedDate: "2025-07-15"
  },
  {
    id: 58,
    title: "Charm",
    artist: "Clairo",
    releaseDate: 2024,
    genre: "Pop",
    coverUrl: "Pages/Clairo/charm-cover.jpg",
    pageUrl: "Pages/Clairo/charm.html",
    addedDate: "2025-08-08"
  },
  {
    id: 59,
    title: "The Score",
    artist: "Fugees",
    releaseDate: 1996,
    genre: "Hip-Hop",
    coverUrl: "Pages/Fugees/score-cover.jpg",
    pageUrl: "Pages/Fugees/score.html",
    addedDate: "2025-08-22"
  },
  {
    id: 60,
    title: "Midnight Marauders",
    artist: "A Tribe Called Quest",
    releaseDate: 1993,
    genre: "Hip-Hop",
    coverUrl: "Pages/ATribeCalledQuest/midnightmarauders-cover.jpg",
    pageUrl: "Pages/ATribeCalledQuest/midnightmarauders.html",
    addedDate: "2025-10-25"
  },
  {
    id: 61,
    title: "Chromakopia",
    artist: "Tyler, The Creator",
    releaseDate: 2024,
    genre: "Hip-Hop",
    coverUrl: "Pages/TylerTheCreator/chromakopia-cover.jpg",
    pageUrl: "Pages/TylerTheCreator/chromakopia.html",
    addedDate: "2025-10-31"
  },
  {
    id: 62,
    title: "Infinite",
    artist: "Mobb Deep",
    releaseDate: 2025,
    genre: "Hip-Hop",
    coverUrl: "Pages/MobbDeep/infinite-cover.jpg",
    pageUrl: "Pages/MobbDeep/infinite.html",
    addedDate: "2025-12-06"
  },
  {
    id: 63,
    title: "Random Access Memories",
    artist: "Daft Punk",
    releaseDate: 2013,
    genre: "Électronique",
    coverUrl: "Pages/DaftPunk/ram-cover.jpg",
    pageUrl: "Pages/DaftPunk/ram.html",
    addedDate: "2025-12-11"
  },
  {
    id: 64,
    title: "Demon Days",
    artist: "Gorillaz",
    releaseDate: 2005,
    genre: "Pop",
    coverUrl: "Pages/Gorillaz/demondays-cover.jpg",
    pageUrl: "Pages/Gorillaz/demondays.html",
    addedDate: "2025-12-24"
  },
  {
    id: 65,
    title: "Piñata",
    artist: "Freddie Gibbs",
    releaseDate: 2014,
    genre: "Hip-Hop",
    coverUrl: "Pages/FreddieGibbs/pinata-cover.jpg",
    pageUrl: "Pages/FreddieGibbs/pinata.html",
    addedDate: "2025-12-31"
  },
  {
    id: 66,
    title: "Liquid Swords",
    artist: "GZA",
    releaseDate: 1995,
    genre: "Hip-Hop",
    coverUrl: "Pages/GZA/liquidswords-cover.jpg",
    pageUrl: "Pages/GZA/liquidswords.html",
    addedDate: "2026-01-17"
  },
  {
    id: 67,
    title: "The New Sound",
    artist: "Geordie Greep",
    releaseDate: 2024,
    genre: "Rock",
    coverUrl: "Pages/GeordieGreep/newsound-cover.jpg",
    pageUrl: "Pages/GeordieGreep/newsound.html",
    addedDate: "2026-01-17"
  },
  {
    id: 68,
    title: "Dawn FM",
    artist: "The Weeknd",
    releaseDate: 2022,
    genre: "Pop",
    coverUrl: "Pages/Weeknd/dawnfm-cover.jpg",
    pageUrl: "Pages/Weeknd/dawnfm.html",
    addedDate: "2026-01-21"
  },
  {
    id: 69,
    title: "Enter The Wu-Tang (36 Chambers)",
    artist: "Wu-Tang Clan",
    releaseDate: 1993,
    genre: "Hip-Hop",
    coverUrl: "Pages/WuTangClan/enterthewutang-cover.jpg",
    pageUrl: "Pages/WuTangClan/enterthewutang.html",
    addedDate: "2026-02-14"
  },
  {
    id: 70,
    title: "Hit Me Hard And Soft",
    artist: "Billie Eilish",
    releaseDate: 2024,
    genre: "Pop",
    coverUrl: "Pages/BillieEilish/hitmehardandsoft-cover.jpg",
    pageUrl: "Pages/BillieEilish/hitmehardandsoft.html",
    addedDate: "2026-03-14"
  },
  {
    id: 71,
    title: "Let God Sort Em Out",
    artist: "Clipse",
    releaseDate: 2025,
    genre: "Hip-Hop",
    coverUrl: "Pages/Clipse/letgodsortemout-cover.jpg",
    pageUrl: "Pages/Clipse/letgodsortemout.html",
    addedDate: "2026-05-02"
  },
  {
    id: 72,
    title: "Mother Earth's Plantasia",
    artist: "Mort Garson",
    releaseDate: 1976,
    genre: "Électronique",
    coverUrl: "Pages/MortGarson/plantasia-cover.png",
    pageUrl: "Pages/MortGarson/plantasia.html",
    addedDate: "2026-05-11"
  },
  {
    id: 73,
    title: "The Chronic",
    artist: "Dr. Dre",
    releaseDate: 1992,
    genre: "Hip-Hop",
    coverUrl: "Pages/DrDre/thechronic-cover.jpg",
    pageUrl: "Pages/DrDre/thechronic.html",
    addedDate: "2026-05-14"
  },
  {
    id: 74,
    title: "An Evening With Silk Sonic",
    artist: "Silk Sonic",
    releaseDate: 2021,
    genre: "Funk",
    coverUrl: "Pages/BrunoMars/silksonic-cover.jpg",
    pageUrl: "Pages/BrunoMars/silksonic.html",
    addedDate: "2026-05-16"
  },
  {
    id: 75,
    title: "Don't Be Dumb",
    artist: "A$AP Rocky",
    releaseDate: 2026,
    genre: "Hip-Hop",
    coverUrl: "Pages/AsapRocky/dontbedumb-cover.jpg",
    pageUrl: "Pages/AsapRocky/dontbedumb.html",
    addedDate: "2026-05-16"
  },
  {
    id: 76,
    title: "Synkronized",
    artist: "Jamiroquai",
    releaseDate: 1999,
    genre: "Funk",
    coverUrl: "Pages/Jamiroquai/synkronized-cover.jpg",
    pageUrl: "Pages/Jamiroquai/synkronized.html",
    addedDate: "2026-08-13"
  },
  {
    id: 77,
    title: "The Art Of Loving",
    artist: "Olivia Dean",
    releaseDate: 2025,
    genre: "Pop",
    coverUrl: "Pages/OliviaDean/theartofloving-cover.jpg",
    pageUrl: "Pages/OliviaDean/theartofloving.html",
    addedDate: "2026-08-13"
  },
  {
    id: 78,
    title: "Music",
    artist: "Playboi Carti",
    releaseDate: 2025,
    genre: "Hip-Hop",
    coverUrl: "Pages/PlayboiCarti/music-cover.jpg",
    pageUrl: "Pages/PlayboiCarti/music.html",
    addedDate: "2026-08-13"
  },
  {
    id: 79,
    title: "Starboy",
    artist: "The Weeknd",
    releaseDate: 2016,
    genre: "Pop",
    coverUrl: "Pages/Weeknd/starboy-cover.jpg",
    pageUrl: "Pages/Weeknd/starboy.html",
    addedDate: "2026-08-29"
  },
  {
    id: 80,
    title: "Innervisions",
    artist: "Stevie Wonder",
    releaseDate: 1973,
    genre: "Soul",
    coverUrl: "Pages/StevieWonder/innervisions-cover.jpg",
    pageUrl: "Pages/StevieWonder/innervisions.html",
    addedDate: "2026-09-06"
  },
  {
    id: 81,
    title: "The Now Now",
    artist: "Gorillaz",
    releaseDate: 2018,
    genre: "Pop",
    coverUrl: "Pages/Gorillaz/thenownow-cover.jpg",
    pageUrl: "Pages/Gorillaz/thenownow.html",
    addedDate: "2026-10-31"
  },
  {
    id: 82,
    title: "Straight Outta Compton",
    artist: "N.W.A.",
    releaseDate: 1988,
    genre: "Hip-Hop",
    coverUrl: "Pages/NWA/straightouttacompton-cover.jpg",
    pageUrl: "Pages/NWA/straightouttacompton.html",
    addedDate: "2026-10-31"
  },
  {
    id: 83,
    title: "Hyperdrama",
    artist: "Justice",
    releaseDate: 2024,
    genre: "Électronique",
    coverUrl: "Pages/Justice/hyperdrama-cover.jpg",
    pageUrl: "Pages/Justice/hyperdrama.html",
    addedDate: "2026-11-20"
  },
  {
    id: 84,
    title: "Grand Theft Auto VI: Original Score",
    artist: "Justice",
    releaseDate: 2026,
    genre: "Bande originale",
    coverUrl: "Pages/Justice/gtavi-cover.jpg",
    pageUrl: "Pages/Justice/gtavi.html",
    addedDate: "2026-12-11"
  },
  {
    id: 85,
    title: "Die Lit",
    artist: "Playboi Carti",
    releaseDate: 2026,
    genre: "Hip-Hop",
    coverUrl: "Pages/PlayboiCarti/dielit-cover.jpg",
    pageUrl: "Pages/PlayboiCarti/dielit.html",
    addedDate: "2026-12-24"
  }
];
