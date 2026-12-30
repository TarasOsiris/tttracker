// The posts, newest first, in English. A translation goes in its language's list under the same slug; only
// translated posts get a page in that language (blog.server.ts), the rest are linked in English.
import type { Locale } from "../i18n/config";
import type { BlogPost } from "./blog";

const hero = {
  src: "/blog/asian-games-2026-arena.webp",
  width: 1200,
  height: 675,
  alt: "Packed arena with several blue table tennis courts in play at a World Team Table Tennis Championships",
  caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Nagoya.",
  credit: "Bearas, CC BY-SA 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:2026_World_Team_Table_Tennis_Championships_20260503_135123.jpg",
};
const harimotoImage = {
  src: "/blog/harimoto-tomokazu.webp",
  width: 1000,
  height: 666,
  alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
  caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
  credit: "Peter Porai-Koshits, CC BY-SA 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
};
const wangManyuImage = {
  src: "/blog/wang-manyu.webp",
  width: 1000,
  height: 666,
  alt: "Wang Manyu in a yellow and green shirt returning the ball at the table",
  caption: "Wang Manyu in action, in an archive photo from 2016.",
  credit: "XIAOYU TANG, CC BY-SA 2.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_10.jpeg",
};

const lebrunHero = {
  src: "/blog/felix-lebrun.webp",
  width: 1200,
  height: 675,
  alt: "Felix Lebrun leaning over the table to play a forehand with the ball just leaving his paddle",
  caption: "Félix Lebrun in action. Archive photo from the 2022 European Championships in Munich, not from Beijing.",
  credit: "Granada, CC BY-SA 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
};
const lebrunInline = {
  src: "/blog/felix-lebrun-serve.webp",
  width: 1000,
  height: 666,
  alt: "Felix Lebrun playing a close-to-the-table shot with glasses on and the ball by his paddle",
  caption: "Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo.",
  credit: "Granada, CC BY-SA 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
};

const batraHero = {
  src: "/blog/manika-batra.webp",
  width: 1200,
  height: 675,
  alt: "Manika Batra in a blue India shirt waiting for the ball at the table, with an opponent in yellow in the foreground",
  caption: "Manika Batra in action. Archive photo from the Commonwealth Table Tennis Championships in Cuttack, India, not from Beijing.",
  credit: "Government of Odisha, CC BY 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:Manika_Batra.jpg",
};
const batraInline = {
  src: "/blog/manika-batra-rally.webp",
  width: 1000,
  height: 666,
  alt: "Manika Batra watching the ball after tossing it up to serve at the table",
  caption: "Batra at the Commonwealth Championships in Cuttack. Archive photo, not from China Smash.",
  credit: "Government of Odisha, CC BY 4.0",
  creditUrl: "https://commons.wikimedia.org/wiki/File:216_Batra_Manika_India1.jpg",
};

const arenaImage = {
  ...hero,
  caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Beijing.",
};

const ljubljanaArena = { ...hero, caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Ljubljana." };
export const blogPostsByLocale: Partial<Record<Locale, BlogPost[]>> & { en: BlogPost[] } = {
  en: [
  {
    slug: "ettu-champions-league-women-2026-27-stage-2-tarnobrzeg-etival-unbeaten-han-ying",
    topic: "results",
    title: "ETTU Champions League Women: Tarnobrzeg Lead, Etival Unbeaten",
    seoTitle: "ETTU Champions League Women 2026-27 Stage 2: Tarnobrzeg, Etival, Saint-Quentin",
    description:
      "ETTU Champions League Women Stage 2: Tarnobrzeg lead on 41 points, Etival are unbeaten on 39, Saint-Quentin climb to 4th. Plus JOOLA's 2029 deal and ETTU news.",
    published: "2026-12-30",
    readMinutes: 5,
    keywords: [
      "ETTU Champions League Women 2026-27",
      "Tarnobrzeg table tennis",
      "Etival ASRTT",
      "Han Ying Tarnobrzeg",
      "Champions League Women Final 4 Metz",
      "JOOLA ETTU partnership 2029",
      "table tennis news",
    ],
    hero: {
      src: "/blog/han-ying-rio-2016.webp",
      width: 1200,
      height: 675,
      alt: "Han Ying in a black Germany shirt crouching ready to receive at the table",
      caption: "Han Ying playing for Germany at the 2016 Rio Olympics. Archive photo, not from the Champions League.",
      credit: "Sander van Ginkel, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Han_Ying_(GER)_Rio2016.jpg",
    },
    intro:
      "While the men's last eight is set, the women's Champions League is in the thick of Stage 2, and only one club is unbeaten: French side Etival ASRTT. They are second, two points behind the defending champions KTS Enea Siarkopol Tarnobrzeg, who lead on 41. Behind them, a rush of French clubs is chasing a Final 4 place.",
    takeaways: [
      "**Standings after Round 4:** Tarnobrzeg 41 points, Etival ASRTT 39, Metz TT 36, Saint-Quentin TT 33, per the ETTU.",
      "**Etival:** beat Metz TT 10-5 on 20 December for a fourth straight Stage 2 win.",
      "**Tarnobrzeg:** beat ttc berlin eastside 10-5 on 19 December, with Han Ying and Fu Yu winning.",
      "**What's at stake:** the top two clubs after Stage 2 go straight to the Final 4; third to sixth play Stage 3 play-offs.",
      "**Off the table:** JOOLA extended its ETTU deal to 2029, and the ETTU joined the new European Sports association.",
    ],
    sections: [
      {
        heading: "Tarnobrzeg stay on top, Berlin lose a player to injury",
        blocks: [
          "On Saturday 19 December, per the [ETTU report](https://www.ettu.org/kts-enea-siarkopol-tarnobrzeg-take-the-lead-as-ucam-cartagena-tm-edge-linz-ag-froschberg/), Tarnobrzeg beat ttc berlin eastside 10-5. [Han Ying](https://en.wikipedia.org/wiki/Han_Ying) beat Sabina Surjan 3-0 (11-5, 11-8, 11-5), and Xiaoxin Yang beat Surjan 2-1 (11-6, 11-5, 8-11). Berlin's [Shan Xiaona](https://en.wikipedia.org/wiki/Shan_Xiaona) won both of her matches, 2-1 over Yang and 2-1 over Han (6-11, 11-7, 6-11 from Han's side).",
          "Fu Yu's 3-0 win over Natalia Bajor was recorded as 11-0, 11-0, 11-0: Bajor was injured and did not compete. **Why it matters:** the defending champions have won three straight in Stage 2 and top the table on 41 points.",
          "In the same round UCAM Cartagena TM edged Linz AG Froschberg 8-7, with Maria Xiao and Tin-Tin Ho both winning twice. Linz are provisionally fourth on 28 points and Cartagena have 24, according to the ETTU.",
        ],
      },
      {
        heading: "Etival are the only unbeaten club",
        blocks: [
          "Sunday 20 December was Round 4. Per the [ETTU](https://www.ettu.org/etival-asrtt-remain-unbeaten/), Etival ASRTT beat fellow French club Metz TT 10-5. Yangzi Liu beat Charlotte Lutz 3-0 (11-5, 12-10, 11-5) and Hana Goda 2-1 (12-10, 6-11, 11-5), and Jieni Shao won her tie against Lutz 2-1 (11-4, 11-6, 9-11).",
          "That leaves Etival on 39 points with four wins from four, second behind Tarnobrzeg. Metz are third on 36. A note on the sources: the ETTU page lists only five matches per tie, so I have not given every individual result.",
        ],
      },
      {
        heading: "Saint-Quentin make their move",
        blocks: [
          "Saint-Quentin TT crushed SKST Plus Hodonin 13-2, with Mo Zhang winning 3-0 (11-6, 12-10, 11-6) and Camille Lutz winning 3-0 (11-6, 11-3, 11-3) in the listed matches. They climb to fourth on 33 points. Hodonin have no win after four rounds.",
          "The ETTU says the result strengthens Saint-Quentin's bid for the Final 4. The format is the point: the top two clubs of Stage 2 qualify directly, and clubs from third to sixth go into the Stage 3 play-offs. The ETTU Congress earlier approved a [new Women's Champions League model with a Final 4 in Metz](https://ettu.org/ettu-congress-in-ljubljana-charts-the-future-of-european-table-tennis), which gives Metz an extra reason to chase a top-two finish.",
        ],
      },
      {
        heading: "Off the table: JOOLA, a school, and a new European body",
        blocks: [
          "On 3 December the ETTU [announced](https://www.ettu.org/joola-renews-and-extends-ettu-partnership-2027-2029/) that JOOLA will remain title sponsor of the Europe Youth Series for 2027, 2028 and 2029. JOOLA also becomes title sponsor of the new JOOLA ETTU Competition Management School, which trains the people who run events. Its first edition starts on 15 December 2026 with online seminars, followed by practical training at an ETTU event.",
          "On 1 December, per the [ETTU](https://www.ettu.org/european-sports-association-established/), thirteen European federations including the ETTU met in Baku and founded the European Sports association, a body meant to let federations share best practice and raise European sport's global voice.",
          "In his [year-end message](https://www.ettu.org/presidents-year-end-message-together-towards-2027/) of 18 December, ETTU President Pedro Moura called 2026 a year of growth, modernisation and innovation and promised stronger competitions and more support for the 58 member associations in 2027.",
        ],
      },
      {
        heading: "What to watch, and your own game",
        blocks: [
          "Every one of these ties turns on several players, so depth beats one star, and club teams are the same. Take that to your own league nights. Log your own league ties in [Ping Pong & Table Tennis Log](/), add a new serve from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
          "Related reading: the men's side of the competition in our [quarterfinal report](/blog/champions-league-men-quarterfinals-2026-27-saarbrucken-orlicz-priego-first-quarterfinal-nimes-lebrun), and the [Singles World Cup in Montpellier](/blog/ittf-singles-world-cup-montpellier-2027-galbot-robots-youth-series-news).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Tarnobrzeg take the lead as Cartagena edge Linz (19 Dec 2026)", url: "https://www.ettu.org/kts-enea-siarkopol-tarnobrzeg-take-the-lead-as-ucam-cartagena-tm-edge-linz-ag-froschberg/" },
      { label: "ETTU: Etival ASRTT remain unbeaten (20 Dec 2026)", url: "https://www.ettu.org/etival-asrtt-remain-unbeaten/" },
      { label: "ETTU: JOOLA renews and extends ETTU partnership 2027-2029", url: "https://www.ettu.org/joola-renews-and-extends-ettu-partnership-2027-2029/" },
      { label: "ETTU: European Sports association established", url: "https://www.ettu.org/european-sports-association-established/" },
      { label: "ETTU: President's year-end message", url: "https://www.ettu.org/presidents-year-end-message-together-towards-2027/" },
    ],
  },
  {
    slug: "champions-league-men-quarterfinals-2026-27-saarbrucken-orlicz-priego-first-quarterfinal-nimes-lebrun",
    topic: "results",
    title: "Table Tennis Champions League Quarterfinals: Saarbrücken, Priego, Nîmes",
    seoTitle: "ETTU Champions League Men 2026-27 Quarterfinals: Saarbrücken, Priego, Lebrun",
    description:
      "The ETTU Champions League men's quarterfinals are set: Saarbrücken v Orlicz, Düsseldorf v Hennebont, Priego's first ever, and Nîmes v Praha. Scores and picks.",
    published: "2026-12-29",
    readMinutes: 5,
    keywords: [
      "ETTU Champions League men 2026-27",
      "Champions League table tennis quarterfinals",
      "Saarbrücken Orlicz",
      "Real Club Priego Kutxabank",
      "Félix Lebrun Nîmes Montpellier",
      "Fan Zhendong Düsseldorf Champions League",
      "table tennis news",
    ],
    hero: {
      src: "/blog/patrick-franziska-2023.webp",
      width: 1200,
      height: 675,
      alt: "Patrick Franziska in a blue shirt leans over the table to play a forehand",
      caption: "Patrick Franziska at the 2023 German national championships. Archive photo, not from the Champions League.",
      credit: "Stefan Brending (2eight), CC BY-SA 3.0 DE",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2023_DM_Tischtennis_-_Patrick_Franziska_-_by_2eight_-_9SC3376.jpg",
    },
    intro:
      "Spanish club Real Club Priego Kutxabank lost the first leg 3-2, won the return 3-2, then took the Golden Match 2-0 to reach their first-ever Champions League quarterfinal. With that, the last eight of the ETTU men's Champions League is complete, and the draw is stacked.",
    takeaways: [
      "**Quarterfinals:** Orlicz v Saarbrücken, Düsseldorf v Hennebont, Bogoria v Priego, Nîmes/Montpellier v El Nino Praha.",
      "**Priego:** first quarterfinal in the club's history, after a Golden Match win over Hoboken (Tauler 12-10, Söderlund 11-5).",
      "**Saarbrücken:** the defending champions beat Lille 3-0 at home after losing the first leg 3-2, with Franziska, Calderano and Ionescu all winning.",
      "**Nîmes/Montpellier:** Félix Lebrun won twice in the return leg and again in the Golden Match, 11-4 over Lundqvist.",
      "**Dates:** the quarterfinal leg dates were not given in the ETTU reports I read.",
    ],
    sections: [
      {
        heading: "The line-up",
        blocks: [
          "Per the [ETTU report](https://www.ettu.org/defending-champions-1-fc-saarbrucken-tt-and-ks-orlicz-1924-suchedniow-reach-quarterfinals/), the pairings are:",
          "- KS Orlicz 1924 Suchedniów (Poland) v 1. FC Saarbrücken TT (Germany)\n- Borussia Düsseldorf (Germany) v GV Hennebont TT (France)\n- KS Bogoria Grodzisk Mazowiecki (Poland) v Real Club Priego Kutxabank (Spain)\n- Alliance Nîmes/Montpellier (France) v SF SKK El Nino Praha (Czechia)",
          "Saarbrücken against Orlicz is the tie of the round. Orlicz have [Darko Jorgic](https://en.wikipedia.org/wiki/Darko_Jorgic) and Deni Kozul. Saarbrücken have [Patrick Franziska](https://en.wikipedia.org/wiki/Patrick_Franziska), [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) and Eduard Ionescu, and the club has said it wants a Final 4 \"in our hometown\".",
        ],
      },
      {
        heading: "Saarbrücken and Orlicz both survive scares",
        blocks: [
          "Saarbrücken lost the first leg in Lille 3-2, so they needed a clean sheet at home. They got it, 3-0:",
          "- Patrick Franziska bt Fabio Rakotoarimanana 3-0 (11-3, 11-4, 11-7)\n- Hugo Calderano bt Romain Brard 3-1 (11-6, 11-5, 7-11, 11-6)\n- Eduard Ionescu bt Rares Sipos 3-1 (11-7, 11-13, 11-6, 12-10)",
          "Orlicz had it easier on paper. They won the first leg 3-0 in Białystok and then lost the return 2-3, with Jorgic beaten 3-1 by Samuel Kulczycki (12-14, 7-11, 11-8, 11-7). The aggregate still went their way. **Why it matters:** a two-leg format makes the first match count as much as the second. Orlicz banked the 3-0 and could afford a bad night.",
        ],
      },
      {
        heading: "Priego's historic comeback",
        blocks: [
          "Priego lost the first leg 3-2 in Belgium. In the return leg they won 3-2, which sent the tie to a Golden Match. There, Norbert Tauler beat Quentin Robinot 12-10 and Hampus Söderlund beat Olav Kosoloski 11-5, per the [ETTU](https://www.ettu.org/real-club-priego-kutxabank-complete-stunning-comeback-to-reach-quarterfinals/).",
          "The return leg itself was tight. Carlos Machado won a five-setter and Söderlund beat Robinot 3-1. Tauler won the last rubber 3-2 over Benjamin Brossier. It is the club's first quarterfinal in this competition, and they meet Bogoria next.",
        ],
      },
      {
        heading: "Lebrun carries Nîmes/Montpellier",
        image: {
          src: "/blog/felix-lebrun-serve.webp",
          width: 1000,
          height: 666,
          alt: "Felix Lebrun playing a close-to-the-table shot with glasses on and the ball by his paddle",
          caption: "Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
        },
        blocks: [
          "Nîmes/Montpellier lost their first leg against Roskilde Bordtennis BTK 0-3 and came back. In the return leg [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) beat Anders Eriksson 3-0 (11-6, 11-7, 11-7) and Jens Lundqvist 3-1. Manav Thakar won a five-setter against Lundqvist, which forced the Golden Match.",
          "In it, Lebrun beat Lundqvist 11-4 and Grégoire Jean beat Eriksson 11-9 for the 2-1 win. The ETTU's own report says Jean won the deciding point. Next they face El Nino Praha, who came back from 1-3 down in their return leg and won the Golden Match 2-0 (Reitspies 11-7, Konecny 11-5, per the ETTU; the report's leg-by-leg scores are partly unclear).",
        ],
      },
      {
        heading: "Düsseldorf and Hennebont stay calm",
        blocks: [
          "[Fan Zhendong](https://en.wikipedia.org/wiki/Fan_Zhendong) beat Thomas Laroche 3-0 and Dang Qiu beat Stephan Wyss 3-0 as Düsseldorf won 2-0 at home against Pontoise Cergy. They had also won the first leg 3-1, with Kanak Jha and Dang Qiu among the winners. For the story of Fan's season in Germany, see [his Düsseldorf debut](/blog/fan-zhendong-borussia-dusseldorf-bundesliga-2026-27-unbeaten-start-first-loss-ionescu).",
          "[Simon Gauzy](https://en.wikipedia.org/wiki/Simon_Gauzy) won a four-setter (5-11, 17-15, 11-6, 11-7) as Hennebont beat HB Ostrov 3-0, after also winning the first leg 3-0. Bogoria swept Santa Tecla Nulvi 3-0, having won the first leg 3-1.",
        ],
      },
      {
        heading: "What to watch, and your own game",
        blocks: [
          "A Golden Match is a one-game sudden-death decider, so it rewards players who can start sharply. The ETTU results show it three times in this round: Priego, Nîmes/Montpellier and Praha all needed one. Practise your own starts: log close games in [Ping Pong & Table Tennis Log](/), learn a tricky serve from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
          "More coming up: the ITTF [Singles World Cup in Montpellier](/blog/ittf-singles-world-cup-montpellier-2027-galbot-robots-youth-series-news) (29 March to 4 April 2027, tickets on sale per the [ETTU](https://www.ettu.org/tickets-now-on-sale-for-the-2027-ittf-singles-world-cup/)) and [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Saarbrücken and Orlicz complete the quarterfinal line-up (20 Dec 2026)", url: "https://www.ettu.org/defending-champions-1-fc-saarbrucken-tt-and-ks-orlicz-1924-suchedniow-reach-quarterfinals/" },
      { label: "ETTU: Priego complete stunning comeback (19 Dec 2026)", url: "https://www.ettu.org/real-club-priego-kutxabank-complete-stunning-comeback-to-reach-quarterfinals/" },
      { label: "ETTU: Nîmes/Montpellier survive Golden Match drama (18 Dec 2026)", url: "https://www.ettu.org/alliance-nimes-montpellier-survive-golden-match-drama-as-four-clubs-reach-quarterfinals/" },
      { label: "ETTU: Tickets on sale for the 2027 ITTF Singles World Cup", url: "https://www.ettu.org/tickets-now-on-sale-for-the-2027-ittf-singles-world-cup/" },
    ],
  },
  {
    slug: "china-table-tennis-2026-year-in-review-mens-singles-drought-dakar-youth-olympics-la28",
    topic: "news",
    title: "China Table Tennis 2026 Review: Men's Singles Drought and LA28 Worries",
    seoTitle: "China Table Tennis 2026 Review: Wang Chuqin, Sun Yingsha, LA28 Outlook",
    description:
      "China won the 2026 team worlds and Asian Games, yet took one men's WTT singles title in 11 events and no Dakar Youth Olympics medal. A year-end review.",
    published: "2026-12-28",
    readMinutes: 5,
    keywords: [
      "China table tennis 2026 review",
      "Wang Chuqin 2026",
      "Sun Yingsha three World Cup titles",
      "table tennis LA28 Olympics",
      "Swaythling Cup 2026 London",
      "Dakar Youth Olympics table tennis",
      "table tennis news",
    ],
    hero: {
      src: "/blog/wang-manyu-forehand-2016.webp",
      width: 1200,
      height: 675,
      alt: "Wang Manyu in a yellow and green shirt with her racket ready and the ball in the air",
      caption: "Wang Manyu at the 2016 Chinese national championships. Archive photo, not from 2026.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_12.jpeg",
    },
    intro:
      "China won both team titles in London, swept the Asian Games and took the Mixed Team World Cup 8-1. Yet in 11 top-tier WTT events, Wang Chuqin won the only men's singles title, and China left the Dakar Youth Olympics without a table tennis medal. That is the picture in Xinhua's year-end review, published on 24 December.",
    takeaways: [
      "**Team worlds, London:** China's women won a seventh straight Corbillon Cup, the men a 12th straight Swaythling Cup, per Xinhua.",
      "**World Cup:** Sun Yingsha beat Wang Manyu 4-1 for a third straight title, and Wang Chuqin beat Sora Matsushima in seven games.",
      "**Weak spot:** Wang Chuqin's Singapore Smash was China's only men's singles title across 11 top-tier WTT Series events.",
      "**Youth:** no medals at the Dakar Youth Olympics, China's worst result in the 16-year history of the Games' table tennis.",
      "**Caveat:** I read one source, a Xinhua piece on People's Daily Online, so treat figures as that outlet's account.",
    ],
    sections: [
      {
        heading: "A year of trophies",
        blocks: [
          "According to the [Xinhua review](https://en.people.cn/n3/2026/1224/c90000-20532664.html), the [2026 World Team Championships in London](https://en.wikipedia.org/wiki/2026_World_Team_Table_Tennis_Championships) ended in two Chinese wins. In the men's final against Japan, Liang Jingkun came back from two games down, and from 3-8 in the decider, to beat [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto). In the women's final, [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) lost her first match, then beat [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata) in the deciding rubber.",
          "[Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) beat Wang Manyu 4-1 in the World Cup final, the first woman to win three in a row, and edged her 4-3 for her first Asian Cup. [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) beat [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) in seven games for his first World Cup and Harimoto to keep the Asian Cup.",
          "At the Asian Games China took six golds, four silvers and one bronze, with Wang Manyu and Lin Shidong winning the singles. It finished the year with the 8-1 win over Japan at the [Mixed Team World Cup](/blog/mixed-team-world-cup-2026-final-china-beat-japan-8-1-fourth-straight-title) and a [Finals title for Sun and Wang Chuqin](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title) in mixed doubles.",
        ],
      },
      {
        heading: "The cracks: men's singles and youth",
        image: {
          src: "/blog/hayata-hina-hero.webp",
          width: 1000,
          height: 666,
          alt: "Japan's Hina Hayata in a green and black shirt leaning in to play a shot over the net",
          caption: "Japan's Hina Hayata in action. Archive photo from the 2017 Asian Championships in Wuxi, not from 2026.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Hayata_Hina_ATTC2017_9.jpeg",
        },
        blocks: [
          "The review is blunt. Wang Chuqin's win at the Singapore Smash was the only men's singles title for China in 11 top-tier WTT Series events. He was also the only Chinese man in the year-end top 10, while Japan had three and France two. Injuries kept him out of several events in the second half, and he briefly dropped out of the world's top three.",
          "It also lists late collapses, with the men's squad repeatedly losing leads from game points, match points or deciding-game advantages. At the Dakar Youth Olympics, China won no table tennis medals.",
          "**Why it matters:** the rivals are real. Xinhua names Harimoto, Matsushima, the Lebrun brothers, [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano), Truls Moregard, Lin Yun-ju and Jang Woo-jin as podium threats. See the [December rankings](/blog/ittf-world-rankings-december-2026-sun-yingsha-no-1-matsushima-calderano-top-5) for where they stand.",
        ],
      },
      {
        heading: "Looking ahead to LA28",
        blocks: [
          "Per Xinhua, table tennis at the 2028 Los Angeles Olympics will have six medal events, the most of any racket sport, with athlete quotas unchanged. That makes squad depth and flexible doubles and mixed pairings more valuable. Chinese Table Tennis Association president Wang Liqin is quoted: \"Our journey has been extraordinarily challenging.\" The article calls for more pressure training for young players.",
          "The next test comes soon: see the [WTT Champions Shanghai preview](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) and the [2027 calendar](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates).",
        ],
      },
      {
        heading: "Learn from the decider",
        blocks: [
          "Liang's comeback from 3-8 is a lesson for club players too: deciding games are won by routines. Log your own close matches in [Ping Pong & Table Tennis Log](/), add a new serve from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Xinhua / People's Daily Online: Chinese table tennis in 2026 (24 Dec 2026)", url: "https://en.people.cn/n3/2026/1224/c90000-20532664.html" },
      { label: "Wikipedia: 2026 World Team Table Tennis Championships", url: "https://en.wikipedia.org/wiki/2026_World_Team_Table_Tennis_Championships" },
    ],
  },
  {
    slug: "ittf-world-rankings-december-2026-sun-yingsha-no-1-matsushima-calderano-top-5",
    topic: "news",
    title: "ITTF World Rankings December 2026: Sun Yingsha Back at No. 1, Calderano Hits Top 5",
    seoTitle: "ITTF World Rankings Dec 2026: Sun Yingsha No. 1, Matsushima, Calderano",
    description:
      "The 14 December ITTF rankings: Sun Yingsha retakes women's No. 1, Sora Matsushima stays top of the men's list, Calderano climbs to 5th and Togami to 9th.",
    published: "2026-12-25",
    readMinutes: 4,
    keywords: [
      "ITTF world rankings December 2026",
      "Sun Yingsha world number 1",
      "Sora Matsushima world number 1",
      "Hugo Calderano world ranking",
      "table tennis world ranking",
      "WTT Finals ranking points",
      "table tennis news",
    ],
    hero: {
      src: "/blog/sun-yingsha-wang-chuqin-2018.webp",
      width: 1200,
      height: 675,
      alt: "Sun Yingsha and Wang Chuqin in red China shirts side by side during a mixed doubles final",
      caption: "Sun Yingsha with Wang Chuqin at the 2018 Summer Youth Olympics in Buenos Aires. Archive photo.",
      credit: "Marcus Cyron, CC BY-SA 3.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_193.jpg",
    },
    intro:
      "A single title in Hong Kong was worth 1,500 ranking points, and the new ITTF lists show what that does. Sun Yingsha is world No. 1 again, Hugo Calderano jumped from 7th to 5th, and Shunsuke Togami climbed from 12th to 9th after reaching the final.",
    takeaways: [
      "**Women:** Sun Yingsha is back at No. 1 and Wang Manyu drops to 2nd, per the list released on 14 December.",
      "**Men:** Sora Matsushima keeps No. 1, Wang Chuqin moves from 3rd to 2nd and Felix Lebrun from 4th to 3rd.",
      "**Calderano:** the Finals champion rises from 7th to 5th, his place in a top 10 that is otherwise Asian and European.",
      "**Togami:** the runner-up climbs three places to 9th, so Japan has three men in the top 10.",
      "**Caveat:** I saw the top 10 lists but not the point totals, so no gaps are quoted here.",
    ],
    sections: [
      {
        heading: "Women: Sun Yingsha regains No. 1",
        image: {
          src: "/blog/wang-manyu.webp",
          width: 1000,
          height: 666,
          alt: "Wang Manyu in a yellow and green shirt returning the ball at the table",
          caption: "Wang Manyu in action, in an archive photo from 2016. Not from the Hong Kong event.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_10.jpeg",
        },
        blocks: [
          "[Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) won the WTT Finals singles title, worth 1,500 points, and the women's ranking released on 14 December reflects it. According to [TV Tokyo's table](https://www.tv-tokyo.co.jp/sports/articles/2026/12/044589.html), the top 10 reads: 1 Sun Yingsha, 2 [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu), 3 Miwa Harimoto, 4 Wang Yidi, 5 Kuai Man, 6 [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata), 7 Chen Xingtong, 8 Chen Yi, 9 Hitomi Sato and 10 Satsuki Ofuji.",
          "Sun and Wang Manyu swapped places, and Wang Yidi, the Finals runner-up, moved from 5th to 4th, swapping with Kuai Man. Japan holds four of the top 10 places, and Honoka Hashimoto rose from 13th to 11th. Read our [Finals recap](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title) for the scores.",
          "**Why it matters:** the order decides seeding in the [WTT Champions Shanghai draw](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) and every event after it.",
        ],
      },
      {
        heading: "Men: Matsushima holds, Calderano and Togami climb",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017. Not from Hong Kong.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "The men's top 10 from the [same 14 December list](https://www.tv-tokyo.co.jp/sports/articles/2026/12/044590.html): 1 [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), 2 [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin), 3 [Felix Lebrun](https://en.wikipedia.org/wiki/Felix_Lebrun), 4 [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto), 5 [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano), 6 Lin Yun-ju, 7 Truls Moregard, 8 Jang Woo-jin, 9 Shunsuke Togami and 10 Alexis Lebrun.",
          "Harimoto fell from 2nd to 4th after an early exit in Hong Kong, while Calderano beat Wang Chuqin in the semifinal and Togami in the final to rise from 7th to 5th. Lin Yun-ju and Moregard each slipped one place.",
          "Japanese outlet [Spread Sports](https://spread-sports.jp/archives/405349) reports Matsushima has now been world No. 1 for 12 straight weeks, and that the week 52 list left the top spots unchanged.",
          "**Why it matters:** three Japanese men in the top 10 is a strong base for the 2027 season, and Calderano shows a non-Asian, non-European player can reach the same level.",
        ],
      },
      {
        heading: "What to watch",
        blocks: [
          "The next points arrive in January at Shanghai; our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) lists every date.",
          "Rankings reward consistency. Track your own results in [Ping Pong & Table Tennis Log](/), learn a new serve from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "TV Tokyo: women's singles world ranking (14 Dec 2026)", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044589.html" },
      { label: "TV Tokyo: men's singles world ranking top 50", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044590.html" },
      { label: "TV Tokyo: Calderano wins WTT Finals Hong Kong", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044571.html" },
      { label: "Spread Sports: men's world ranking week 52", url: "https://spread-sports.jp/archives/405349" },
    ],
  },
  {
    slug: "table-tennis-brisbane-2032-olympics-recommended-eu-sanctions-russian-athletes-ettu-ittf",
    topic: "news",
    title: "Table Tennis at Brisbane 2032: Olympic Spot Looks Safe, EU Sanctions Add Doubt",
    seoTitle: "Table Tennis Brisbane 2032 Olympics + EU Sanctions on Russian Athletes",
    description:
      "Table tennis is among the sports recommended for Brisbane 2032, with a final vote in April 2027. Meanwhile new EU sanctions clash with ITTF and ETTU rules on Russian players.",
    published: "2026-12-24",
    readMinutes: 4,
    keywords: [
      "table tennis Brisbane 2032",
      "table tennis Olympics 2032",
      "EU sanctions Russian athletes",
      "ITTF Russian players",
      "ETTU statement",
      "IOC Session April 2027",
      "table tennis news",
    ],
    hero: {
      src: "/blog/paris-2024-table-tennis.webp",
      width: 1200,
      height: 675,
      alt: "Three table tennis tables in play in front of Paris 2024 boards at the Olympic Games",
      caption: "Table tennis at the Paris 2024 Olympic Games. Archive photo.",
      credit: "Daieuxetdailleurs, CC BY 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Matchs_de_32e_de_finale_-_Tennis_de_table_Jeux_Olympiques_2024_-_Paris_Arena_Sud_-_2024-07-29_-_02.jpg",
    },
    intro:
      "No matches this week, but two off-court stories could shape the sport's next few years. Table tennis looks set to stay on the Olympic programme for Brisbane 2032, and new EU sanctions on Russian athletes now collide with the rules the ITTF and ETTU adopted in July.",
    takeaways: [
      "**Brisbane 2032:** one report on the IOC Executive Board's decision lists table tennis among the 38 sports accepted automatically.",
      "**Final vote:** the full programme is settled at the 147th IOC Session in Punta Cana in April 2027.",
      "**EU sanctions:** a 22nd package, reported as formally approved on 17 December, says Russian athletes may compete in the EU only as neutrals, without flag or anthem.",
      "**The clash:** the ITTF and ETTU let Russian and Belarusian passport holders compete from 28 July 2026 under normal conditions, and they apply the same rules as for everyone else.",
      "**Caveat:** I did not find a source on how the sanctions apply to table tennis events, so that part is open.",
    ],
    sections: [
      {
        heading: "Brisbane 2032: table tennis on the safe list",
        blocks: [
          "The IOC Executive Board has confirmed which sports it recommends for [Brisbane 2032](https://en.wikipedia.org/wiki/2032_Summer_Olympics). A [Flashscore report](https://www.flashscore.com/news/2032-olympic-games-programme-takes-shape-38-sports-settled-nine-to-be-added/bToNNFtA/) puts table tennis in the list of sports to be automatically accepted, one of 38 settled. Nine current sports and nine candidates still face a comparison, according to the same report.",
          "Nothing is final yet. The [IOC says](https://www.olympics.com/ioc/news/brisbane-2032-sports-programme-to-be-finalised-at-147th-ioc-session-in-april-2027) the programme will be finalised at the 147th IOC Session in Punta Cana, Dominican Republic, in April 2027. The Games run 23 July to 8 August 2032.",
          "**Why it matters:** the Olympics are the biggest stage and funding source for national federations. Table tennis already has a [mixed team event at LA 2028](https://ittf.com/2025/04/09/ittf-celebrates-historic-inclusion-of-mixed-team-event-at-los-angeles-2028-olympic-games), so a spot in Brisbane keeps the long-term plan intact.",
        ],
      },
      {
        heading: "EU sanctions meet the ITTF's open door",
        image: {
          src: "/blog/sud-de-france-arena-montpellier-hero.webp",
          width: 1200,
          height: 675,
          alt: "Angular glass and metal facade of the Arena in Montpellier, France, under a clear blue sky",
          caption: "The Arena in Montpellier, host of a 2027 ITTF event in the EU. Archive photo from 2017.",
          credit: "Marianne Casamance, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Arena_de_Montpellier_(FRA).jpg",
        },
        blocks: [
          "On 14 December EU countries agreed the 22nd sanctions package against Russia, [per Reuters via The Star](https://www.thestar.com.my/sport/others/2026/12/14/olympics-eu-sanctions-on-russian-athletes-deepens-crisis-in-international-sport). Russian athletes may compete in the EU only as neutrals, without flag or anthem. Russian officials cannot attend in an official capacity, and Russian nationals are barred from governing posts and voting rights in sports federations based in the bloc. [Ukrainian outlet NV](https://english.nv.ua/nation/russian-teams-barred-from-competing-in-eu-under-22nd-sanctions-package-50669004.html) reports the package was formally approved on 17 December.",
          "Table tennis took the opposite course in July. The [ETTU statement](https://www.ettu.org/ettu-statement-on-the-participation-of-athletes-holding-russian-or-belarusian-passports/) says athletes with Russian or Belarusian passports may take part in individual and team events \"without restrictions and under the same conditions as all other athletes\" from 28 July 2026, following ITTF decisions on 17 June (Belarus) and 10 July (Russia) and an IOC decision on 7 July. The ETTU also says it keeps supporting Ukrainian athletes, and that its decision does not override applicable law or host-country requirements.",
          "That last clause is the interesting one. Europe hosts many events, including the [2027 Singles World Cup in Montpellier](/blog/ittf-singles-world-cup-montpellier-2027-galbot-robots-youth-series-news). I found no statement from the ITTF or ETTU on how the new sanctions apply to table tennis, so treat any specific impact as unconfirmed. One federation official told Reuters some federations are looking at moving events planned for Europe.",
        ],
      },
      {
        heading: "What to watch",
        blocks: [
          "Watch for ITTF and ETTU statements, and for April 2027's IOC vote. The competition itself returns at [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) in January; our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) has every date.",
          "In the meantime, keep your own game moving: log sessions in [Ping Pong & Table Tennis Log](/), learn a new serve in the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and try the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Flashscore: 2032 Olympic programme takes shape", url: "https://www.flashscore.com/news/2032-olympic-games-programme-takes-shape-38-sports-settled-nine-to-be-added/bToNNFtA/" },
      { label: "IOC: Brisbane 2032 sports programme to be finalised in April 2027", url: "https://www.olympics.com/ioc/news/brisbane-2032-sports-programme-to-be-finalised-at-147th-ioc-session-in-april-2027" },
      { label: "The Star (Reuters): EU sanctions on Russian athletes deepen crisis", url: "https://www.thestar.com.my/sport/others/2026/12/14/olympics-eu-sanctions-on-russian-athletes-deepens-crisis-in-international-sport" },
      { label: "NV: Russian teams barred from competing in EU", url: "https://english.nv.ua/nation/russian-teams-barred-from-competing-in-eu-under-22nd-sanctions-package-50669004.html" },
      { label: "ETTU: statement on Russian and Belarusian passport holders", url: "https://www.ettu.org/ettu-statement-on-the-participation-of-athletes-holding-russian-or-belarusian-passports/" },
    ],
  },
  {
    slug: "lebrun-tshow-adidas-arena-paris-table-tennis-show-calderano-gauzy-pavade",
    topic: "news",
    title: "Lebrun Tshow in Paris: Table Tennis Show at Adidas Arena With Calderano",
    seoTitle: "Lebrun Tshow Paris: Table Tennis Show With Calderano, Gauzy, Pavade",
    description:
      "Alexis and Félix Lebrun closed their Tshow tour at Paris's Adidas Arena on 22 December with Calderano, Gauzy, Takahashi and Pavade. Format, lineup and what it means.",
    published: "2026-12-23",
    readMinutes: 4,
    keywords: [
      "Lebrun Tshow",
      "Félix Lebrun",
      "Alexis Lebrun",
      "Adidas Arena table tennis",
      "table tennis exhibition Paris",
      "Hugo Calderano",
      "Prithika Pavade",
      "table tennis news",
    ],
    hero: {
      src: "/blog/felix-lebrun.webp",
      width: 1200,
      height: 675,
      alt: "Felix Lebrun leaning over the table to play a forehand with the ball just leaving his paddle",
      caption: "Félix Lebrun in action. Archive photo from the 2022 European Championships in Munich, not from the Tshow.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
    },
    intro:
      "Table tennis in an 8,000-seat arena, with a DJ, bonus cards and penalty cards? That was the idea behind the Tshow. The Lebrun brothers finished their first French exhibition tour on Tuesday 22 December at the Adidas Arena in Paris, with two shows on the same day.",
    takeaways: [
      "**The Tshow** is a live table tennis show by Alexis and Félix Lebrun, six shows in four French cities from 19 to 22 December 2026.",
      "**Paris finale:** Tuesday 22 December at the Adidas Arena, a 4 p.m. and an 8:45 p.m. session.",
      "**Lineup:** the Lebruns, Hugo Calderano, Bruna Takahashi, Simon Gauzy and Prithika Pavade.",
      "**Format:** skill challenges, a DJ set and interviews, then singles and doubles played to 7 points, with sudden death at 6-6; bonus and penalty cards can swing a match.",
      "**Caveat:** we found no match report from the shows, so this post covers the announced format and lineup, not results.",
    ],
    sections: [
      {
        heading: "What the Tshow is",
        blocks: [
          "The [Paris city listing](https://www.paris.fr/evenements/tshow-a-l-adidas-arena-123890) describes a live, immersive show rather than a standard tournament: high-level matches, a DJ, a speaker and crowd activities, pitched at families, friends and casual fans as well as players. Matches are singles, doubles and mixed doubles, with skill and reflex challenges, and bonus and penalty cards that can change the outcome.",
          "According to [L'Essentiel de l'Éco](https://lessentieldeleco.fr/7316-tennis-de-table-les-freres-lebrun-lancent-une-tournee-spectacle-en-france/), the tour had six shows in four cities (Reims, Amiens, Amnéville and Paris), and the show runs in three parts: technical challenges for speed, precision and consistency, then a DJ set with player interviews, then the short-format tournament to 7 points. The shows were to be broadcast on L'Équipe's channel.",
        ],
      },
      {
        heading: "The lineup: Lebruns plus Calderano",
        image: {
          src: "/blog/alexis-lebrun-return.webp",
          width: 1000,
          height: 666,
          alt: "Alexis Lebrun in a red France shirt crouching to receive a serve, with the ball just above the table",
          caption: "Alexis Lebrun receiving serve. Archive photo from the 2022 European Championships in Munich, not from the Tshow.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9641.jpg",
        },
        blocks: [
          "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) and [Alexis Lebrun](https://en.wikipedia.org/wiki/Alexis_Lebrun) headline. With them: Brazil's [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) and Bruna Takahashi, France's team captain Simon Gauzy and Prithika Pavade, the top-ranked French woman in the announcement.",
          "Calderano is the neat link to the pro tour. A week and a half earlier he won the [WTT Finals in Hong Kong](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title), beating Togami 4-3 in the final.",
          "**Why it matters:** an arena show for table tennis in France is a sign of how far the Lebruns' Paris 2024 bronze medals have pushed the sport's profile there. Short formats and cards are also a very different way to watch a game that can look hard to follow on TV.",
        ],
      },
      {
        heading: "What next",
        blocks: [
          "The pro tour is on a short break. The next big date is [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) in January, and our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) lists every event.",
          "Fancy a first-to-7 game at home? Sudden death at 6-6 is a great drill for nerves. Log the results in [Ping Pong & Table Tennis Log](/), learn a new serve in the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Paris.fr: Tshow à l'Adidas Arena", url: "https://www.paris.fr/evenements/tshow-a-l-adidas-arena-123890" },
      { label: "L'Essentiel de l'Éco: les frères Lebrun lancent une tournée spectacle en France", url: "https://lessentieldeleco.fr/7316-tennis-de-table-les-freres-lebrun-lancent-une-tournee-spectacle-en-france/" },
      { label: "TV Tokyo: Calderano wins WTT Finals Hong Kong", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044571.html" },
    ],
  },
  {
    slug: "us-open-table-tennis-2026-zhang-jianhao-kotomi-omoda-win-singles-las-vegas",
    topic: "results",
    title: "US Open Table Tennis 2026: Zhang Jianhao and Kotomi Omoda Win in Las Vegas",
    seoTitle: "US Open Table Tennis 2026 Results: Zhang Jianhao, Kotomi Omoda Win Singles",
    description:
      "Results from the 2026 US Open table tennis in Las Vegas: 20-year-old Zhang Jianhao sweeps Robinot 4-0, Kotomi Omoda wins women's singles, Ma Jinbao takes two doubles titles.",
    published: "2026-12-22",
    readMinutes: 4,
    keywords: [
      "US Open table tennis 2026 results",
      "Zhang Jianhao",
      "Kotomi Omoda",
      "US Open table tennis Las Vegas",
      "Ma Jinbao",
      "Alexandre Robinot",
      "USATT US Open",
      "table tennis news",
    ],
    hero: {
      src: "/blog/asian-games-2026-arena.webp",
      width: 1200,
      height: 675,
      alt: "Packed arena with several blue table tennis courts in play at a World Team Table Tennis Championships",
      caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Las Vegas.",
      credit: "Bearas, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2026_World_Team_Table_Tennis_Championships_20260503_135123.jpg",
    },
    intro:
      "A 20-year-old from China knocked out the top seed and then did not drop a single game in the final. The 2026 US Open at Mandalay Bay in Las Vegas ended on Sunday with Zhang Jianhao and Kotomi Omoda as singles champions, and Ma Jinbao leaving with two doubles titles.",
    takeaways: [
      "**Zhang Jianhao (China) won the men's singles 4-0** over France's Alexandre Robinot (11-6, 11-8, 11-9, 11-3).",
      "**Zhang beat top seed An Jaehyun 4-1 in the quarterfinals** and two-time former champion Kou Lei 3-1 in the round of 16.",
      "**Kotomi Omoda (Japan, third seed) won the women's singles 4-2** over compatriot Honoka Kawakita.",
      "**Ma Jinbao won two doubles titles:** men's with Nikhil Kumar and mixed with Omoda.",
      "More than 1,200 players took part over six days, per [USATT](https://www.usatt.org/news/2026/december/16/2026-us-open-table-tennis-championships-underway-in-las-vegas).",
    ],
    sections: [
      {
        heading: "Men's singles: Zhang Jianhao stays perfect in the final",
        blocks: [
          "Zhang's route was the story. He beat two-time former champion Kou Lei 3-1 in the round of 16, upset top seed An Jaehyun of South Korea 4-1 in the quarterfinals and beat Australia's Aditya Sareen 4-0 in the semifinals. In the final he faced Alexandre Robinot of France and won 4-0, with scores of 11-6, 11-8, 11-9 and 11-3. [USATT's report](https://www.usatt.org/news/2026/december/21/omoda-and-zhang-capture-singles-championships-at-2026-us-open) gives his age as 20.",
          "Robinot reached the final by beating Sri Lanka's Senura Silva in the semifinals. His résumé includes the 2018 French national singles and doubles titles and a team silver at the 2018 Mediterranean Games.",
          "**Why it matters:** the US Open draws a mix of pros and rising talent, and a 20-year-old taking out the top seed and a former champion on the way is a name to watch in 2027.",
        ],
      },
      {
        heading: "Women's singles: Omoda wins an all-Japan final",
        blocks: [
          "Third seed Kotomi Omoda beat compatriot Honoka Kawakita 4-2 (11-7, 11-7, 9-11, 11-6, 8-11, 11-5). Kawakita had beaten American Irene Yeoh in the semifinals. Omoda added a second title in mixed doubles, so she left Las Vegas with two.",
        ],
      },
      {
        heading: "Doubles: Ma Jinbao's double",
        blocks: [
          "Ma Jinbao and Nikhil Kumar won the men's doubles 3-1 (11-8, 11-8, 11-13, 11-6) over Jung Seong-won and Zhang Jianhao. Ma then paired with Omoda to win mixed doubles 3-2 (6-11, 11-8, 11-9, 10-12, 11-6) against Yiran Wu and Eunjung Ban. In women's doubles, I Chi Wu and Yurina Okamoto won 3-0 (11-8, 11-6, 11-6) over Jessica Reyes-Lai and Tiffany Ke. See USATT's [doubles report](https://www.usatt.org/news/2026/december/21/ma-jinbao-claims-two-doubles-titles-as-2026-us-open-crowns-champions).",
          "Zhang lost the doubles final one day before winning the singles title, which is a good reminder that finals are won one match at a time.",
        ],
      },
      {
        heading: "What next",
        blocks: [
          "The pro tour is on break until [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) in January, and our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) has the dates. For the Chinese Nationals in Fuzhou, see our [previous roundup](/blog/chinese-national-table-tennis-championships-2026-fuzhou-us-open-las-vegas-wtt-tam-welfare); we have not seen final results from there yet.",
          "Want to play like a champion? Log your own matches in [Ping Pong & Table Tennis Log](/), learn a new serve in the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and try the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "USATT: Omoda and Zhang Capture Singles Championships at 2026 U.S. Open", url: "https://www.usatt.org/news/2026/december/21/omoda-and-zhang-capture-singles-championships-at-2026-us-open" },
      { label: "USATT: Ma Jinbao Claims Two Doubles Titles", url: "https://www.usatt.org/news/2026/december/21/ma-jinbao-claims-two-doubles-titles-as-2026-us-open-crowns-champions" },
      { label: "USATT: 2026 U.S. Open underway in Las Vegas", url: "https://www.usatt.org/news/2026/december/16/2026-us-open-table-tennis-championships-underway-in-las-vegas" },
    ],
  },
  {
    slug: "chinese-national-table-tennis-championships-2026-fuzhou-us-open-las-vegas-wtt-tam-welfare",
    topic: "news",
    title: "Chinese National Championships 2026 in Fuzhou, US Open and WTT News",
    seoTitle: "Chinese National Table Tennis Championships 2026 Fuzhou + US Open Las Vegas",
    description:
      "While the pros rest, 350 players fight at the Chinese National Championships in Fuzhou and the US Open runs in Las Vegas. Plus WTT chief Chris Tam on welfare.",
    published: "2026-12-21",
    readMinutes: 4,
    keywords: [
      "Chinese National Table Tennis Championships 2026",
      "全锦赛 Fuzhou",
      "US Open table tennis 2026",
      "US Open table tennis Las Vegas",
      "Chris Tam WTT",
      "WTT player welfare",
      "table tennis news",
      "table tennis this week",
    ],
    hero: {
      src: "/blog/wang-manyu-national-2016.webp",
      width: 1200,
      height: 675,
      alt: "Wang Manyu in a yellow and green shirt with the ball in the air above her",
      caption: "Wang Manyu at the 2016 Chinese national championships. Archive photo, not from Fuzhou.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_4.jpeg",
    },
    intro:
      "The WTT tour is on holiday, but table tennis is not. This week about 350 players are battling at the Chinese National Championships in Fuzhou, and the US Open is wrapping up in Las Vegas. Here is what we could confirm, and what we could not.",
    takeaways: [
      "**The Chinese National Championships (team and singles) opened on 16 December in Fuzhou,** with about 350 players from 27 provinces, regions and municipalities, per [Guangming Online](https://m.gmw.cn/2026-12/17/content_39158311.htm).",
      "**Opening-day group results included** Shaanxi 3-0 Hainan, Henan 3-0 Anhui and Hunan Henggang 3-0 Hebei Second Team. Titles were not decided in the sources we could read.",
      "**The 2026 US Open runs 16-21 December at Mandalay Bay in Las Vegas,** with five major titles and three doubles finals on the final day, per [USATT](https://www.usatt.org/2026-us-open-table-tennis-championships).",
      "**WTT's new managing director Chris Tam says player welfare, not profit, is the priority** and ruled out widening the calendar, according to [SCMP](https://www.scmp.com/sport/other-sport/article/3378195/player-welfare-not-profits-remain-world-table-tennis-top-priority-new-head-says) (search snippet only).",
    ],
    sections: [
      {
        heading: "Chinese National Championships: 350 players in Fuzhou",
        blocks: [
          "The national championships are where China's next stars are made and where the provincial teams settle scores. The [team and singles events opened on 16 December in Fuzhou](https://m.gmw.cn/2026-12/17/content_39158311.htm), with group matches first. The singles finals are listed for 23 December.",
          "The opening day brought a batch of straightforward wins: Shaanxi beat Hainan 3-0 (Ding Mengbo beat Ma Qiancheng 3-1 in the opening rubber), Henan beat Anhui 3-0 (Niu Guankai beat Ni Shunyu 3-0), Hunan Henggang beat Hebei Second Team 3-0 (Xie Congfan beat Yuan Jianbo 3-0) and Liaoning Second Team beat Shanxi 3-1, with Wang Zining edging Han Qiyao 3-2.",
          "**Why it matters:** this is the domestic pipeline behind the stars you see at [WTT events](https://www.worldtabletennis.com). We could not find team champions or singles results yet, so we are not guessing them.",
        ],
      },
      {
        heading: "US Open in Las Vegas",
        blocks: [
          "The [2026 U.S. Open](https://www.usatt.org/2026-us-open-table-tennis-championships) runs 16-21 December at the Mandalay Bay Resort and Convention Center. USATT said four players were still alive in the men's and women's singles, with men's, women's and mixed doubles finals also on the schedule, and the latest singles result we found was France's Alexandre Robinot in the men's quarterfinals on 19 December.",
          "Final results will be posted on the [USATT results page](https://www.usatt.org/news/2026-us-open). We have not seen them, so check there for the champions.",
        ],
      },
      {
        heading: "WTT's new boss on welfare and the calendar",
        blocks: [
          "In an interview reported by SCMP, [Chris Tam](/blog/chris-tam-wtt-managing-director-africa-championships-tangier-2026), who took over as WTT managing director after Steve Dainton left, said player welfare and the sport's development have always been, and will remain, WTT's top priorities. He also ruled out expanding the calendar beyond its current tiers. SCMP blocks automated readers, so this comes from the search snippet only.",
          "**Why it matters:** players have complained about packed schedules for years. WTT already dropped mandatory participation at Grand Smashes in early 2025, and a fixed calendar is good news if it holds. Our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) lists what is coming, and [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) opens the season in January.",
        ],
      },
      {
        heading: "Use the break",
        blocks: [
          "The off-season is when you improve. Log your matches in [Ping Pong & Table Tennis Log](/), learn a new serve in the [serve library](/serves), study [spin](/spins), work through the [drills](/drills) and test the rules in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Guangming Online: National Championships team and singles open (Chinese)", url: "https://m.gmw.cn/2026-12/17/content_39158311.htm" },
      { label: "USATT: 2026 U.S. Open Table Tennis Championships", url: "https://www.usatt.org/2026-us-open-table-tennis-championships" },
      { label: "USATT: 2026 US Open news", url: "https://www.usatt.org/news/2026-us-open" },
      { label: "SCMP: Player welfare, not profits, to remain WTT's top priority (snippet only)", url: "https://www.scmp.com/sport/other-sport/article/3378195/player-welfare-not-profits-remain-world-table-tennis-top-priority-new-head-says" },
    ],
  },
  {
    slug: "ittf-singles-world-cup-montpellier-2027-galbot-robots-youth-series-news",
    topic: "news",
    title: "ITTF Singles World Cup 2027 in Montpellier: Galbot Robots and Youth Series News",
    seoTitle: "ITTF Singles World Cup Montpellier 2027: Dates, Galbot Robots, Youth Series",
    description:
      "The ITTF Singles World Cup hits Montpellier on 29 March-4 April 2027, with Galbot's robots set to debut there. Plus the new ITTF | WTT Youth Series and key dates.",
    published: "2026-12-17",
    readMinutes: 4,
    keywords: [
      "ITTF Singles World Cup 2027",
      "Singles World Cup Montpellier",
      "Galbot ITTF",
      "table tennis robots",
      "ITTF WTT Youth Series",
      "Sud de France Arena table tennis",
      "table tennis 2027 calendar",
      "table tennis news",
    ],
    hero: {
      src: "/blog/sud-de-france-arena-montpellier-hero.webp",
      width: 1200,
      height: 675,
      alt: "Angular glass and metal facade of the Arena in Montpellier, France, under a clear blue sky",
      caption: "The Arena in Montpellier, venue of the 2027 Singles World Cup. Archive photo from 2017.",
      credit: "Marianne Casamance, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Arena_de_Montpellier_(FRA).jpg",
    },
    intro:
      "With the 2026 season over, the next big headline is already on the calendar: the ITTF Singles World Cup lands in Montpellier on 29 March 2027, and a humanoid-robot company has said it will bring its first international showcase there. Here is what we know, what we do not, and the other ITTF news from the quiet weeks after Hong Kong.",
    takeaways: [
      "**The Singles World Cup runs 29 March-4 April 2027** at the Sud de France Arena near Montpellier, per the [French federation (FFTT)](https://fftt.com/coupe-du-monde-individuelle-ittf-2027).",
      "**It is the first time the men's and women's singles World Cups are held together in France,** says the FFTT. Format and field are not published yet.",
      "**Galbot, an embodied-AI company, is now an official partner of the ITTF World Cup,** with a first international showcase planned for Montpellier, per press coverage of the joint release.",
      "**The ITTF takes the lead on the Youth Series from 2027,** now called the ITTF | WTT Youth Series, under a new Member Associations Department from 1 January.",
      "**Next on the calendar:** the Doubles World Cup in Macao on 19-25 April 2027, and a 2028 World Cup in Paris.",
    ],
    sections: [
      {
        heading: "Singles World Cup 2027: Montpellier, 29 March-4 April",
        image: {
          src: "/blog/sud-de-france-arena-montpellier-entrance.webp",
          width: 1000,
          height: 666,
          alt: "Entrance of the Arena in Montpellier with a sloping facade and a sign reading Parc des Expositions de Montpellier",
          caption: "The Arena's entrance at the Parc des Expositions. Archive photo from 2017, not from a table tennis event.",
          credit: "Marianne Casamance, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Arena_de_Montpellier_1.jpg",
        },
        blocks: [
          "The FFTT lists the [ITTF Singles World Cup Montpellier 2027](https://fftt.com/coupe-du-monde-individuelle-ittf-2027) for 29 March to 4 April 2027 at the Sud de France Arena. Regional tourism listings place the arena in Pérols, in the Montpellier area, and say the French federation organises the event with World Table Tennis Management Group.",
          "Fans may remember the building: it hosted this autumn's [WTT Champions Montpellier](/blog/jang-woojin-wins-wtt-champions-montpellier-2026-sun-yingsha-kuai-man-final). A 2028 edition is also planned for Paris, an Olympic year, but dates and venue have not been announced.",
          "**Why it matters:** a World Cup is a one-week, top-players-only event, so it is among the best chances in spring to see the stars in a single venue. We could not find the draw size, qualification rules or ticket details, so we are not guessing them.",
        ],
      },
      {
        heading: "Galbot: robots join the World Cup",
        blocks: [
          "On 3 December the [ITTF announced Galbot](https://www.ittf.com/2026/12/03/ittf-welcomes-its-first-embodied-ai-partner-galbot-joins-to-build-a-new-ecosystem-for-table-tennis/) as an Official Partner of the ITTF World Cup, the first embodied-AI company to partner with the federation. We could not open the ITTF page ourselves, so the details below come from [press coverage of the joint release](https://technode.global/prnasia/galbot-and-ittf-announce-strategic-partnership-in-embodied-ai-as-federation-marks-its-centenary/). That coverage ties the news to the federation's 100th year, and quotes Galbot founder He Wang and ITTF President [Petra Sörling](https://en.wikipedia.org/wiki/Petra_S%C3%B6rling).",
          "The partners list four planned areas: venue and athlete services, youth training, live entertainment, and matches between humans and robots. Their joint work is due to make its international debut at the Montpellier World Cup.",
          "Galbot's tennis robots completed autonomous rallies at the World Humanoid Robot Games in August, but nobody has shown a robot at a table tennis table at this level yet. **Why it matters:** expect a show, not a threat to the players, and expect training tools to be the practical part.",
        ],
      },
      {
        heading: "A new Youth Series from 2027",
        blocks: [
          "After the youth summit in Istanbul, the [ITTF said](https://www.ittf.com/2026/11/27/ittf-summit-in-istanbul-sets-course-for-the-future-of-youth-development/) a new Member Associations Department will start on 1 January 2027 and oversee the newly named ITTF | WTT Youth Series. According to a [forum repost](https://www.tabletennisdaily.com/forum/posts/596744/), the ITTF will take the lead on the series, with WTT alongside, and the department aims to be closer to its 227 members.",
          "No 2027 event list was in the sources we could read. Our coverage of the [World Youth Championships](/blog/world-youth-championships-2026-istanbul-china-three-team-titles-japan-u15-boys-usa-bronze) shows why the pipeline matters.",
        ],
      },
      {
        heading: "Rankings fix and what comes next",
        blocks: [
          "The ITTF also said an administrative error had wrongly removed points from some players, and that they were reinstated in the latest World Rankings. The full lists are on the [official rankings page](https://www.worldtabletennis.com/rankings).",
          "In January, [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) opens the season. Our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) lists the rest, and the [Hong Kong Finals recap](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title) covers the season finale.",
        ],
      },
      {
        heading: "Train for the spring",
        blocks: [
          "Four months is enough to improve one thing. Log your matches in [Ping Pong & Table Tennis Log](/) to see which opponents beat you, learn new serves in the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test your rules knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "FFTT: ITTF Singles World Cup 2027 (French)", url: "https://fftt.com/coupe-du-monde-individuelle-ittf-2027" },
      { label: "Hérault Tourisme: Singles World Cup 2027 listing (French)", url: "https://www.herault-tourisme.com/fr/fiche/fetes-et-manifestations/coupe-du-monde-individuelle-ittf-de-tennis-de-table-2027-perols_TFOFMALAR034V52V9US/" },
      { label: "ITTF: Galbot joins as first embodied AI partner (3 Dec 2026), headline only", url: "https://www.ittf.com/2026/12/03/ittf-welcomes-its-first-embodied-ai-partner-galbot-joins-to-build-a-new-ecosystem-for-table-tennis/" },
      { label: "TechNode: Galbot and ITTF strategic partnership press release", url: "https://technode.global/prnasia/galbot-and-ittf-announce-strategic-partnership-in-embodied-ai-as-federation-marks-its-centenary/" },
      { label: "ITTF: Youth Development Summit in Istanbul (27 Nov 2026), headline only", url: "https://www.ittf.com/2026/11/27/ittf-summit-in-istanbul-sets-course-for-the-future-of-youth-development/" },
      { label: "Table Tennis Daily: ITTF to lead next chapter of Youth Series", url: "https://www.tabletennisdaily.com/forum/posts/596744/" },
    ],
  },
  {
    slug: "fan-zhendong-borussia-dusseldorf-bundesliga-2026-27-unbeaten-start-first-loss-ionescu",
    topic: "news",
    title: "Fan Zhendong at Düsseldorf: Bundesliga Start, 8 Straight Wins, First Loss",
    seoTitle: "Fan Zhendong Bundesliga 2026-27: Düsseldorf Wins, First Loss to Ionescu",
    description:
      "Fan Zhendong won his first eight Bundesliga matches for Borussia Düsseldorf before losing to Saarbrücken's Ionescu. Debut, stats, rivals and the Zhang Jike Cup.",
    published: "2026-12-16",
    readMinutes: 4,
    keywords: [
      "Fan Zhendong Bundesliga",
      "Fan Zhendong Düsseldorf",
      "TTBL 2026-27",
      "Borussia Düsseldorf table tennis",
      "Fan Zhendong Ionescu",
      "table tennis Bundesliga results",
      "Zhang Jike Cup 2027",
      "table tennis news",
    ],
    hero: {
      src: "/blog/fan-zhendong-asian-2017.webp",
      width: 1200,
      height: 675,
      alt: "Fan Zhendong in a red China shirt playing a forehand with the ball in front of his racket",
      caption: "Fan Zhendong at the 2017 Asian Championships. Archive photo, not from Düsseldorf.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Fan_Zhendong_ATTC2017_113.jpeg",
    },
    intro:
      "The Hong Kong lights are off, but one of the sport's biggest names is still playing most weekends, and he has just lost. Olympic champion Fan Zhendong moved to Borussia Düsseldorf this summer and won his first eight Bundesliga matches before Saarbrücken's Ionescu stopped him. Here is how his first season in Düsseldorf colours has gone.",
    takeaways: [
      "**Fan joined Düsseldorf on a one-year deal for 2026/27** after winning the German title with Saarbrücken, per the [ETTU](https://www.ettu.org/borussia-dusseldorf-sign-olympic-champion-fan-zhendong/).",
      "**His Düsseldorf debut on 22 August was a 3-1 home win** over Bad Königshofen, with Fan winning both of his singles in front of 3,500+ fans.",
      "**A Chinese report from late November has him 9-1,** with eight straight wins ended by Saarbrücken's Romanian player Ionescu. We could not find the score.",
      "**He is second in the net-games table (+8)** behind Bad Homburg's Csaba András, per the same report.",
      "**Next up: the 2027 Zhang Jike Cup** opens in Nantong on 1-3 January, per Chinese media.",
    ],
    sections: [
      {
        heading: "From champion to rival: the move to Düsseldorf",
        blocks: [
          "Fan [Zhendong](https://en.wikipedia.org/wiki/Fan_Zhendong) ended last season in the best possible way. At the Final4 in Frankfurt he won all four of his singles and clinched the title in the last match: 3-2 over [Kanak Jha](https://en.wikipedia.org/wiki/Kanak_Jha) (6-11, 11-6, 11-8, 9-11, 11-6), after beating Dang Qiu 3-1 earlier in the final. Saarbrücken beat Düsseldorf 3-1 in front of about 5,600 fans, according to the [ETTU report](https://www.ettu.org/triple-dream-completed-1-fc-saarbrucken-tt-become-german-champions/).",
          "Weeks later he was wearing the losing finalist's colours. Düsseldorf signed him for 2026/27, and Jha and Dang Qiu, the two players he beat in that final, are now his teammates. The club says the move makes sense because Düsseldorf is \"where the heart of table tennis beats\".",
        ],
      },
      {
        heading: "Debut and a perfect start",
        blocks: [
          "Fan's first match came on 22 August at home. Düsseldorf beat TSV Bad Königshofen 3-1, and Fan won both of his singles: 3-1 over Andre Bertelsmeier (9-11, 11-5, 11-8, 11-9) and 3-1 over Filip Zeljko (11-4, 11-3, 9-11, 13-11), as the [TTBL match report](https://www.ttbl.de/news/post/6a8a24a0b1e7660001561b32) shows. More than 3,500 fans were in the hall.",
          "On 5 September he beat Romain Ruiz 3-0 and Benedikt Duda 3-0 (11-8, 11-8, 11-8) as Düsseldorf beat Bergneustadt 3-1 for a fourth win in four league games, per the [TTBL](https://www.ttbl.de/news/post/6a9c2ef4f9611d0001ecea0c). The same day's headline noted Düsseldorf had been knocked out of the cup.",
        ],
      },
      {
        heading: "The first loss, and the table",
        image: {
          src: "/blog/ovtcharov-frankfurt.webp",
          width: 1200,
          height: 675,
          alt: "Germany's Dimitrij Ovtcharov in a black, red and gold shirt clenching his fist after winning a point",
          caption: "Dimitrij Ovtcharov, who plays for Fulda-Maberzell. Archive photo from the 2022 European Championships in Munich, not from a Bundesliga match.",
          credit: "Sandro Halank, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Dimitrij_Ovtcharov_(GER)_2022.jpg",
        },
        blocks: [
          "A [Sina report](https://cj.sina.com.cn/articles/view/7857201856/1d45362c001908w66f) from 27 November says Fan won eight matches in a row, then lost to Saarbrücken's Romanian player Ionescu in an upset. He stood at 9-1 with a net-games figure of +8. The report gives no score or date for the loss, so we are not guessing either.",
          "The table it printed had Bad Homburg's Csaba András first at 12-4 (+8), Fan second on the tiebreak, then Aleksandr Ochalov at 8-3 (+5). Hugo (Saarbrücken) was 5-0 and Dang Qiu 4-0. András is the man to watch: in Bad Homburg's 3-2 win at Fulda-Maberzell in August he beat Jonathan Groth 3-2 and then [Dimitrij Ovtcharov](https://en.wikipedia.org/wiki/Dimitrij_Ovtcharov) 3-1 (11-8, 5-11, 6-11, 4-11 from Ovtcharov's side), per the [TTBL](https://www.ttbl.de/news/post/6a8a24a0b1e7660001561b32).",
          "**Why it matters:** a single loss is normal in a league where every club fields several strong players, but it shows even a champion has to solve each new opponent's serve and receive.",
        ],
      },
      {
        heading: "What's next",
        blocks: [
          "Zhang Jike announced the 2027 Zhang Jike Cup for Nantong on 1-3 January, with a 400,000-yuan prize pool, per the same Sina report. Then comes [WTT Champions Shanghai](/blog/wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender) on 19-24 January. Our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) has the other big dates.",
          "For the last big international event, read our [Hong Kong Finals recap](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title).",
        ],
      },
      {
        heading: "Learn from a league loss",
        blocks: [
          "Even a streak of eight wins ends. The useful habit is to note what beat you. Log your matches in [Ping Pong & Table Tennis Log](/), compare serves in the [serve library](/serves), review [spin](/spins) types, practise the [drills](/drills) and test your rules in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "TTBL: Fan scores twice on Borussia debut (22 Aug 2026)", url: "https://www.ttbl.de/news/post/6a8a24a0b1e7660001561b32" },
      { label: "TTBL: Düsseldorf remain unbeaten in the league (5 Sep 2026)", url: "https://www.ttbl.de/news/post/6a9c2ef4f9611d0001ecea0c" },
      { label: "ETTU: Saarbrücken become German champions (1 Jun 2026)", url: "https://www.ettu.org/triple-dream-completed-1-fc-saarbrucken-tt-become-german-champions/" },
      { label: "ETTU: Borussia Düsseldorf sign Olympic champion Fan Zhendong", url: "https://www.ettu.org/borussia-dusseldorf-sign-olympic-champion-fan-zhendong/" },
      { label: "Sina (Chinese): table tennis hotspots, 27 Nov 2026", url: "https://cj.sina.com.cn/articles/view/7857201856/1d45362c001908w66f" },
    ],
  },
  {
    slug: "wtt-champions-shanghai-2027-first-event-january-32-player-draw-lille-contender",
    topic: "previews",
    title: "WTT Champions Shanghai 2027: Dates, 32-Player Draw and Lille Contender",
    seoTitle: "WTT Champions Shanghai 2027: Dates, Draw Format & 2027 Season Opener",
    description:
      "WTT Champions Shanghai opens the 2027 season on 19-24 January: 32 players per singles draw, no qualifying, 1,000 points. Plus Lille's Contender on 2-7 February.",
    published: "2026-12-15",
    readMinutes: 4,
    keywords: [
      "WTT Champions Shanghai 2027",
      "table tennis 2027 season",
      "WTT Contender Lille 2027",
      "WTT Champions 2027 dates",
      "table tennis ranking points",
      "Wang Chuqin",
      "Sun Yingsha",
      "table tennis news",
    ],
    hero: {
      src: "/blog/wang-chuqin-2016.webp",
      width: 1200,
      height: 675,
      alt: "Teenage Wang Chuqin in a blue and orange shirt clenching his fist and shouting after winning a point",
      caption: "Wang Chuqin celebrating a point as a teenager in 2016. Archive photo, not from Shanghai.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Chuqin_ACTTC2016_1.jpeg",
    },
    intro:
      "The Hong Kong confetti has barely been swept up, and the next big date is already on the calendar. World Table Tennis will open the 2027 season in Shanghai from 19 to 24 January, with the first WTT event the city has ever hosted. Expect a small, brutal draw: 32 players, no qualifying and 1,000 ranking points for the winner.",
    takeaways: [
      "**WTT Champions Shanghai runs 19-24 January 2027** at the Shanghai Pudong Development Bank Oriental Sports Center, the first WTT event in Shanghai.",
      "**32 men and 32 women** start in a knockout draw with no qualifying round, so one bad first-round day ends your event.",
      "**1,000 world ranking points** go to each singles champion, the same Champions tier we saw in Montpellier and Frankfurt.",
      "**Lille is reported as a Contender, 2-7 February,** upgraded from last year's Feeder, with 400 points for the winner.",
      "Details come from WTT's announcement as reported by Chinese media and third-party schedules; official sites blocked our access, so check worldtabletennis.com.",
    ],
    sections: [
      {
        heading: "Shanghai gets its first WTT event",
        blocks: [
          "WTT announced on 19 November that the 2027 Shanghai Champions will be played on 19-24 January at the Shanghai Pudong Development Bank Oriental Sports Center, according to a [Sina Finance report](https://finance.sina.cn/2026-11-19/detail-inizhvyc0836175.d.html?vt=4) that cites the Shanghai Municipal Sports Bureau. It is the first of six WTT Champions events in the 2027 season and the first WTT event ever held in the city.",
          "The format is the one fans know from this autumn's [Montpellier](/blog/jang-woojin-wins-wtt-champions-montpellier-2026-sun-yingsha-kuai-man-final) and [Frankfurt](/blog/wtt-champions-frankfurt-2026-harimoto-hayata-win-franziska-final) events: 32 top men and 32 top women, no qualifying, and the champion collects 1,000 ranking points. The report quotes ITTF president Petra Sörling and Chinese Table Tennis Association secretary-general He Xiao.",
          "**Why it matters:** with no qualifying and so few spots, entry itself is a ranking story. Players enter by world ranking, host wildcards and WTT nominations, according to a [third-party 2027 schedule guide](https://www.globalgameguide.com/article/2027-wtt-ittf-table-tennis-schedule).",
        ],
      },
      {
        heading: "Who will arrive as the player to beat",
        image: {
          src: "/blog/wang-manyu.webp",
          width: 1000,
          height: 666,
          alt: "Wang Manyu in a yellow and green shirt returning the ball at the table",
          caption: "Wang Manyu in action, in an archive photo from 2016.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_10.jpeg",
        },
        blocks: [
          "Nobody has been drawn yet, but the Hong Kong results set the mood. [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) won the WTT Finals women's title, and the [South China Morning Post](https://www.scmp.com/sport/other-sport/article/3377908/wtt-finals-hong-kong-sun-yingsha-claims-historic-title-hugo-calderano-edges-crown) reports she is expected to take back the world No 1 spot from [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) when the next rankings list appears. [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) and Sun also won the mixed doubles in Hong Kong, [CGTN reports](https://news.cgtn.com/news/2026-12-13/China-s-Wang-Chuqin-Sun-Yingsha-win-mixed-doubles-title-at-WTT-Finals-1SPRDPVZVzq/p.html). Our [Finals recap](/blog/wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title) has the full story.",
          "A January opener also means short preparation. Players get roughly five weeks after Hong Kong, and that includes the winter break. Whoever returns sharpest in the first round has a real edge in a 32-player draw.",
        ],
      },
      {
        heading: "Then to Lille: a Feeder grows into a Contender",
        blocks: [
          "Two weeks after Shanghai, the circuit moves to France. The French federation's Lille event is listed for 2-7 February as a WTT Contender, with 400 points for the singles winner, per [PingSunday](https://pingsunday.com/wtt-contender-lille-2027-tickets-dates/) and the third-party schedule above. Last January, Lille was a Feeder. We could not open the federation or WTT pages, so treat the Contender grade and the venue as reported, not confirmed.",
          "For fans in Europe it is a rare chance to see world-class table tennis in a mid-sized hall. Ticket details are still being finalised, so watch the federation's channels.",
          "The rest of the early-2027 run, as listed in the same schedule: Singapore Smash on 18-28 February (reported at 2,000 points for the champion), Taiyuan Contender on 2-7 March and Chongqing Champions on 9-14 March. See our [2027 calendar guide](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates) for the Worlds and World Cup dates.",
        ],
      },
      {
        heading: "Start your 2027 preparation now",
        blocks: [
          "Five weeks is enough to change a habit. Log each session and match in [Ping Pong & Table Tennis Log](/) so you can see what actually improves, learn a new short serve from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test your rules knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Sina Finance (Chinese): WTT Shanghai Champions 2027 announcement", url: "https://finance.sina.cn/2026-11-19/detail-inizhvyc0836175.d.html?vt=4" },
      { label: "Global Game Guide: 2027 WTT & ITTF schedule (provisional)", url: "https://www.globalgameguide.com/article/2027-wtt-ittf-table-tennis-schedule" },
      { label: "PingSunday: WTT Contender Lille 2027", url: "https://pingsunday.com/wtt-contender-lille-2027-tickets-dates/" },
      { label: "SCMP: WTT Finals Hong Kong, Sun Yingsha claims historic title", url: "https://www.scmp.com/sport/other-sport/article/3377908/wtt-finals-hong-kong-sun-yingsha-claims-historic-title-hugo-calderano-edges-crown" },
      { label: "CGTN: Wang Chuqin and Sun Yingsha win mixed doubles at WTT Finals", url: "https://news.cgtn.com/news/2026-12-13/China-s-Wang-Chuqin-Sun-Yingsha-win-mixed-doubles-title-at-WTT-Finals-1SPRDPVZVzq/p.html" },
      { label: "ITTF: 2027 calendar announcement", url: "https://www.ittf.com/2026/09/01/ittf-and-wtt-unveil-2027-table-tennis-calendar/" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-calderano-first-non-asian-champion-sun-yingsha-record-fourth-title",
    topic: "results",
    title: "WTT Finals 2026: Calderano Makes History, Sun Yingsha Wins Record 4th Title",
    seoTitle: "WTT Finals 2026 Results: Calderano and Sun Yingsha Win in Hong Kong",
    description:
      "Hugo Calderano beat Togami 4-3 to become the first WTT Finals men's champion from outside Asia or Europe; Sun Yingsha edged Wang Yidi 4-3. Scores and recap.",
    published: "2026-12-14",
    readMinutes: 4,
    keywords: [
      "WTT Finals 2026 results",
      "Hugo Calderano WTT Finals champion",
      "Sun Yingsha WTT Finals fourth title",
      "Calderano Togami final",
      "Wang Chuqin Calderano semifinal",
      "WTT Finals Hong Kong winners",
      "table tennis news",
    ],
    hero: {
      src: "/blog/hugo-calderano-lima-2019.webp",
      width: 1200,
      height: 675,
      alt: "Hugo Calderano in a blue Brazil shirt with his racket raised, close to the ball",
      caption: "Hugo Calderano at the 2019 Pan American Games in Lima. Archive photo, not from Hong Kong.",
      credit: "Abelardomendesjr, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Hugocalderano.jpg",
    },
    intro:
      "Hugo Calderano trailed twice, won the decider 11-2. On Sunday 13 December the Brazilian beat Japan's Shunsuke Togami 4-3 in Hong Kong to win his first WTT Finals title, and reports call him the first men's champion from outside Asia or Europe. Hours earlier, Sun Yingsha edged compatriot Wang Yidi 4-3 for a record fourth women's title.",
    takeaways: [
      "**Men's final:** Hugo Calderano d. Shunsuke Togami 4-3 (9-11, 11-8, 7-11, 11-9, 11-5, 9-11, 11-2).",
      "**Women's final:** Sun Yingsha d. Wang Yidi 4-3, winning the seventh game from 9-9; it is her record fourth WTT Finals singles title.",
      "**Semifinal drama:** Calderano beat world champion Wang Chuqin 4-3, coming back after Wang saved four match points in game seven only to lose it 11-9.",
      "**Mixed doubles:** Wang Chuqin/Sun Yingsha took the title, after beating Calderano/Takahashi 3-2 in the semifinal; Calderano and Bruna Takahashi won bronze.",
      "**Caveat:** SCMP and WTT blocked us, so we use Xinhua/People's Daily, Gazeta Esportiva and search snippets; the women's game scores differ by source, so we give only the match score.",
    ],
    sections: [
      {
        heading: "Calderano wins his first WTT Finals title",
        blocks: [
          "[Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) took the title at Kai Tak Arena by beating [Shunsuke Togami](https://en.wikipedia.org/wiki/Shunsuke_Togami) 4-3: 9-11, 11-8, 7-11, 11-9, 11-5, 9-11, 11-2. Togami won two of the first three games, then Calderano took control and finished with a 11-2 seventh game. Gazeta Esportiva calls him the first athlete from outside Asia to win the event; other reports say first from outside Asia or Europe.",
          "His week: Zhou Qihao 4-2 after trailing 0-2, a 4-0 quarterfinal against [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), then the biggest win of the lot over [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin). Togami, ranked 12th, had beaten [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) 4-3 in the quarterfinals and Truls Moregard 4-1 in the semifinals, per Wikipedia's tournament page.",
          "**Why it matters:** table tennis is dominated by China, Japan, Korea and Europe. A Brazilian lifting the year-end trophy is a real shift in the picture.",
        ],
      },
      {
        heading: "Calderano vs Wang Chuqin: four match points saved, still lost",
        image: {
          src: "/blog/wang-chuqin-2016.webp",
          width: 1200,
          height: 675,
          alt: "Teenage Wang Chuqin in a blue and orange shirt clenching his fist and shouting after winning a point",
          caption: "Wang Chuqin celebrating a point as a teenager in 2016. Archive photo, not from Hong Kong.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Chuqin_ACTTC2016_1.jpeg",
        },
        blocks: [
          "Calderano won games one and two (11-2, 13-11), Wang took the third 12-10, and Calderano led 3-1. Wang then won games five and six (11-9, 11-8) and saved four match points in the seventh, but Calderano took it 11-9, per Xinhua via People's Daily.",
          "**Why it matters:** this is a comeback story from both sides. Leading 3-1 and nearly losing is exactly where club players tighten up too.",
        ],
      },
      {
        heading: "Sun Yingsha edges Wang Yidi for a record fourth title",
        blocks: [
          "[Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) beat [Wang Yidi](https://en.wikipedia.org/wiki/Wang_Yidi) 4-3 in an all-Chinese final. Wang took games three, five and six, forcing a decider, and Sun won it from 9-9. She beat Kuai Man 4-1 in the semifinals; Wang beat Miwa Harimoto.",
          "Sun said: \"I kept faith in winning, even through hard times, and finally I did it.\" The win is a record fourth WTT Finals women's singles title, reports say.",
        ],
      },
      {
        heading: "Mixed doubles: China on top, Brazil on the podium",
        blocks: [
          "Wang Chuqin/Sun Yingsha beat Calderano/Takahashi 3-2 in the semifinal (5-11, 11-9, 11-9, 8-11, 11-6 by Wikipedia's reconstruction, unconfirmed elsewhere), and a People's Daily headline says they won the title. We could not confirm the final's opponent or score. Earlier rounds are in our [mixed doubles report](/blog/wtt-finals-hong-kong-2026-mixed-doubles-quarterfinals-calderano-takahashi-beat-lim-shin-wang-chuqin-sun-yingsha).",
        ],
      },
      {
        heading: "What to try at your own table",
        blocks: [
          "Calderano lost two games he could have won and still won the match. Log your own deciding-game results in [Ping Pong & Table Tennis Log](/), study the [serve library](/serves), learn [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz). Next up: our [2027 calendar](/blog/table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates).",
        ],
      },
    ],
    sources: [
      { label: "People's Daily: Sun wins record fourth WTT Finals title, Calderano claims maiden men's crown", url: "http://en.people.cn/n3/2026/1214/c90000-20528873.html" },
      { label: "Gazeta Esportiva: Calderano conquista WTT Finals pela primeira vez", url: "https://www.gazetaesportiva.com/mais-esportes/calderano-conquista-titulo-inedito-wtt-finals/" },
      { label: "ECNS: Sun Yingsha beats Wang Yidi to win WTT Finals women's singles title", url: "http://www.ecns.cn/cns-wire/2026-12-14/detail-ihfnvnhe3786817.shtml" },
      { label: "SCMP: Sun Yingsha claims historic title, Hugo Calderano edges to crown (snippet only)", url: "https://www.scmp.com/sport/other-sport/article/3377908/wtt-finals-hong-kong-sun-yingsha-claims-historic-title-hugo-calderano-edges-crown" },
      { label: "Wikipedia: WTT Finals 2026", url: "https://en.wikipedia.org/wiki/WTT_Finals_2026" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-felix-lebrun-knocked-out-moregard-4-2-calderano-beats-zhou-qihao",
    topic: "results",
    title: "WTT Finals Hong Kong 2026: Félix Lebrun Out First Round, Moregard Wins 4-2",
    seoTitle: "WTT Finals 2026: Lebrun Stunned by Moregard 4-2 in Hong Kong",
    description:
      "Félix Lebrun lost 4-2 to Truls Moregard in his opening WTT Finals match in Hong Kong, while Hugo Calderano beat Zhou Qihao 4-2. Facts, context and what to watch.",
    published: "2026-12-11",
    readMinutes: 3,
    keywords: [
      "Félix Lebrun WTT Finals 2026",
      "Truls Moregard Lebrun 4-2",
      "Hugo Calderano Zhou Qihao",
      "WTT Finals Hong Kong results",
      "Kai Tak Arena table tennis",
      "table tennis news",
      "WTT Finals men's singles",
    ],
    hero: {
      src: "/blog/truls-moregardh-munich-2022.webp",
      width: 1200,
      height: 675,
      alt: "Truls Moregardh in a blue Sweden shirt about to play the ball",
      caption: "Truls Moregard at the 2022 European Championships in Munich. Archive photo, not from Hong Kong.",
      credit: "Sandro Halank, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2022-08-19_European_Championships_2022_%E2%80%93_Table_Tennis_by_Sandro_Halank%E2%80%93022.jpg",
    },
    intro:
      "France's Félix Lebrun came to Hong Kong as the top-ranked player on the French team and left after one match. French outlets report that Sweden's Truls Moregard beat him 4-2 in the opening round of the WTT Finals on 10 December, an early exit that CNews calls the end of his season.",
    takeaways: [
      "**Upset:** Truls Moregard beat Félix Lebrun 4-2 in the first round of the men's singles, per Ouest-France and CNews.",
      "**Moregard moves on:** a Swedish report has him in the quarterfinals.",
      "**Calderano wins too:** Hugo Calderano beat Zhou Qihao 4-2 (9-11, 7-11, 12-10, 11-5, 11-9, 11-9), coming back from 0-2 down.",
      "**Schedule:** the event runs 9-13 December at Kai Tak Arena; singles finals are on Sunday 13 December.",
      "**Caveat:** several sites blocked us, so the Lebrun match is sourced from headlines and search snippets and has no game scores here.",
    ],
    sections: [
      {
        heading: "Lebrun's season ends at the first hurdle",
        blocks: [
          "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) lost to [Truls Moregard](https://en.wikipedia.org/wiki/Truls_M%C3%B6reg%C3%A5rd) 4-2, according to [Ouest-France](https://www.ouest-france.fr/sport/tennis-de-table/felix-lebrun/direct-felix-lebrun-truls-moregardh-suivez-le-premier-match-du-francais-aux-wtt-finals-en-live-3b9545ba-7480-45db-bf5e-0fa04cd62c16) and [CNews](https://www.cnews.fr/sport/2026-12-10/tennis-de-table-la-terrible-desillusion-de-felix-lebrun-aux-wtt-finals-1969951), who both describe an exit from the start of the tournament. A Swedish report says Moregard is now in the quarterfinals.",
          "**Why it matters:** the WTT Finals field is only the season's top players, so there is no easy first round. A 4-2 loss means Lebrun was in the match, but a best-of-seven punishes one bad stretch.",
        ],
      },
      {
        heading: "Calderano fights back from 0-2",
        image: lebrunInline,
        blocks: [
          "[Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) of Brazil lost the first two games to Zhou Qihao (9-11, 7-11), then won four straight, 12-10, 11-5, 11-9 and 11-9, for a 4-2 win, per [Wikipedia's WTT Finals 2026 page](https://en.wikipedia.org/wiki/WTT_Finals_2026).",
          "He also beat the mixed doubles top seeds with Bruna Takahashi a day earlier, see our [mixed doubles report](/blog/wtt-finals-hong-kong-2026-mixed-doubles-quarterfinals-calderano-takahashi-beat-lim-shin-wang-chuqin-sun-yingsha).",
        ],
      },
      {
        heading: "What to watch next",
        blocks: [
          "Semifinals and finals come over the weekend. Our [draw guide](/blog/wtt-finals-hong-kong-2026-draw-seeds-wang-manyu-hayata-harimoto-lin-yun-ju-matsushima-jorgic) has the bracket as it stood on day one. We did not confirm other singles scores, so we report none.",
          "Coming back from 0-2 is a skill you can train. Track your own comebacks in [Ping Pong & Table Tennis Log](/), practise receive with the [serve library](/serves), learn [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "CNews: la terrible désillusion de Félix Lebrun aux WTT Finals", url: "https://www.cnews.fr/sport/2026-12-10/tennis-de-table-la-terrible-desillusion-de-felix-lebrun-aux-wtt-finals-1969951" },
      { label: "Ouest-France: Lebrun éliminé d'entrée aux WTT Finals", url: "https://www.ouest-france.fr/sport/tennis-de-table/felix-lebrun/direct-felix-lebrun-truls-moregardh-suivez-le-premier-match-du-francais-aux-wtt-finals-en-live-3b9545ba-7480-45db-bf5e-0fa04cd62c16" },
      { label: "Möregårdh reaches WTT Finals quarterfinal after beating Lebrun", url: "https://www.newsminimalist.com/articles/moregardh-reaches-wtt-finals-quarterfinal-in-hong-kong-after-beating-lebrun-7fca46b4" },
      { label: "Wikipedia: WTT Finals 2026", url: "https://en.wikipedia.org/wiki/WTT_Finals_2026" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-mixed-doubles-quarterfinals-calderano-takahashi-beat-lim-shin-wang-chuqin-sun-yingsha",
    topic: "results",
    title: "WTT Finals Hong Kong 2026 Mixed Doubles: Calderano/Takahashi Stun Lim/Shin",
    seoTitle: "WTT Finals 2026 Mixed Doubles: Defending Champions Lim/Shin Knocked Out",
    description:
      "WTT Finals Hong Kong mixed doubles quarterfinals: Calderano/Takahashi beat defending champions Lim/Shin 3-1, Wang Chuqin/Sun Yingsha and Lin/Cheng advance.",
    published: "2026-12-10",
    readMinutes: 4,
    keywords: [
      "WTT Finals Hong Kong 2026 mixed doubles",
      "Calderano Takahashi Lim Shin",
      "Wang Chuqin Sun Yingsha mixed doubles",
      "Lin Yun-ju Cheng I-ching",
      "WTT Finals results",
      "Kai Tak Arena table tennis",
      "table tennis news",
    ],
    hero: {
      src: "/blog/bruna-takahashi-2016.webp",
      width: 1200,
      height: 675,
      alt: "Bruna Takahashi in a blue shirt with her racket high above her head after a stroke",
      caption: "Bruna Takahashi at the 2016 World Team Championships in Kuala Lumpur. Archive photo, not from Hong Kong.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Bruna_Takahashi_WTTC2016_3.jpeg",
    },
    intro:
      "The top seeds are gone. Brazil's Hugo Calderano and Bruna Takahashi beat defending mixed doubles champions Lim Jong-hoon and Shin Yu-bin of Korea 3-1 in the WTT Finals quarterfinals in Hong Kong, while China's wildcard pair Wang Chuqin and Sun Yingsha kept rolling.",
    takeaways: [
      "**Upset:** Calderano/Takahashi (BRA) beat top seeds and defending champions Lim/Shin (KOR) 3-1: 11-9, 12-10, 8-11, 11-9.",
      "**China through:** Wang Chuqin/Sun Yingsha, the host-wildcard pair, beat Dang Qiu/Sabine Winter (GER) 3-1.",
      "**Chinese Taipei too:** Lin Yun-ju/Cheng I-ching beat Álvaro Robles/María Xiao (ESP) 3-1.",
      "**Still to come:** semifinals and the mixed doubles final on Saturday 12 December; singles finals on Sunday 13 December.",
      "**Caveat:** scores come from Wikipedia's event page, whose tables are hard to read, so check worldtabletennis.com.",
    ],
    sections: [
      {
        heading: "Brazil end the Korean reign",
        blocks: [
          "Lim Jong-hoon and Shin Yu-bin arrived as the top seeds and the 2025 champions. According to [Wikipedia's WTT Finals 2026 page](https://en.wikipedia.org/wiki/WTT_Finals_2026), they lost to [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) and Bruna Takahashi 11-9, 12-10, 8-11, 11-9.",
          "Two deuce-style games in the first two sets decided it. **Why it matters:** mixed doubles is a sprint, and a pair who win the tight ends of games usually beat the pair with better individual rankings.",
        ],
      },
      {
        heading: "Wang Chuqin and Sun Yingsha stay on course",
        image: {
          src: "/blog/mixed-doubles-yog-2018.webp",
          width: 1000,
          height: 666,
          alt: "Wang Chuqin in a red China shirt stretching to reach a ball at the table during the mixed doubles final in Buenos Aires",
          caption: "Wang Chuqin in a mixed doubles final at the 2018 Youth Olympics. Archive photo from Buenos Aires, not from Hong Kong.",
          credit: "Marcus Cyron, CC BY-SA 3.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_114.jpg",
        },
        blocks: [
          "[Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) and [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) dropped the first game 8-11 to Germany's Dang Qiu and Sabine Winter, then took the next three 11-3, 11-5, 11-3 for a 3-1 win. That is a 22-point swing in three games.",
          "Lin Yun-ju and Cheng I-ching of Chinese Taipei beat Spain's Álvaro Robles and María Xiao 11-8, 6-11, 11-4, 11-5 to complete the picture of the semifinal line-up, although the remaining quarterfinal pairing and the semifinal draw could not be read reliably from our source.",
        ],
      },
      {
        heading: "What to watch next",
        blocks: [
          "Singles are the bigger draw: Wang Manyu opens her bid for a third straight title and Harimoto defends his men's crown. See our [day-one draw guide](/blog/wtt-finals-hong-kong-2026-draw-seeds-wang-manyu-hayata-harimoto-lin-yun-ju-matsushima-jorgic) and the [event preview](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs). We could not confirm singles scores, so we are not reporting any.",
          "Doubles rewards clean receives and quick positioning. Log your own doubles sessions in [Ping Pong & Table Tennis Log](/), borrow serves from the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: WTT Finals 2026", url: "https://en.wikipedia.org/wiki/WTT_Finals_2026" },
      { label: "World Table Tennis: WTT Finals Hong Kong", url: "https://www.worldtabletennis.com/hongkong" },
      { label: "Olympics.com: WTT Finals 2026, how to watch", url: "https://www.olympics.com/en/news/wtt-finals-2026-how-to-watch-table-tennis-lebrun-matsushima-sun-yingsha-wang-manyu" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-draw-seeds-wang-manyu-hayata-harimoto-lin-yun-ju-matsushima-jorgic",
    topic: "previews",
    title: "WTT Finals Hong Kong 2026 Draw: Wang Manyu vs Hayata, Harimoto vs Lin Yun-ju",
    seoTitle: "WTT Finals Hong Kong 2026 Draw: Seeds, Round of 16 and Day One",
    description:
      "WTT Finals Hong Kong opens today at Kai Tak Arena: Wang Manyu faces Hina Hayata, Harimoto meets Lin Yun-ju, Matsushima plays Jorgic. Seeds, schedule, ranking points.",
    published: "2026-12-09",
    readMinutes: 4,
    keywords: [
      "WTT Finals Hong Kong 2026 draw",
      "WTT Finals seeds",
      "Wang Manyu Hina Hayata",
      "Harimoto Lin Yun-ju",
      "Matsushima Jorgic",
      "Kai Tak Arena table tennis",
      "WTT Finals schedule",
      "table tennis news",
    ],
    hero: {
      src: "/blog/wang-manyu-asian-2017.webp",
      width: 1200,
      height: 675,
      alt: "Wang Manyu in a light blue shirt at the end of a forehand stroke",
      caption: "Wang Manyu at the 2017 Asian Championships. Archive photo, not from Hong Kong.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ATTC2017_2.jpeg",
    },
    intro:
      "The season-ending WTT Finals start today at Hong Kong's Kai Tak Arena, and the draw has already thrown up a heavyweight opener: defending women's champion Wang Manyu plays Japan's Hina Hayata in the round of 16. Five days, $1.3 million and the year's last big ranking points are on the line.",
    takeaways: [
      "**When:** 9-13 December 2026, Kai Tak Arena, Hong Kong. Singles start in the round of 16 on day one, with the finals on Sunday 13 December.",
      "**Seeds:** men's Matsushima, Harimoto, Wang Chuqin, Lebrun; women's Wang Manyu, Sun Yingsha, Miwa Harimoto, Kuai Man (per Wikipedia).",
      "**Defending champions:** Tomokazu Harimoto (men), Wang Manyu (women), Lim Jong-hoon/Shin Yu-bin (mixed doubles).",
      "**Early ties reported:** Wang Manyu v Hayata, Harimoto v Lin Yun-ju, Matsushima v Jorgic, Lebrun v Möregårdh, Sun Yingsha v Chen Xingtong.",
      "**Check the official draw:** third-party pages disagree on details such as the mixed doubles format.",
    ],
    sections: [
      {
        heading: "The ties everyone is talking about",
        blocks: [
          "According to [Olympics.com](https://www.olympics.com/en/news/wtt-finals-2026-how-to-watch-table-tennis-lebrun-matsushima-sun-yingsha-wang-manyu) coverage as summarised in search results, [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) begins her quest for a third straight title against [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata). On the men's side, [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto), the defending champion and second seed, meets Chinese Taipei's Lin Yun-ju, while top seed Sora Matsushima opens his bid for a first year-end title against Slovenia's Darko Jorgić.",
          "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) against Truls Möregårdh is another early men's tie, and Sun Yingsha sits at the other end of the women's draw against fellow Chinese player Chen Xingtong. **Why it matters:** with only 16 players per draw, every round of 16 match is already a top-20 clash.",
        ],
      },
      {
        heading: "Seeds and defending champions",
        image: {
          ...harimotoImage,
          caption: "Tomokazu Harimoto, defending men's champion, in an archive photo from 2017. Not from Hong Kong.",
        },
        blocks: [
          "[Wikipedia's event page](https://en.wikipedia.org/wiki/WTT_Finals_2026) lists the men's seeds as Matsushima, Harimoto, [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) and Lebrun, and the women's as Wang Manyu, [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha), Miwa Harimoto and Kuai Man. Lim Jong-hoon/Shin Yu-bin of Korea are top seeds in mixed doubles, with Hong Kong's Wong Chun Ting/Doo Hoi Kem second.",
          "The page's bracket text is fragmented, so treat individual pairings as provisional until you see the draw on [worldtabletennis.com](https://www.worldtabletennis.com).",
        ],
      },
      {
        heading: "Schedule, format and what is at stake",
        image: {
          ...wangManyuImage,
          caption: "Wang Manyu, chasing a third straight Finals title. Archive photo from 2016, not from Hong Kong.",
        },
        blocks: [
          "[PingSunday's guide](https://pingsunday.com/wtt-finals-hong-kong-2026/) puts the singles round of 16 on 9-11 December, quarterfinals and the mixed doubles final on Saturday 12 December, and semifinals plus both singles finals on Sunday 13 December. Sessions reportedly start at 12:00 and 18:00 Hong Kong time. The guide lists ranking points of 1,500 for the champion, 1,050 for the runner-up, 680 for semifinalists, 450 for quarterfinalists and 100 for round-of-16 losers.",
          "**A caveat:** the Global Game Guide describes mixed doubles as two round-robin groups of four, while Wikipedia shows a knockout bracket. We could not confirm which is right. Check the official WTT draw before planning your viewing.",
        ],
      },
      {
        heading: "How to follow along",
        blocks: [
          "Results had not been published when this article went live, so we are not predicting any. Our [preview](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs) covers the venue move, and the [qualifier list](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) shows how the fields were set.",
          "Watching best-of-seven matches between top players is a free lesson in serve and third-ball patterns. Log your own matches in [Ping Pong & Table Tennis Log](/), steal ideas from the [serve library](/serves), learn [spin](/spins), run the [drills](/drills) and try the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: WTT Finals 2026", url: "https://en.wikipedia.org/wiki/WTT_Finals_2026" },
      { label: "Olympics.com: WTT Finals 2026, how to watch", url: "https://www.olympics.com/en/news/wtt-finals-2026-how-to-watch-table-tennis-lebrun-matsushima-sun-yingsha-wang-manyu" },
      { label: "PingSunday: WTT Finals Hong Kong 2026 schedule and players (search snippet)", url: "https://pingsunday.com/wtt-finals-hong-kong-2026/" },
      { label: "Global Game Guide: WTT Finals Hong Kong 2026 guide (third party)", url: "https://www.globalgameguide.com/article/wtt-finals-hong-kong-2026-guide" },
      { label: "SCMP: WTT Finals Hong Kong, China No 1 (search snippet)", url: "https://scmp.com/sport/other-sport/article/3377177/wtt-finals-hong-kong-china-no-1-rivals-make-it-fun-time-table-tennis" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "table-tennis-2027-calendar-doubles-world-cup-astana-worlds-wtt-smash-dates",
    topic: "previews",
    title: "Table Tennis 2027 Calendar: Doubles World Cup, Astana Worlds and Every Smash Date",
    seoTitle: "Table Tennis 2027 Calendar: Dates for Worlds, Smashes & Doubles World Cup",
    description:
      "Your 2027 table tennis calendar: Singles World Cup from 29 March, a new Doubles World Cup on 19-25 April, Astana Worlds 22-30 May, plus WTT Smash and Finals dates.",
    published: "2026-12-08",
    readMinutes: 5,
    keywords: [
      "table tennis 2027 calendar",
      "WTT 2027 calendar",
      "Doubles World Cup 2027",
      "World Table Tennis Championships Astana 2027",
      "WTT Singapore Smash 2027",
      "WTT Beijing Smash 2027",
      "LA 2028 table tennis qualification",
      "WTT Finals Hong Kong 2027",
    ],
    hero: {
      src: "/blog/london-2026-arena-wide.webp",
      width: 1200,
      height: 675,
      alt: "Wide view of an arena with blue table tennis courts under a scoreboard cube",
      caption: "The arena of the 2026 World Team Table Tennis Championships in London. Archive photo.",
      credit: "Bearas, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2026_World_Team_Table_Tennis_Championships_20260503_123856.jpg",
    },
    intro:
      "Table tennis is getting its own World Cup for doubles. The 2027 calendar, released by the ITTF and WTT, adds a Doubles World Cup in April, sends the World Championships to Kazakhstan for the first time and ends the year with another Mixed Team World Cup, a direct route to the LA 2028 Olympics. Here is the season in date order, so you can plan your viewing (and your own practice).",
    takeaways: [
      "**New Doubles World Cup, 19-25 April,** with men's, women's and mixed doubles, built as a rehearsal for LA 2028.",
      "**World Championships Finals in Astana, 22-30 May,** the first time Kazakhstan hosts the event.",
      "**Singles World Cup opens the season's big dates from 29 March;** WTT Smashes run in Singapore, the USA, Sweden and Beijing.",
      "**Mixed Team World Cup, 28 November-5 December,** and the WTT Finals in Hong Kong on 7-12 December.",
      "Dates come from Chinese-language reports of the official calendar; several venues are still to be announced.",
    ],
    sections: [
      {
        heading: "The big four: World Cups and the Worlds",
        blocks: [
          "The ITTF and WTT [unveiled the 2027 calendar](https://www.ittf.com/2026/09/01/ittf-and-wtt-unveil-2027-table-tennis-calendar/) on 1 September, and a [China News Service report](https://m.gmw.cn/2026-09/02/content_1304557644.htm) lists the headline events. The Singles World Cup runs from 29 March to 4 April. The new **Doubles World Cup** follows on 19-25 April, the first World Cup-level event to include men's, women's and mixed doubles. The **World Championships Finals** are in Astana, Kazakhstan, on 22-30 May, the first time the event is held there.",
          "A longer WTT listing reported by [QQ News](https://news.qq.com/rain/a/20261003A072V200) puts the Singles World Cup in Montpellier and the Doubles World Cup in Macau. Treat those venues as reported, not confirmed, and check [worldtabletennis.com](https://www.worldtabletennis.com) before booking travel.",
          "**Why it matters:** the ITTF says the Doubles World Cup is a key part of preparing for the 2028 Los Angeles Olympics, where men's and women's doubles return to the programme.",
        ],
      },
      {
        heading: "The WTT season: Smash and Champions dates",
        image: {
          src: "/blog/swedish-open-doubles-2018.webp",
          width: 1200,
          height: 675,
          alt: "Two doubles pairs in a match at a table tennis tournament, with players crouched ready to receive and serve",
          caption: "A doubles match at the 2018 Swedish Open. Archive photo, not from 2027.",
          credit: "Haxpett, CC BY 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Swedish_Open_Championships,_2018_01.jpg",
        },
        blocks: [
          "According to the QQ News listing, the biggest WTT dates are:",
          {
            list: [
              "**WTT Singapore Smash:** 18-28 February.",
              "**WTT US Smash:** 25 June-4 July, venue still to be announced.",
              "**WTT Sweden Smash:** 5-15 August.",
              "**WTT Astana Champions:** 24-29 August, the first WTT Champions event in Astana.",
              "**WTT Beijing Smash:** 30 September-10 October.",
            ],
          },
          "Smaller events fill the gaps, such as WTT Chongqing Champions (9-14 March), WTT Ljubljana Star Contender (8-13 June) and a WTT German Star Contender (9-14 November). The same report says the German Champions event is dropped.",
        ],
      },
      {
        heading: "How the year ends",
        blocks: [
          "The **Mixed Team World Cup** runs 28 November to 5 December, and the ITTF says teams compete there for places in the mixed team event at LA 2028. Chengdu is listed as the host, as it was for [this year's edition](/blog/mixed-team-world-cup-2026-final-china-beat-japan-8-1-fourth-straight-title). The **WTT Finals** are listed in Hong Kong on 7-12 December, and the World Youth Championships on 12-19 December (venue not stated).",
          "This year's Finals start tomorrow. Read our [WTT Finals Hong Kong 2026 preview](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs) for the pairs and format.",
        ],
      },
      {
        heading: "Plan your 2027 on the table",
        blocks: [
          "With doubles in the spotlight, now is the time to find a partner. Log every session and match in [Ping Pong & Table Tennis Log](/), build a reliable short serve from the [serve library](/serves), learn to read [spin](/spins), run the [drills](/drills) and check your rules knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ITTF: 2027 calendar announcement", url: "https://www.ittf.com/2026/09/01/ittf-and-wtt-unveil-2027-table-tennis-calendar/" },
      { label: "China News Service via GMW (Chinese): 2027 international calendar", url: "https://m.gmw.cn/2026-09/02/content_1304557644.htm" },
      { label: "QQ News (Chinese): full 2027 calendar", url: "https://news.qq.com/rain/a/20261003A072V200" },
    ],
  },
  {
    slug: "mixed-team-world-cup-2026-final-china-beat-japan-8-1-fourth-straight-title",
    topic: "results",
    title: "Mixed Team World Cup 2026 Final: China Beat Japan 8-1 for a Fourth Straight Title",
    seoTitle: "Mixed Team World Cup 2026: China 8-1 Japan, Korea Take Bronze",
    description:
      "China beat Japan 8-1 in Chengdu to win a fourth straight Mixed Team World Cup. Japan edged Korea 8-6 in the semifinals and Korea beat Germany 8-3 for bronze.",
    published: "2026-12-07",
    readMinutes: 4,
    keywords: [
      "Mixed Team World Cup 2026 final",
      "China Japan 8-1 table tennis",
      "Mixed Team World Cup Chengdu result",
      "Wang Chuqin Sun Yingsha",
      "Korea bronze Mixed Team World Cup",
      "WTT Finals Hong Kong 2026",
      "table tennis news",
    ],
    hero: {
      src: "/blog/wang-chuqin-sun-yingsha-doubles-2018.webp",
      width: 1200,
      height: 675,
      alt: "Wang Chuqin and Sun Yingsha in red shirts playing mixed doubles",
      caption: "Wang Chuqin and Sun Yingsha at the 2018 Summer Youth Olympics in Buenos Aires. Archive photo, not from Chengdu.",
      credit: "Marcus Cyron, CC BY-SA 3.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_108.jpg",
    },
    intro:
      "Four editions, four titles. China beat Japan 8-1 in Chengdu on 6 December to win the Mixed Team World Cup for the fourth year running, finishing the event unbeaten. The only real wobble came a day earlier, when Japan survived South Korea 8-6 to reach the final.",
    takeaways: [
      "**Final:** China 8-1 Japan on 6 December, a fourth straight title and an unbeaten run (11-0 per the ITTF).",
      "**Semifinals:** China 8-1 Germany; Japan 8-6 South Korea.",
      "**Bronze:** South Korea beat Germany 8-3, per the Wikipedia bracket.",
      "**Next:** WTT Finals Hong Kong, 9-13 December at Kai Tak Arena.",
    ],
    sections: [
      {
        heading: "The final: China 8-1 Japan",
        blocks: [
          "According to the [ITTF report](https://www.ittf.com/2026/12/06/china-storm-past-japan-to-capture-historic-fourth-consecutive-ittf-mixed-team-world-cup-title/) (I could only read the search snippet, as the page returned an error), Lin Shidong and Kuai Man won the opening game of the mixed doubles against Sora Matsushima and Satsuki Odo 11-6. China took the tie 8-1 and the title with it.",
          "**Why it matters:** mixed team is on the programme for the 2028 Olympics, and China have now won every edition of this event since 2023. Japan are the closest challengers, but the gap in the final looked wide again.",
        ],
      },
      {
        heading: "Semifinals: Germany held to one game, Japan survive Korea",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017. Not from Chengdu.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "China beat Germany 8-1 on 5 December. Lin Shidong and Kuai Man won the doubles 11-6, 11-7, 11-5 over Nina Mittelham and Benedikt Duda, and [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) beat Sabine Winter 11-8, 11-9, 11-7. [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) beat Patrick Franziska 2-1 in a best-of-three game match, 11-4, 11-9, 6-11.",
          "Japan beat South Korea 8-6 in the other semifinal. Yoo Yerin and Lim Jong-hoon won the mixed doubles 2-1 over Odo and Matsushima, and [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) beat Jang Woo-jin 2-1 (7-11, 14-12, 7-11 from Jang's side). I could only see part of the tie.",
        ],
      },
      {
        heading: "Bronze to Korea",
        blocks: [
          "The Wikipedia bracket lists South Korea 8-3 Germany in the bronze match. I could not see match-by-match scores. Germany took bronze in 2025, so missing the podium is a step back for them, even after a strong group stage.",
        ],
      },
      {
        heading: "What comes next",
        blocks: [
          "The stars move straight to Hong Kong. [WTT Finals Hong Kong](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs) runs 9-13 December at Kai Tak Arena, where Wang Chuqin and Sun Yingsha have a mixed doubles wild card. See also who [qualified](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha).",
        ],
      },
      {
        heading: "Watch like a player",
        blocks: [
          "Team ties turn on serve and receive. Track yours in [Ping Pong & Table Tennis Log](/), browse the [serve library](/serves), learn [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ITTF: China storm past Japan for a fourth consecutive title (search snippet only)", url: "https://www.ittf.com/2026/12/06/china-storm-past-japan-to-capture-historic-fourth-consecutive-ittf-mixed-team-world-cup-title/" },
      { label: "Wikipedia: 2026 ITTF Mixed Team World Cup", url: "https://en.wikipedia.org/wiki/2026_ITTF_Mixed_Team_World_Cup" },
      { label: "Particle: China beats Germany 8-1 in the semifinal", url: "https://particle.news/story/china-beats-germany-8-1-in-chengdu-mixed-team-world-cup-semifinal" },
      { label: "Sportcal: WTT Finals move to Kai Tak Arena", url: "https://www.sportcal.com/news/wtt-finals-move-to-kai-tak-arena-in-second-year-of-hong-kong-hosting-deal/" },
    ],
  },
  {
    slug: "mixed-team-world-cup-2026-chengdu-semifinal-line-up-china-9-0-japan-germany-russia",
    topic: "results",
    title: "Mixed Team World Cup 2026 Semifinals: China 9-0, Russia Edge Romania 8-7",
    seoTitle: "Mixed Team World Cup 2026 Chengdu: Semifinal Line-Up, China 8-0 Sweden, Russia 8-7 Romania",
    description:
      "Mixed Team World Cup 2026 in Chengdu: China finish group play 9-0 after 8-0 over Sweden, Russia beat Romania 8-7 and the semifinals are set for 5 December.",
    published: "2026-12-04",
    readMinutes: 4,
    keywords: [
      "Mixed Team World Cup 2026 semifinals",
      "Mixed Team World Cup Chengdu results",
      "China Sweden 8-0 table tennis",
      "Russia Romania 8-7 table tennis",
      "Japan Germany mixed team",
      "ITTF Mixed Team World Cup standings",
      "table tennis news",
    ],
    hero: {
      src: "/blog/bernadette-szocs-munich-2022.webp",
      width: 1200,
      height: 675,
      alt: "Bernadette Szocs in a red Romania shirt playing a forehand",
      caption: "Romania's Bernadette Szocs at the 2022 European Championships in Munich. Archive photo, not from Chengdu.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Bernadette_Szocs_850_0094.jpg",
    },
    intro:
      "China have not dropped a tie in Chengdu: an 8-0 whitewash of Sweden on 4 December made it nine wins from nine. At the other end of the drama scale, Russia squeaked past Romania 8-7 and the United States edged Poland by the same score. The semifinals start on 5 December.",
    takeaways: [
      "**China** are 9-0 in Group 1 after 8-0 over Sweden on 4 December.",
      "**Japan** lead Group 2 at 8-0 going into their last two ties of the group.",
      "**Russia 8-7 Romania** and **USA 8-7 Poland** were the tight ones on 4 December.",
      "**Hong Kong** beat Great Britain 8-4 and India beat Brazil 8-2.",
      "**Next:** semifinals on 5 December, final on 6 December, then WTT Finals Hong Kong from 9 December.",
    ],
    sections: [
      {
        heading: "China: nine from nine",
        blocks: [
          "According to [Wikipedia's event page](https://en.wikipedia.org/wiki/2026_ITTF_Mixed_Team_World_Cup), China's group record reads 72-8 in games, with the 8-0 win over Sweden the latest result. Since 29 November China have beaten Brazil, India, Hong Kong, South Korea, Great Britain, France, Croatia, Singapore and now Sweden.",
          "**Why it matters:** the Group 1 winner meets the Group 2 runner-up in the semifinal, and the page lists that as Germany, Chinese Taipei or Russia, depending on the last results.",
        ],
      },
      {
        heading: "Korea and France settle second place",
        image: {
          ...lebrunInline,
          caption: "Félix Lebrun in action. Archive photo from the 2022 European Championships in Munich, not from Chengdu.",
        },
        blocks: [
          "South Korea and France both entered the final night of Group 1 at 7-1 and played each other on 4 December at 19:30, but no score had been listed when I checked. Whoever wins takes the semifinal against Japan, so [France's squad](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) has plenty to play for.",
        ],
      },
      {
        heading: "Russia 8-7 Romania, USA 8-7 Poland",
        blocks: [
          "Group 2 produced both nail-biters of the day. Russia beat Romania 8-7 in the morning session to reach 7-2, and the United States beat Poland 8-7. Elsewhere Slovakia won 8-0 over Egypt and India beat Brazil 8-2.",
          "Japan sit on 8-0 with Australia still to play, and Germany (7-1) face Chinese Taipei in the last tie of the group, which will decide who meets China.",
          "Results after the morning session were not final when I checked, so see the [official schedule](https://www.ittf.com/wp-content/uploads/2026/10/2026_XTWC_Schedule_final_neutral.pdf) for the latest.",
        ],
      },
      {
        heading: "Hong Kong beat Great Britain",
        blocks: [
          "Hong Kong took Great Britain 8-4 on 4 December, leaving both in the placement matches. Britain's earlier wins over Brazil, India, Croatia and Sweden kept them above Croatia, India and Sweden. Read our [GB squad preview](/blog/mixed-team-world-cup-chengdu-2026-great-britain-squad-preview-china-japan).",
        ],
      },
      {
        heading: "What comes next",
        blocks: [
          "Semifinals are on 5 December and the final on 6 December. Then the season's best singles players head to [WTT Finals Hong Kong](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs), 9-13 December at Kai Tak Arena, where Wang Chuqin and Sun Yingsha are in the mixed doubles by wild card.",
        ],
      },
      {
        heading: "Watch like a player",
        blocks: [
          "Team ties are won by the first three balls. Log your serve and receive results in [Ping Pong & Table Tennis Log](/), explore the [serve library](/serves), study [spin](/spins), try the [drills](/drills) and take the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: 2026 ITTF Mixed Team World Cup (results as of 4 December)", url: "https://en.wikipedia.org/wiki/2026_ITTF_Mixed_Team_World_Cup" },
      { label: "ITTF: Mixed Team World Cup 2026 schedule (PDF)", url: "https://www.ittf.com/wp-content/uploads/2026/10/2026_XTWC_Schedule_final_neutral.pdf" },
      { label: "Sportcal: WTT Finals move to Kai Tak Arena", url: "https://www.sportcal.com/news/wtt-finals-move-to-kai-tak-arena-in-second-year-of-hong-kong-hosting-deal/" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "mixed-team-world-cup-2026-chengdu-group-stage-china-japan-unbeaten-france-sweden-8-7",
    topic: "results",
    title: "Mixed Team World Cup 2026: China and Japan Unbeaten, France Edge Sweden 8-7",
    seoTitle: "Mixed Team World Cup 2026 Chengdu Group Stage: China, Japan, France 8-7 Sweden",
    description:
      "Mixed Team World Cup 2026 in Chengdu: China and Japan lead their groups with perfect records, France edged Sweden 8-7 and Britain beat India 8-3. Full picture.",
    published: "2026-12-03",
    readMinutes: 4,
    keywords: [
      "Mixed Team World Cup 2026 results",
      "Mixed Team World Cup Chengdu group stage",
      "China Japan mixed team table tennis",
      "France Sweden 8-7 table tennis",
      "Great Britain Mixed Team World Cup",
      "ITTF Mixed Team World Cup standings",
      "table tennis news",
    ],
    hero: {
      src: "/blog/truls-moregardh-serve-2022.webp",
      width: 1200,
      height: 675,
      alt: "Truls Moregardh in a blue Sweden shirt behind the table with the ball in the air",
      caption: "Sweden's Truls Moregard at the 2022 European Championships in Munich. Archive photo, not from Chengdu.",
      credit: "Sandro Halank, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2022-08-19_European_Championships_2022_%E2%80%93_Table_Tennis_by_Sandro_Halank%E2%80%93030.jpg",
    },
    intro:
      "Four days into the Mixed Team World Cup in Chengdu, China and Japan have not lost a match, and the tightest result of the day was France squeezing past Sweden 8-7 on Thursday. The knockout rounds start this weekend, so the group tables are already telling us who will be fighting for medals.",
    takeaways: [
      "**Group 1:** China has won all its matches so far, including 8-1 over South Korea (1 Dec), 8-2 over France (2 Dec) and 8-0 over Croatia (3 Dec).",
      "**Group 2:** Japan is also unbeaten, with 8-4 over Germany and 8-0 over Chinese Taipei (2 Dec).",
      "**Tight one:** France beat Sweden 8-7 on 3 December.",
      "**Britain:** Great Britain beat India 8-3 on 3 December and Croatia 8-6 a day earlier.",
      "**Next:** the event runs to 6 December; WTT Finals Hong Kong starts 9 December.",
    ],
    sections: [
      {
        heading: "China and Japan set the pace",
        blocks: [
          "According to [Wikipedia's event page](https://en.wikipedia.org/wiki/2026_ITTF_Mixed_Team_World_Cup), which was still being updated mid-event, China leads Group 1 with a perfect record and Japan leads Group 2 the same way. China beat South Korea 8-1 on 1 December and France 8-2 on 2 December; Korea and France sit just behind it in the table.",
          "In Group 2, Japan beat Germany 8-4 on 30 November and shut out Chinese Taipei 8-0 on 2 December. Germany, who took bronze in 2025, and Russia are right behind in the standings.",
          "**Why it matters:** the format is a race to eight games, so a dominant start usually decides the tie. The top two in each group reach the semifinals, with the Group 1 winner facing the Group 2 runner-up.",
        ],
      },
      {
        heading: "France 8-7 Sweden: the closest match",
        blocks: [
          "On 3 December France edged Sweden 8-7, a one-game margin on 3 December (Russia also beat Chinese Taipei 8-7 earlier in the week). France had already lost 8-2 to China a day earlier, so the win keeps them in the hunt for a top-two spot. Sweden, on the other hand, are 2-5 after losing 8-2 to South Korea and 8-3 to Croatia.",
          "Remember that results after 3 December were still being filled in when I checked, so final group positions may differ. See the [official schedule](https://www.ittf.com/wp-content/uploads/2026/10/2026_XTWC_Schedule_final_neutral.pdf) for the latest.",
        ],
      },
      {
        heading: "Britain, India and Croatia",
        image: {
          src: "/blog/mixed-doubles-yog-2018.webp",
          width: 1000,
          height: 666,
          alt: "Wang Chuqin in a red China shirt stretching to reach a ball at the table during the mixed doubles final in Buenos Aires",
          caption: "Wang Chuqin in the 2018 Youth Olympics mixed doubles final against Japan's Miu Hirano and Tomokazu Harimoto. Archive photo from Buenos Aires, not from Chengdu.",
          credit: "Marcus Cyron, CC BY-SA 3.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_114.jpg",
        },
        blocks: [
          "Great Britain had a rough start, losing 8-1 to South Korea, 8-0 to France and 8-0 to China, but bounced back with an 8-6 win over Croatia on 2 December and an 8-3 win over India on 3 December. See our [GB squad preview](/blog/mixed-team-world-cup-chengdu-2026-great-britain-squad-preview-china-japan) for who is playing.",
          "India beat Sweden 8-5 on 2 December but lost to Britain, while Croatia, last year's story of the group stage, lost to France and China this week.",
        ],
      },
      {
        heading: "What comes next",
        blocks: [
          "The knockout and ranking matches finish on 6 December. A week later, the best singles players of the season gather for [WTT Finals Hong Kong](/blog/wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs), 9-13 December. Many of the same names will be there.",
        ],
      },
      {
        heading: "Watch like a player",
        blocks: [
          "Team ties come down to who wins the first three balls of each rally. Log your own serve and receive results in [Ping Pong & Table Tennis Log](/), find new serves in the [serve library](/serves), study [spin](/spins), try the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: 2026 ITTF Mixed Team World Cup (results as of 3 December)", url: "https://en.wikipedia.org/wiki/2026_ITTF_Mixed_Team_World_Cup" },
      { label: "ITTF: Mixed Team World Cup 2026 schedule (PDF)", url: "https://www.ittf.com/wp-content/uploads/2026/10/2026_XTWC_Schedule_final_neutral.pdf" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-preview-kai-tak-arena-draw-format-mixed-doubles-pairs",
    topic: "previews",
    title: "WTT Finals Hong Kong 2026 Preview: Format, Field and Mixed Doubles Pairs",
    seoTitle: "WTT Finals Hong Kong 2026 Preview: Kai Tak Arena, Format, Players",
    description:
      "WTT Finals Hong Kong starts 9 December at Kai Tak Arena: 16 men, 16 women, 8 mixed doubles pairs and $1.3M prize money. Format, who is in and what to watch.",
    published: "2026-12-01",
    readMinutes: 4,
    keywords: [
      "WTT Finals Hong Kong 2026",
      "WTT Finals preview",
      "Kai Tak Arena table tennis",
      "WTT Finals mixed doubles",
      "Wang Chuqin Sun Yingsha",
      "Harimoto defending champion",
      "table tennis news",
    ],
    hero: {
      src: "/blog/jang-woo-jin-montpellier.webp",
      width: 1200,
      height: 675,
      alt: "Jang Woo-jin of South Korea in a green and purple shirt stretching over the net to reach a short ball",
      caption: "Jang Woo-jin, one of the men named in the Finals field. Archive photo from the 2017 Asian Table Tennis Championships, not from Hong Kong.",
      credit: "Xiaoyu Tang, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Jang_Woo-jin_ATTC2017_1.jpeg",
    },
    intro:
      "One week from tomorrow, the best 16 men and 16 women of the season meet in Hong Kong. The WTT Finals have moved to the brand-new Kai Tak Arena, which holds about 4,000 fewer fans than the old Coliseum, so tickets for 9-13 December may go fast.",
    takeaways: [
      "**Dates and venue:** 9-13 December 2026 at Kai Tak Arena, Kai Tak Sports Park. The move from the Hong Kong Coliseum was reported by [Sportcal](https://www.sportcal.com/news/wtt-finals-move-to-kai-tak-arena-in-second-year-of-hong-kong-hosting-deal/) in September.",
      "**Smaller room:** Kai Tak Arena is about 4,000 seats smaller than the Coliseum's 10,000. The 2025 Finals drew a reported 87,000 fans.",
      "**Format:** 16-player knockout singles draws and 8 mixed doubles pairs in two round-robin groups of four, per a third-party guide.",
      "**Prize money:** a reported $1.3 million across the three events.",
      "**Mixed doubles:** Qiu Dang/Sabine Winter are listed in place of Chinese Taipei's Lin Yun-ju/Cheng I-ching. The host wildcard was not announced.",
    ],
    sections: [
      {
        heading: "A new home for the season finale",
        blocks: [
          "[Sportcal](https://www.sportcal.com/news/wtt-finals-move-to-kai-tak-arena-in-second-year-of-hong-kong-hosting-deal/) reports that 2026 is the second year of a three-year Hong Kong hosting deal, and that the Coliseum is shifting toward concerts. The Finals therefore move to Kai Tak Arena. The article notes the smaller capacity could affect attendance and ticket prices.",
          "**Why it matters:** a tighter arena should mean a louder one, and home hopes rest on [Wong Chun Ting](https://en.wikipedia.org/wiki/Wong_Chun_Ting) and Doo Hoi Kem in mixed doubles.",
        ],
      },
      {
        heading: "Format: no easy rounds",
        image: {
          ...wangManyuImage,
          caption: "Wang Manyu, listed in the women's field. Archive photo from 2016, not from Hong Kong.",
        },
        blocks: [
          "According to the [Global Game Guide](https://www.globalgameguide.com/article/wtt-finals-hong-kong-2026-guide), men's and women's singles are 16-player single-elimination draws played best of seven games. Mixed doubles has 8 pairs, 7 direct qualifiers plus a host wildcard, split into two groups of four. The top two from each group go through to the semifinals, in best-of-five matches. The mixed final is on Saturday 12 December and the singles finals on Sunday 13 December.",
          "That guide is not an official WTT document, so check [worldtabletennis.com](https://www.worldtabletennis.com) for the draw and session times, which had not been published when I looked.",
        ],
      },
      {
        heading: "Who is in (as of 17 November)",
        blocks: [
          "The same guide lists [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin), Zhou Qihao and Wen Ruibo for China among the men, alongside [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun), Sora Matsushima, [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto), Truls Möregårdh, Hugo Calderano, Lin Yun-ju and Jang Woo-jin. For the women it names [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha), [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu), Wang Yidi, Kuai Man, Chen Xingtong, Chen Yi and Shi Xunyao, plus Japan's Miwa Harimoto, [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata), Satsuki Odo, Hitomi Sato and Honoka Hashimoto, and Korea's Shin Yu-bin. Zhu Yuling (Macao, China) is also listed.",
          "That is more than 16 women, so the list is a snapshot and not the final draw. Compare with our [earlier qualifier list](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha), and expect withdrawals and replacements.",
        ],
      },
      {
        heading: "Mixed doubles: the pairs",
        blocks: [
          "Direct qualifiers named: Lim Jong-hoon/Shin Yu-bin, Wong Chun Ting/Doo Hoi Kem, Hugo Calderano/Bruna Takahashi, Manush Shah/Diya Chitale, Alvaro Robles/Maria Xiao and Qiu Dang/Sabine Winter. The guide says Qiu and Winter replaced Lin Yun-ju/Cheng I-ching, who withdrew, citing Sing Tao Headline. Wang Chuqin and Sun Yingsha are a theoretical wildcard pick; nothing is confirmed.",
          "**Why it matters:** last year's mixed final went to South Korea, which beat China's top pair 3-0 in a major upset. Round-robin groups mean one bad night won't end a run.",
        ],
      },
      {
        heading: "Mixed Team World Cup runs alongside",
        blocks: [
          "The Chengdu event is still under way: [Butterfly's day-one report](https://butterflyonline.com/ittf-mixed-team-world-cup-early-action/) had China 2-0 with two 8-1 wins. Details in [our opener](/blog/world-youth-championships-2026-wen-ruibo-hana-goda-win-mixed-team-world-cup-chengdu-opens).",
        ],
      },
      {
        heading: "Watch like a player",
        blocks: [
          "In a best-of-seven between two top-16 players, the first three balls decide most rallies. Track your own serve and receive wins in [Ping Pong & Table Tennis Log](/), pick up new variations in the [serve library](/serves), learn [spin](/spins), run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Sportcal: WTT Finals move to Kai Tak Arena", url: "https://www.sportcal.com/news/wtt-finals-move-to-kai-tak-arena-in-second-year-of-hong-kong-hosting-deal/" },
      { label: "Global Game Guide: WTT Finals Hong Kong 2026 guide (third party)", url: "https://www.globalgameguide.com/article/wtt-finals-hong-kong-2026-guide" },
      { label: "Butterfly: ITTF Mixed Team World Cup, early action", url: "https://butterflyonline.com/ittf-mixed-team-world-cup-early-action/" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "world-youth-championships-2026-wen-ruibo-hana-goda-win-mixed-team-world-cup-chengdu-opens",
    topic: "results",
    title: "World Youth Championships 2026: Wen Ruibo, Hana Goda Win; Mixed Team World Cup Starts",
    seoTitle: "World Youth Championships 2026 Results: Wen Ruibo, Hana Goda; Mixed Team World Cup",
    description:
      "Wen Ruibo took three golds at the 2026 World Youth Championships, Egypt's Hana Goda won U19 girls, and the Mixed Team World Cup opened in Chengdu with China 2-0.",
    published: "2026-11-30",
    readMinutes: 4,
    keywords: [
      "World Youth Championships 2026 results",
      "Wen Ruibo",
      "Hana Goda Egypt",
      "Mixed Team World Cup 2026 Chengdu",
      "ITTF World Youth Championships Istanbul",
      "junior table tennis",
      "table tennis news",
    ],
    hero: {
      src: "/blog/london-2026-arena-evening.webp",
      width: 1200,
      height: 675,
      alt: "Rows of blue table tennis courts in a dark arena with a scoreboard cube above them",
      caption: "The arena of the 2026 World Team Table Tennis Championships in London. Archive photo, not from Istanbul or Chengdu.",
      credit: "Bearas, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2026_World_Team_Table_Tennis_Championships_20260503_145007.jpg",
    },
    intro:
      "China's Wen Ruibo left Istanbul with three gold medals, and Egypt's Hana Goda beat the Chinese-dominated field to take the Under-19 girls' singles. While the juniors were finishing, the senior Mixed Team World Cup opened in Chengdu, where China started 2-0 with two 8-1 wins.",
    takeaways: [
      "**Wen Ruibo's treble:** per Butterfly, he won U19 boys' singles (4-2 over Li Hechen), U19 boys' doubles with Li and U19 mixed doubles with Jiang Yiyi.",
      "**Hana Goda (Egypt)** beat France's Leana Hochart 4-1 in the U19 girls' singles final.",
      "**U15 singles:** Japan's Soma Ono won the boys' title and China's Zhu Qihui beat Liu Ziling 4-3 in an all-China girls' final.",
      "**Mixed Team World Cup:** China opened with 8-1 wins over India and Brazil; Japan and Germany are also 2-0.",
      "**Eight days of action** in Chengdu, with the top teams reaching the knockout rounds next weekend.",
    ],
    sections: [
      {
        heading: "Wen Ruibo's three golds in Istanbul",
        image: {
          src: "/blog/mixed-doubles-yog-2018.webp",
          width: 1000,
          height: 666,
          alt: "Wang Chuqin in a red China shirt stretching to reach a ball at the table during a youth mixed doubles final",
          caption: "Wang Chuqin in the 2018 Youth Olympics mixed doubles final. Archive photo from Buenos Aires, not from Istanbul.",
          credit: "Marcus Cyron, CC BY-SA 3.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_114.jpg",
        },
        blocks: [
          "[Butterfly's wrap-up](https://butterflyonline.com/ruibo-and-goda-take-top-prizes-at-world-youth-championships/) says Wen Ruibo won every match in the U19 boys' singles, with rounds of 4-0, 4-0, 4-0 and 4-1 before a 4-2 final win over his compatriot Li Hechen. He also took the boys' doubles with Li and the mixed doubles with Jiang Yiyi, for three golds. Jiang and Yao Ruixuan (spelled Ruixian in an earlier report) won the U19 girls' doubles.",
          "**Why it matters:** the same names keep topping China's junior ladder, and they will soon be knocking on the senior door. Compare with the [team results from earlier in the week](/blog/world-youth-championships-2026-istanbul-china-three-team-titles-japan-u15-boys-usa-bronze).",
        ],
      },
      {
        heading: "Hana Goda breaks the Chinese run",
        blocks: [
          "Egypt's Hana Goda beat France's Leana Hochart 4-1 in the U19 girls' singles final, per Butterfly. In the U15 events, Japan's Soma Ono beat Chinese Taipei's Chen Kai-Cheng for the boys' title (the article lists the score as 4-1 twice, so treat it with care), and Zhu Qihui beat Liu Ziling 4-3 in an all-China girls' final. Zhu also won mixed doubles with Liu Zhang.",
          "The U15 doubles went to Spain's Alexander Malov with Malaysia's Lai Yong Ren (boys) and France's Albane Rochut and Eva Lam (girls). Counting only the golds Butterfly names, China took nine of the 14 events. We did not find an official medal table. See the [ITTF World Youth Championships on Wikipedia](https://en.wikipedia.org/wiki/ITTF_World_Youth_Championships) for history.",
          "**Why it matters:** a gold for Egypt in the U19 girls' event is the kind of result that shows the gap is closing outside Asia.",
        ],
      },
      {
        heading: "Mixed Team World Cup: China 2-0 in Chengdu",
        blocks: [
          "[Butterfly's first-day report](https://butterflyonline.com/ittf-mixed-team-world-cup-early-action/) says China beat India 8-1 and Brazil 8-1, while Japan and Germany are also 2-0. Hong Kong is 2-0 as well, and Team USA is 1-1 after losing to Chinese Taipei and beating Australia 8-7. The report covers the first of eight days, with the top teams moving to the knockout rounds the following weekend. We could not confirm full groups or the schedule.",
          "**Why it matters:** mixed team is on the programme for the 2028 Olympics, so every group match is practice for LA. Background in our [Chengdu preview](/blog/mixed-team-world-cup-2026-chengdu-what-happened-2025-china-japan-8-1-20-teams).",
        ],
      },
      {
        heading: "Learn from the juniors",
        blocks: [
          "Wen Ruibo's run is a lesson in consistency: win the first three balls and the match usually follows. Log your own matches in [Ping Pong & Table Tennis Log](/), copy a reliable serve from the [serve library](/serves), study [spin](/spins), work through the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Butterfly: Ruibo and Goda take top prizes at World Youth Championships", url: "https://butterflyonline.com/ruibo-and-goda-take-top-prizes-at-world-youth-championships/" },
      { label: "Butterfly: ITTF Mixed Team World Cup, early action", url: "https://butterflyonline.com/ittf-mixed-team-world-cup-early-action/" },
      { label: "Wikipedia: ITTF World Youth Championships", url: "https://en.wikipedia.org/wiki/ITTF_World_Youth_Championships" },
    ],
  },
  {
    slug: "world-youth-championships-2026-istanbul-china-three-team-titles-japan-u15-boys-usa-bronze",
    topic: "results",
    title: "World Youth Championships 2026: China Win 3 Team Titles, Japan Take U15 Boys",
    seoTitle: "ITTF World Youth Championships 2026 Istanbul: Team Results, China, Japan, USA",
    description:
      "ITTF World Youth Championships 2026 in Istanbul: China won three of four team titles, Japan beat China in U15 boys, and TeamUSA took U19 girls bronze. Results and what's next.",
    published: "2026-11-27",
    readMinutes: 4,
    keywords: [
      "World Youth Championships 2026 results",
      "ITTF World Youth Championships Istanbul",
      "China Japan U19 team final",
      "TeamUSA U19 girls bronze",
      "Wen Ruibo Jiang Yiyi mixed doubles",
      "junior table tennis",
      "table tennis news",
    ],
    hero: {
      src: "/blog/youth-olympics-medals-2018.webp",
      width: 1200,
      height: 675,
      alt: "Three young medallists take a selfie on the podium of a youth table tennis event",
      caption: "Miu Hirano, Sun Yingsha and Andreea Dragoman with their medals at the 2018 Summer Youth Olympics in Buenos Aires. Archive photo, not from Istanbul.",
      credit: "Marcus Cyron, CC BY-SA 3.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Medal_Ceremonies_Women_183.jpg",
    },
    intro:
      "China took three of the four team titles at the ITTF World Youth Championships in Istanbul, but the headline of the week is the one they lost: Japan beat China in the Under-15 boys' final. With team events done, the doubles and singles are where the next batch of stars gets sorted.",
    takeaways: [
      "**Team titles:** per the ITTF report, China won the Under-19 boys', Under-19 girls' and Under-15 girls' team events.",
      "**Japan's win:** Japan beat China in the Under-15 boys' team final.",
      "**U19 girls' final:** an aggregator lists China 3-1 Japan on 23 November in Istanbul.",
      "**TeamUSA:** the U19 girls took bronze after losing the semi-final to Japan, per Butterfly.",
      "**All-China mixed doubles final:** Li Hechen/Yao Ruixian faced Wen Ruibo/Jiang Yiyi for gold, per the ITTF's pre-final report.",
    ],
    sections: [
      {
        heading: "China's three titles, and Japan's one",
        blocks: [
          "The [ITTF's report on the end of the team events](https://www.ittf.com/2026/11/24/china-claim-three-titles-as-team-events-conclude-in-istanbul/) says China won the Under-19 boys', Under-19 girls' and Under-15 girls' team events, while Japan beat China in the Under-15 boys' final. (ittf.com blocks automated access, so I could read only the search snippet, not the full report. Treat details beyond it with care.)",
          "On the scoreboard side, a results aggregator lists [China 3-1 Japan](https://www.indiasportshub.com/scores/6b06b0686d4de314cfa63e4d) in a women's team final on 23 November, and [China 3-2 Japan](https://www.indiasportshub.com/scores/6b06c75d6d4de314cfab7e1b) in a men's team semi-final on 22 November. Those pages do not state the age group or individual scores. [Butterfly](https://butterflyonline.com/world-youth-championships-girls-team-bronze-for-teamusa-in-ealy-action/) wrote that Japan and China would meet in the U19 girls' final on Monday, which fits the first result.",
          "**Why it matters:** China and Japan keep meeting in the late rounds at every level, from the [Mixed Team World Cup final](/blog/mixed-team-world-cup-2026-chengdu-what-happened-2025-china-japan-8-1-20-teams) to the age groups. A 3-2 semi-final shows how thin the margin can be.",
        ],
      },
      {
        heading: "TeamUSA's U19 girls take bronze",
        image: {
          src: "/blog/mixed-doubles-yog-2018.webp",
          width: 1000,
          height: 666,
          alt: "Wang Chuqin in a red China shirt stretching to reach a ball at the table during a youth mixed doubles final",
          caption: "Wang Chuqin in the 2018 Youth Olympics mixed doubles final. Archive photo from Buenos Aires, not from Istanbul.",
          credit: "Marcus Cyron, CC BY-SA 3.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_114.jpg",
        },
        blocks: [
          "Butterfly reports that the fifth-seeded US girls beat Australia 3-1 and then Chinese Taipei 3-1 in an upset, before losing the semi-final to Japan and taking bronze. Sally Moyland won both of her matches in the quarter-final round and Lilian Ma won the other. The squad was Moyland, Satya Aspathi, Ma and Hildy Chen.",
          "**Why it matters:** a bronze from a fifth seed shows how deep the junior field is. Moyland is also seeded seventh in the U19 girls' singles.",
        ],
      },
      {
        heading: "What's next: doubles and singles",
        blocks: [
          "The ITTF's pre-final report says Li Hechen and Yao Ruixian set up an all-China mixed doubles final against Wen Ruibo and Jiang Yiyi (we found no result yet). In the singles, Butterfly lists Jiang Yiyi, Mao Takamori and Hana Goda as the top U19 girls' seeds, and Wen Ruibo, Emanuel Otalvaro of Colombia and Alan Kurmangaliyev of Kazakhstan as the top U19 boys' seeds.",
          "The championships run until 28 November. See our [Istanbul preview](/blog/ittf-world-youth-championships-2026-istanbul-preview-moved-from-bahrain) for the background, and the [Wikipedia page on the championships](https://en.wikipedia.org/wiki/ITTF_World_Youth_Championships) for the history.",
        ],
      },
      {
        heading: "Pro-league footnote: MLTT Week 6",
        blocks: [
          "In the US, Butterfly's [MLTT Week 6 report](https://butterflyonline.com/mltt-week-6-blazers-burn-bright-in-portland/) says the Atlanta Blazers went 3-0 in Portland, beating New York 17-4, Portland 13-8 and Los Angeles 14-7, with Portland second at 2-1. The article's earlier-week list repeats the same scores, so check those numbers elsewhere. Next up is Week 7 in Fremont, California.",
        ],
      },
      {
        heading: "Learn from the juniors",
        blocks: [
          "Junior matches are great for seeing how a good third ball is built. Log your own matches in [Ping Pong & Table Tennis Log](/), copy a reliable serve from the [serve library](/serves), study [spin](/spins), work through the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ITTF: China claim three titles as team events conclude in Istanbul (search snippet only)", url: "https://www.ittf.com/2026/11/24/china-claim-three-titles-as-team-events-conclude-in-istanbul/" },
      { label: "ITTF: China tee up mixed doubles gold medal showdown in Istanbul (search snippet only)", url: "https://www.ittf.com/2026/11/24/china-tee-up-mixed-doubles-gold-medal-showdown-in-istanbul/" },
      { label: "Butterfly: World Youth Championships, girls team bronze for TeamUSA", url: "https://butterflyonline.com/world-youth-championships-girls-team-bronze-for-teamusa-in-ealy-action/" },
      { label: "India Sports Hub: China vs Japan (Women's) result", url: "https://www.indiasportshub.com/scores/6b06b0686d4de314cfa63e4d" },
      { label: "India Sports Hub: China vs Japan (Men's) result", url: "https://www.indiasportshub.com/scores/6b06c75d6d4de314cfab7e1b" },
      { label: "Butterfly: MLTT Week 6, Blazers burn bright in Portland", url: "https://butterflyonline.com/mltt-week-6-blazers-burn-bright-in-portland/" },
      { label: "Wikipedia: ITTF World Youth Championships", url: "https://en.wikipedia.org/wiki/ITTF_World_Youth_Championships" },
    ],
  },
  {
    slug: "mixed-team-world-cup-2026-chengdu-what-happened-2025-china-japan-8-1-20-teams",
    topic: "previews",
    title: "Mixed Team World Cup 2026: What Happened in 2025 and What Changes in Chengdu",
    seoTitle: "Mixed Team World Cup 2026 Chengdu: 2025 Recap, 20 Teams, Format Changes",
    description:
      "Mixed Team World Cup 2026 starts 29 Nov in Chengdu. Last year China beat Japan 8-1, Germany took bronze and Croatia stunned India. What changes with 20 teams.",
    published: "2026-11-26",
    readMinutes: 5,
    keywords: [
      "Mixed Team World Cup 2026",
      "ITTF Mixed Team World Cup Chengdu",
      "Mixed Team World Cup 2025 result China Japan",
      "Wang Chuqin Sun Yingsha mixed doubles",
      "mixed team table tennis format",
      "WTT Finals Hong Kong 2026",
      "table tennis news",
    ],
    hero: {
      src: "/blog/wang-chuqin-2016.webp",
      width: 1200,
      height: 675,
      alt: "Teenage Wang Chuqin in a blue and orange shirt clenching his fist and shouting after winning a point",
      caption: "Wang Chuqin celebrating a point as a teenager in 2016. Archive photo, not from Chengdu.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Chuqin_ACTTC2016_1.jpeg",
    },
    intro:
      "Three days from now, 20 teams start fighting over the biggest trophy in mixed table tennis, and the favourite has never lost it. China won the first two Mixed Team World Cups, then beat Japan 8-1 in last year's Chengdu final; the question this time is whether a bigger field and a new format give anyone a real chance.",
    takeaways: [
      "**2025 final:** China beat Japan 8-1 in Chengdu, with Japan already 0-6 down before the last match, per Butterfly's report.",
      "**Bronze:** Germany beat South Korea in the 2025 bronze match, per Wikipedia's event page.",
      "**Upset of the week:** 16th seed Croatia beat 8th seed India 8-6 in the 2025 group stage and reached the round-robin stage.",
      "**What changes in 2026:** 20 teams instead of 16, two groups of ten instead of four groups of four, at the Chengdu High-tech Sports Center, 29 November to 6 December.",
      "**Next up:** WTT Finals Hong Kong runs 9-13 December with Felix Lebrun already confirmed.",
    ],
    sections: [
      {
        heading: "How China beat Japan 8-1 last year",
        blocks: [
          "The 2025 event was the third edition of the [ITTF Mixed Team World Cup](https://en.wikipedia.org/wiki/2025_ITTF_Mixed_Team_World_Cup), played in Chengdu from 30 November to 7 December 2025. China went through the round-robin stage unbeaten at 7-0, with Japan second on 5-2, and met Japan again in the final.",
          "[Butterfly's report](https://butterflyonline.com/mixed-team-world-cup-china-tops-japan-in-chengdu/) has the final at 8-1. [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) and [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) won the mixed doubles 3-0 against Sora Matsushima and Satsuki Odo, and [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) beat Miwa Harimoto 3-0. [Lin Shidong](https://en.wikipedia.org/wiki/Lin_Shidong) beat [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) after Harimoto took the opening game. Japan trailed 0-6 before the final match.",
          "**Why it matters:** the format is a race to eight games, so a dominant opener snowballs. China's mixed doubles pair set the tone by winning without dropping a game.",
        ],
      },
      {
        heading: "Germany's bronze and Croatia's upset",
        image: {
          src: "/blog/mixed-doubles-yog-2018.webp",
          width: 1000,
          height: 666,
          alt: "Wang Chuqin in a red China shirt stretching to reach a ball at the table during the mixed doubles final in Buenos Aires",
          caption: "Wang Chuqin in the 2018 Youth Olympics mixed doubles final against Japan's Miu Hirano and Tomokazu Harimoto. Archive photo from Buenos Aires, not from Chengdu.",
          credit: "Marcus Cyron, CC BY-SA 3.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Table_tennis_at_the_2018_Summer_Youth_Olympics_%E2%80%93_Mixed_Final_Doubles_114.jpg",
        },
        blocks: [
          "Behind the finalists, [Wikipedia's event page](https://en.wikipedia.org/wiki/2025_ITTF_Mixed_Team_World_Cup) records that Germany beat South Korea for bronze, after losing to Japan in the semifinal while China beat Korea. France finished fifth in the round-robin stage.",
          "The best story of the group stage was Croatia. As 16th seeds they beat eighth-seeded India 8-6 and moved on to the round-robin stage, finishing sixth. Hong Kong, China, seeded 10th, also advanced from Group 1.",
          "The same page notes that it was the first edition since mixed team became an Olympic event, and that ranking points for the winner rose from 1,000 to 2,500. That is why even mid-ranked teams treat this like a major.",
        ],
      },
      {
        heading: "What changes in 2026",
        blocks: [
          "According to [ITTF's announcement of the confirmed teams](https://www.ittf.com/2026/11/19/teams-confirmed-for-ittf-mixed-team-world-cup-chengdu-2026/) (we could only read it through search snippets, as the site blocks automated access), the 2026 field has 20 teams and 154 players, 77 men and 77 women, at the Chengdu High-tech Sports Center from 29 November to 6 December. The teams play in two groups of ten, one round-robin each.",
          "By region that means seven Asian teams (China, Japan, Korea, Chinese Taipei, Hong Kong China, India, Singapore), nine from Europe (Germany, France, Romania, Sweden, Russia, Poland, Croatia, Slovakia, Great Britain), two from the Americas (Brazil, USA), plus Egypt and Australia. For the Great Britain squad, see [our Chengdu preview](/blog/mixed-team-world-cup-chengdu-2026-great-britain-squad-preview-china-japan).",
          "Look out for Korea's [Lim Jonghoon](https://en.wikipedia.org/wiki/Lim_Jong-hoon) and [Shin Yubin](https://en.wikipedia.org/wiki/Shin_Yu-bin), who took mixed doubles bronze at Paris 2024. And note the Olympic angle: Table Tennis England says the 2027 edition will give the top six teams direct qualification for LA 2028.",
        ],
      },
      {
        heading: "After Chengdu: WTT Finals Hong Kong",
        blocks: [
          "The season's last big individual event follows quickly. [WTT Finals Hong Kong](https://www.discoverhongkong.com/eng/events/event.id88604.wtt-finals-hong-kong-2026.html) runs 9-13 December at Kai Tak Arena, with 16 men and 16 women in singles and eight mixed doubles teams. Felix Lebrun is already confirmed after winning Europe Smash Sweden. Our earlier look at [who qualified](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) has more.",
        ],
      },
      {
        heading: "Try the mixed-team mindset yourself",
        blocks: [
          "A race to eight games rewards fast starts. Play a first-to-eight match against a friend and log it in [Ping Pong & Table Tennis Log](/) to see how often the opening game decides the match. Sharpen your first ball with the [serve library](/serves), learn how spin changes the return in [our spin guide](/spins), and set up a routine from the [drill library](/drills). Test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: 2025 ITTF Mixed Team World Cup", url: "https://en.wikipedia.org/wiki/2025_ITTF_Mixed_Team_World_Cup" },
      { label: "Butterfly: Mixed Team World Cup, China tops Japan in Chengdu", url: "https://butterflyonline.com/mixed-team-world-cup-china-tops-japan-in-chengdu/" },
      { label: "ITTF: Teams confirmed for ITTF Mixed Team World Cup Chengdu 2026 (search snippet only)", url: "https://www.ittf.com/2026/11/19/teams-confirmed-for-ittf-mixed-team-world-cup-chengdu-2026/" },
      { label: "Table Tennis England: GB team named for the Mixed Team World Cup", url: "https://www.tabletennisengland.co.uk/news/2026/great-britain-table-tennis-team-has-been-named-for-the-mixed-team-world-cup-in-chengdu/" },
      { label: "Discover Hong Kong: WTT Finals Hong Kong 2026", url: "https://www.discoverhongkong.com/eng/events/event.id88604.wtt-finals-hong-kong-2026.html" },
      { label: "Wikipedia: ITTF Mixed Team World Cup", url: "https://en.wikipedia.org/wiki/ITTF_Mixed_Team_World_Cup" },
    ],
  },
  {
    slug: "wtt-star-contender-muscat-2026-results-korea-win-doubles-thakkar-shah-runners-up-sun-yang-jorgic",
    topic: "results",
    title: "WTT Star Contender Muscat 2026 Results: Korea Win Doubles, Sun Yang Stuns Jorgic",
    seoTitle: "WTT Star Contender Muscat 2026 Results: Lim/Oh Beat Thakkar/Shah, Jorgic Upset",
    description:
      "WTT Star Contender Muscat 2026: Lim Jonghoon and Oh Junsung beat India's Thakkar/Shah 3-1 in the doubles final; qualifier Sun Yang knocked out top seed Jorgic.",
    published: "2026-11-24",
    readMinutes: 4,
    keywords: [
      "WTT Star Contender Muscat 2026 results",
      "Lim Jonghoon Oh Junsung",
      "Manav Thakkar Manush Shah",
      "Sun Yang Darko Jorgic",
      "Muscat table tennis",
      "India table tennis WTT",
      "table tennis news",
    ],
    hero: {
      src: "/blog/swedish-open-doubles-2018.webp",
      width: 1200,
      height: 675,
      alt: "Two doubles pairs in a match at a table tennis tournament, with players crouched ready to receive and serve",
      caption: "A doubles match at the 2018 Swedish Open. Archive photo, not from Muscat.",
      credit: "Haxpett, CC BY 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Swedish_Open_Championships,_2018_01.jpg",
    },
    intro:
      "India's Manav Thakkar and Manush Shah won the first game of the Muscat men's doubles final 12-10, then lost the next three by 11-2, 11-8 and 11-8. South Korea's top seeds Lim Jonghoon and Oh Junsung took the title, while on the singles side a qualifier named Sun Yang sent top seed Darko Jorgic home.",
    takeaways: [
      "**Men's doubles final:** Lim Jonghoon/Oh Junsung (South Korea, top seeds) beat Manav Thakkar/Manush Shah (India, second seeds) 3-1: 10-12, 11-2, 11-8, 11-8.",
      "**India's near miss:** it was the pair's second Star Contender final after Brazil 2025, and India still has no title at the level.",
      "**Semifinal:** Thakkar/Shah beat France's Flavien Coton and Simon Gauzy 3-1 (11-9, 8-11, 11-6, 11-8).",
      "**Upset:** qualifier Sun Yang of China beat top seed Darko Jorgic 3-1 on Thursday 19 November.",
      "**Singles champions:** I could not find a confirmed report of the singles finals, so they are not named here.",
    ],
    sections: [
      {
        heading: "Korea's doubles pair take control after a tight first game",
        blocks: [
          "The final went India's way early: Thakkar and Shah took game one 12-10. Then [Lim Jonghoon and Oh Junsung](https://www.worldtabletennis.com) turned it around, winning 11-2, 11-8 and 11-8, per [India Sports Hub](https://www.indiasportshub.com/articles/manav-thakkar-manush-shah-finish-runners-up-at-wtt-star-contender-muscat-after-final-defeat-to-south-korea) and [The Bridge](https://thebridge.in/table-tennis/wtt-star-contender-muscat-manav-manush-runners-up-58442).",
          "On the way to the final, the Koreans beat France's Joe Seyfried and Vincent Picard 3-0 in the quarter-finals. Thakkar and Shah edged Germany's Andre Bertelsmeier and Wim Verdonschot 3-2 in theirs, per the [Oman Observer](https://www.omanobserver.om/article/1199957/sports/other-sports/yang-stuns-top-seed-jorgic-to-enter-last-16).",
          "**Why it matters:** the lopsided 11-2 second game shows how fast doubles can swing once one pair finds the third-ball attack. Winning game one is not a guarantee.",
        ],
      },
      {
        heading: "Sun Yang stuns Jorgic; Japan fills the women's draw",
        blocks: [
          "Qualifier Sun Yang beat top seed Darko Jorgic of Slovenia 3-1 in the round of 32. In the same round, Japan's Shunsuke Togami, the second seed, beat Thakkar 3-0, and Hiroto Shinozuka beat compatriot Ryuusei Kawakami 3-1.",
          "In the women's singles round of 16, top seed [Satsuki Odo](https://en.wikipedia.org/wiki/Satsuki_Odo) beat Ece Harac 3-1 and second seed Honoka Hashimoto beat India's Sreeja Akula 3-1. Japanese players won most of the matches I could see in that round.",
          "**Why it matters:** a qualifier beating a top-12 player shows how small the gap can be in a one-day knockout, even before the later rounds.",
        ],
      },
      {
        heading: "India's week in Muscat",
        blocks: [
          "Besides the final, India's results were mixed. Thakkar lost to Togami, Akula lost to Hashimoto, and [Manika Batra](https://en.wikipedia.org/wiki/Manika_Batra) and Swastika Ghosh lost the women's doubles quarter-final 3-0 to Romania's Bernadette Szocs and Elizabeta Samara. Batra and Ankur Bhattacharjee lost their first mixed doubles match to Spain's Alvaro Robles and Maria Xiao, 9-11, 11-13, 11-9, 8-11.",
          "Two of the reports give different scores for the Batra/Ghosh loss (3-1 and straight games); the Oman Observer's 3-0 is the one used here. For the opening day, see our [Muscat day-one report](/blog/wtt-star-contender-muscat-2026-day-one-thakkar-sreeja-batra-bhattacharjee-match-points).",
        ],
      },
      {
        heading: "What's next",
        blocks: [
          "The Mixed Team World Cup in Chengdu begins on 29 November; read our [preview](/blog/mixed-team-world-cup-chengdu-2026-great-britain-squad-preview-china-japan). The [WTT Finals in Hong Kong](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) follow on 9-13 December. Check [worldtabletennis.com](https://www.worldtabletennis.com) for the full Muscat results.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Doubles is won on serve and third ball. Log your doubles sessions in [Ping Pong & Table Tennis Log](/), build a reliable serve from the [serve library](/serves), learn how [spin](/spins) changes the return, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "India Sports Hub: Thakkar/Shah runners-up at Muscat", url: "https://www.indiasportshub.com/articles/manav-thakkar-manush-shah-finish-runners-up-at-wtt-star-contender-muscat-after-final-defeat-to-south-korea" },
      { label: "The Bridge: Manav-Manush runners-up", url: "https://thebridge.in/table-tennis/wtt-star-contender-muscat-manav-manush-runners-up-58442" },
      { label: "Sportscape: Thakkar-Shah runners-up", url: "https://www.sportscapemagazine.com/blog/manav-thakkar-manush-shah-wtt-star-contender-muscat-2026-runners-up" },
      { label: "Oman Observer: Yang stuns top seed Jorgic", url: "https://www.omanobserver.om/article/1199957/sports/other-sports/yang-stuns-top-seed-jorgic-to-enter-last-16" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "mixed-team-world-cup-chengdu-2026-great-britain-squad-preview-china-japan",
    topic: "previews",
    title: "Mixed Team World Cup 2026 Chengdu: GB Squad, Format and Teams to Watch",
    seoTitle: "Mixed Team World Cup 2026 Chengdu: Dates, Format, GB Squad, China and Japan",
    description:
      "Mixed Team World Cup 2026 in Chengdu runs 29 Nov-6 Dec with 20 teams. Great Britain's first-ever squad, Pitchford and Hursey, plus China, Japan and Sweden rosters.",
    published: "2026-11-23",
    readMinutes: 5,
    keywords: [
      "Mixed Team World Cup 2026",
      "ITTF Mixed Team World Cup Chengdu",
      "Great Britain table tennis team",
      "Liam Pitchford",
      "Wang Chuqin Sun Yingsha",
      "LA 2028 table tennis mixed team",
      "table tennis news",
    ],
    hero: {
      src: "/blog/pitchford-gb-hero.webp",
      width: 1200,
      height: 675,
      alt: "Liam Pitchford in a red England shirt reaching for a forehand with the ball just beside his paddle",
      caption: "Liam Pitchford, named in the GB squad, at the 2016 World Team Championships in Kuala Lumpur. Archive photo, not from Chengdu.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Liam_Pitchford_WTTC2016_16.jpeg",
    },
    intro:
      "For the first time, Great Britain will play a table tennis world event in its own colours, outside the Olympic system. The ITTF Mixed Team World Cup starts in Chengdu on 29 November with 20 teams, up from 16, and it is a direct road to Los Angeles 2028. China, as ever, arrive with the stars; Britain arrive with a new kit and a top-12 target.",
    takeaways: [
      "**Dates and venue:** 29 November to 6 December 2026 in Chengdu, China. The group stage runs 29 November to 4 December.",
      "**Bigger field:** 20 teams in two groups of 10, up from 16 last year, with 3-4 players per gender.",
      "**GB debut:** Connor Green, Tom Jarvis, Liam Pitchford and Sam Walker, with Charlotte Carey, Tin-Tin Ho, Anna Hursey and Tianer Yu. Target: top 12.",
      "**China:** six places locked by ranking: Wang Chuqin, Lin Shidong, Huang Youzheng, Wang Manyu, Sun Yingsha and Kuai Man.",
      "**Olympic link:** the 2027 edition gives the top six teams direct LA 2028 qualification, per Table Tennis England.",
    ],
    sections: [
      {
        heading: "Why Great Britain's squad is a first",
        blocks: [
          "[Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/great-britain-table-tennis-team-has-been-named-for-the-mixed-team-world-cup-in-chengdu/) calls it the first GB table tennis team to compete outside the Team GB ecosystem. Until now, GB colours appeared only at the Olympics and European Games. The squad trains at a camp in Grenzau, Germany, before flying out.",
          "The men are Connor Green, Tom Jarvis, [Liam Pitchford](https://en.wikipedia.org/wiki/Liam_Pitchford) and Sam Walker (all England). The women are Charlotte Carey (Wales), Tin-Tin Ho (England), Anna Hursey (Wales) and Tianer Yu (England). Green and Hursey just won mixed doubles at WTT Contender Istanbul, and Jarvis made headlines there too; see our [Istanbul coverage](/blog/fang-bo-wins-wtt-contender-istanbul-2026-kazakhstan-comeback-hashimoto).",
          "The kit comes from Butterfly and Tees Sport, with a Union Flag design and a black-and-red Nagoya match shirt. The stated aim is a top-12 finish. **Why it matters:** the 2027 Mixed Team World Cup gives the top six teams a direct LA 2028 place, and the European Games in Istanbul (16-27 June 2027) also offer a route, so this is a first rehearsal.",
        ],
      },
      {
        heading: "Format: 20 teams, a race to eight games",
        image: { ...hero, caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Chengdu." },
        blocks: [
          "According to a [Global Game Guide](https://www.globalgameguide.com/article/2026-table-tennis-mixed-team-world-cup-guide) summary of the ITTF playing system, the 20 teams are split into two round-robin groups of ten. The top eight in each group move to placement matches that decide the semifinals, final and bronze medal; ninth and tenth are tied for 17th. Treat it as a secondary source, as we could not open the ITTF document.",
          "Each tie is a race to eight games, not a set number of matches. Each match is best of three games. Table Tennis England lists the order as mixed doubles, women's singles, men's singles, then two doubles matches, so up to five matches and up to 15 games can be played. A 2-0 win in the first match is worth two of the eight games you need.",
          "**Why it matters:** because games count, not matches, a team that drops a single 11-9 game can still win the tie. Mixed doubles is the opener, so serve and receive in that first match shape the mood of the whole tie.",
        ],
      },
      {
        heading: "Who else is going",
        blocks: [
          "[China](https://en.wikipedia.org/wiki/China_national_table_tennis_team) have six players qualified by ranking: [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin), Lin Shidong, Huang Youzheng, [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu), [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) and Kuai Man. A seventh player was undecided as of 2 November. Sun and Kuai met in the Montpellier final, which Sun won 4-1; see our [Montpellier report](/blog/jang-woojin-wins-wtt-champions-montpellier-2026-sun-yingsha-kuai-man-final).",
          "Japan's association announced Sora Matsushima, [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto), Shunsuke Togami and Hiroto Shinozuka, with Miwa Harimoto, [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata), Satsuki Odo and Honoka Hashimoto. That list was described as preliminary. Sweden's list has Elias Ranefur, Anton Källberg, Kristian Karlsson and Mattias Karlsson, with Stina Källberg, Filippa Bergand, Nomin Baasan and Alma Rööse; Truls Möregårdh is left out while he prepares for the WTT Finals in Hong Kong.",
          "South Korea, Germany and France are named as teams to watch, but we did not see confirmed rosters or the group draw, so check [ITTF](https://www.ittf.com) before you plan your viewing.",
        ],
      },
      {
        heading: "Practise like a mixed team",
        blocks: [
          "Mixed team is about quick pairings. Log your doubles sessions and singles results in [Ping Pong & Table Tennis Log](/), sharpen your openers with the [serve library](/serves), learn how spin changes the return in [our spin guide](/spins), and test yourself in the [quiz](/quiz). Try playing first to eight games with a friend to feel the pressure.",
        ],
      },
    ],
    sources: [
      { label: "Table Tennis England: GB team named for the Mixed Team World Cup in Chengdu", url: "https://www.tabletennisengland.co.uk/news/2026/great-britain-table-tennis-team-has-been-named-for-the-mixed-team-world-cup-in-chengdu/" },
      { label: "Global Game Guide: 2026 Table Tennis Mixed Team World Cup guide", url: "https://www.globalgameguide.com/article/2026-table-tennis-mixed-team-world-cup-guide" },
      { label: "People's Daily: Sun, Jang triumph at WTT Champions Montpellier", url: "https://en.people.cn/n3/2026/1102/c90000-20514624.html" },
      { label: "ITTF", url: "https://www.ittf.com" },
      { label: "Wikipedia: ITTF Mixed Team World Cup", url: "https://en.wikipedia.org/wiki/ITTF_Mixed_Team_World_Cup" },
    ],
  },
  {
    slug: "ittf-world-youth-championships-2026-istanbul-preview-moved-from-bahrain",
    topic: "previews",
    title: "ITTF World Youth Championships 2026: Istanbul Preview After the Move From Bahrain",
    seoTitle: "ITTF World Youth Championships 2026 Istanbul: Dates, Venue, What to Watch",
    description:
      "The ITTF World Youth Championships 2026 start 21 November in Istanbul after moving from Bahrain. Dates, venue, U19 and U15 events, plus Muscat upsets by Yuan and Andras.",
    published: "2026-11-20",
    readMinutes: 4,
    keywords: [
      "ITTF World Youth Championships 2026",
      "World Youth Championships Istanbul",
      "table tennis Istanbul 2026",
      "U19 U15 table tennis",
      "WTT Star Contender Muscat 2026 results",
      "Yuan Licen Jonathan Groth",
      "table tennis news",
    ],
    hero,
    intro:
      "The next world title event in table tennis starts tomorrow, and it is not where anyone planned. The ITTF World Youth Championships 2026 were due in Bahrain; instead they open in Istanbul on 21 November, the first ITTF world title event ever held in Türkiye. Meanwhile in Muscat, a world No. 115 just beat a world No. 51 in straight games.",
    takeaways: [
      "**Dates:** the ITTF World Youth Championships run 21-28 November 2026 in Istanbul, with Under-19 and Under-15 categories.",
      "**Moved from Bahrain:** the Bahrain Table Tennis Association withdrew after consulting the ITTF, citing the safety of athletes, officials and delegations; the ITTF announced the new host on 5 June.",
      "**Venue:** Ata Sporları Merkezi, which has hosted WTT events before.",
      "**Muscat upset:** China's Yuan Licen (No. 115) beat Denmark's Jonathan Groth (No. 51) 11-9, 11-8, 11-7 at WTT Star Contender Muscat.",
      "**Comeback:** Hungary's Csaba Andras saved five match points to beat France's Mehdi Bouloussa 3-2 after trailing 0-2.",
    ],
    sections: [
      {
        heading: "Why the Youth Worlds are in Istanbul",
        image: { ...hero, caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Istanbul." },
        blocks: [
          "The [ITTF](https://www.ittf.com) said on 5 June that the championships would move from Bahrain to Istanbul, with the 21-28 November dates unchanged. According to [IANS](https://ianslive.in/ittf-world-youth-cships-2026-to-be-held-in-istanbul-from-nov-21-28--20260605162414), the Bahrain Table Tennis Association withdrew after consulting the ITTF, citing the safety of athletes, officials and delegations amid the war in West Asia. [Francs Jeux](https://www.francsjeux.com/en/short/Table-tennis%3A-the-junior-world-championships-relocated-to-T%C3%BCrkiye/) also reported the move for security reasons.",
          "The event takes place at Ata Sporları Merkezi. IANS adds it is the first ITTF world title event held in Türkiye and a platform for Turkish organisers ahead of Istanbul 2027, the fourth European Games. ITTF President Petra Sörling said she had \"every confidence that Turkiye will deliver an outstanding event\".",
          "**Why it matters:** a host swap with under six months of notice is hard for any federation, and the age-group worlds are where tomorrow's [WTT](https://www.worldtabletennis.com) names are first seen. Félix Lebrun was already a European-level star at 15; see our [European Championships report](/blog/felix-lebrun-european-champion-2026-abraamian-qualifier-gold-ljubljana).",
        ],
      },
      {
        heading: "What to expect from the U19 and U15 events",
        image: lebrunInline,
        blocks: [
          "The championships bring together the best Under-19 and Under-15 players. I could not retrieve an entry list or the draw (the ITTF tournament page returned an error), so I will not name favourites. The ITTF's [event page](https://www.ittf.com/tournament/3377/WorldYouthChampionships2026/) is the place to check seedings and live results once play begins.",
          "A caution from the sources: the ITTF's own 2026 calendar still showed Manama as the host, so older listings may be out of date; the Istanbul reports are the later ones.",
          "**Why it matters:** the same spin, serve and receive patterns decide these matches as in the pro game, only at 14 or 17 years old. Watching a junior match is often the best way to see how the next generation builds a rally.",
        ],
      },
      {
        heading: "Meanwhile at WTT Star Contender Muscat",
        blocks: [
          "Our [day-one report](/blog/wtt-star-contender-muscat-2026-day-one-thakkar-sreeja-batra-bhattacharjee-match-points) focused on India. The [Oman Observer](https://www.omanobserver.om/ampArticle/1199902) reported two more results worth knowing about on the opening day of the main draw (18 November).",
          "**Yuan Licen** (No. 115) beat **Jonathan Groth** (No. 51) 11-9, 11-8, 11-7. Yuan had already beaten qualifying sixth seed Lilian Bardet in five games. **Csaba Andras** (No. 52) came back from 0-2 down against Mehdi Bouloussa to win 10-12, 6-11, 12-10, 14-12, 11-7, saving five match points on the way.",
          "Other results: Germany's Andre Bertelsmeier beat Tang Yiren 3-2, Japan's Ryoichi Yoshiyama beat Norway's Borgar Haug 3-1, and in women's singles Wei Jingming beat India's Manika Batra 3-1 and Sachi Aoki beat Zong Geman 3-2. The Oman Observer's list was an excerpt, so it may not cover every match. I found no later-round results yet.",
          "**Why it matters:** ranking gaps of 60 places mean little over three games on a fast surface. Ranking points from events like this feed the field for the [WTT Finals in Hong Kong](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha).",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Andras saved five match points by staying patient in a long game. Log your own close games in [Ping Pong & Table Tennis Log](/), practise a reliable serve from the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "IANS: ITTF World Youth C'ships 2026 to be held in Istanbul", url: "https://ianslive.in/ittf-world-youth-cships-2026-to-be-held-in-istanbul-from-nov-21-28--20260605162414" },
      { label: "Francs Jeux: junior world championships relocated to Türkiye", url: "https://www.francsjeux.com/en/short/Table-tennis%3A-the-junior-world-championships-relocated-to-T%C3%BCrkiye/" },
      { label: "Oman Observer: Yuan stuns Groth, Andras stages comeback", url: "https://www.omanobserver.om/ampArticle/1199902" },
      { label: "ITTF: World Youth Championships 2026 event page", url: "https://www.ittf.com/tournament/3377/WorldYouthChampionships2026/" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-star-contender-muscat-2026-day-one-thakkar-sreeja-batra-bhattacharjee-match-points",
    topic: "results",
    title: "WTT Star Contender Muscat 2026: Thakkar, Sreeja Win; Bhattacharjee Loses From 10-6",
    seoTitle: "WTT Star Contender Muscat 2026 Day 1: India Results, Thakkar, Sreeja, Batra",
    description:
      "WTT Star Contender Muscat 2026 day one: Thakkar and Sreeja Akula advance, Bhattacharjee blows four match points, India's doubles pairs reach the quarter-finals.",
    published: "2026-11-19",
    readMinutes: 4,
    keywords: [
      "WTT Star Contender Muscat 2026",
      "Muscat table tennis results",
      "Manav Thakkar Muscat",
      "Sreeja Akula Muscat",
      "Manika Batra Swastika Ghosh doubles",
      "India table tennis WTT",
      "table tennis news",
    ],
    hero: batraHero,
    intro:
      "Ankur Bhattacharjee had four match points at 10-6 in the fourth game, then watched China's Sun Yang win six points in a row and take the match 3-2. That was the sharpest sting from day one of the main draw at WTT Star Contender Muscat 2026, a day that also gave India two singles wins and two doubles pairs in the quarter-finals.",
    takeaways: [
      "**Main draw opened on Wednesday 18 November** at the Sultan Qaboos Sports Complex in Bausher, with more than 200 players from 37 countries and a $300,000 prize purse.",
      "**Thakkar and Sreeja advance:** Manav Thakkar beat Kang Dongsoo 3-1, and Sreeja Akula beat Sarah De Nutte 3-2 after losing the first two games.",
      "**Heartbreak:** Bhattacharjee lost 2-3 to Sun Yang from 10-6 up in game four; Manush Shah lost 2-3 to Ryuusei Kawakami.",
      "**Doubles:** Thakkar/Shah and Batra/Ghosh both reached the quarter-finals.",
      "**Next:** Thakkar meets Japan's Togami and Sreeja meets Hashimoto in the Round of 32.",
    ],
    sections: [
      {
        heading: "The Star Contender at a glance",
        blocks: [
          "This is the second edition of the event, hosted by the Oman Table Tennis Association with the [ITTF](https://www.ittf.com) and [WTT](https://www.worldtabletennis.com). According to the [Times of Oman](https://timesofoman.com/article/179214-wtt-star-contender-muscat-to-begin-in-muscat-from-monday), it covers singles, doubles and mixed doubles with more than 200 players, and the organisers called it a particularly strong field.",
          "The top-ranked men in Muscat include Germany's Dang Qiu (No. 11), Slovenia's Darko Jorgic (No. 12) and Japan's Shunsuke Togami (No. 15), per the [Oman Observer](https://www.omanobserver.om/article/1199848/sports/tennis/main-draw-gets-underway-at-wtt-star-contender-muscat-2026). In the women's draw, Japan's Satsuki Odo (No. 13) and Honoka Hashimoto (No. 14) lead the ranked names. Qualifying wins included China's Yuan Licen over Lee Seungsoo 3-1.",
          "**Why it matters:** this is one of the last chances to collect ranking points before the [WTT Finals in Hong Kong](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) on 9-13 December.",
        ],
      },
      {
        heading: "India's day: two wins, two painful losses",
        image: batraInline,
        blocks: [
          "Everything here comes from [India Sports Hub's report](https://www.indiasportshub.com/articles/wtt-star-contender-muscat-2026-manav-thakkar-sreeja-akula-and-indian-doubles-pairs-advance), the only day-one result source I could retrieve, so treat the other matches as unconfirmed.",
          "**Manav Thakkar** beat South Korea's Kang Dongsoo 3-1 (11-7, 11-8, 12-14, 11-5). **Sreeja Akula** beat Luxembourg's Sarah De Nutte 3-2 after losing the first two games 7-11 and 4-11, then winning the next three 11-4, 11-6 and 11-2.",
          "The losses hurt. **Ankur Bhattacharjee** led China's Sun Yang 10-6 in the fourth game with four match points, lost six straight points, and lost the fifth game 7-11. **Manush Shah** also lost 2-3, to Japan's Ryuusei Kawakami (world No. 65), and [Manika Batra](https://en.wikipedia.org/wiki/Manika_Batra) lost to China's Wei Jingming in the women's singles Round of 64.",
          "**Why it matters:** a four-point lead in a late game is a reminder that closing out is its own skill. Bhattacharjee's collapse is the kind of moment worth studying: slow down, pick one serve and one plan.",
        ],
      },
      {
        heading: "Doubles pairs reach the quarter-finals",
        blocks: [
          "Second-seeded Thakkar and Shah beat Lubomir Jancarik and Aditya Sareen 3-0 (11-7, 11-9, 11-4) and face Germany's Bertelsmeier and Verdonschot next. In women's doubles, Batra and Swastika Ghosh beat Sofia Polcanova and Yangzi Liu 3-1, dropping the first game 11-13 before winning 11-7, 11-8, 13-11. Their quarter-final opponents are Romania's third-seeded Bernadette Szocs and Elizabeta Samara.",
          "**Why it matters:** with doubles returning to the Olympic programme at LA 2028, the ITTF added a Doubles World Cup to the 2027 calendar; see our [calendar report](/blog/table-tennis-world-rankings-wang-manyu-no-1-asian-championships-montpellier-preview).",
        ],
      },
      {
        heading: "What to watch next",
        blocks: [
          "Round of 32 highlights: Thakkar against Togami and Sreeja against Hashimoto, plus the Dang Qiu and Odo openers. I could not find results for those matches yet, so check the official [WTT site](https://www.worldtabletennis.com). The previous event, Istanbul, is covered in our [Fang Bo report](/blog/fang-bo-wins-wtt-contender-istanbul-2026-kazakhstan-comeback-hashimoto).",
          "Note: the Oman Observer's day references are slightly off (17 November is a Tuesday), so the Wednesday 18 November start date is from India Sports Hub.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Throwing away a 10-6 lead is a mental-game lesson. Log your own deciding games in [Ping Pong & Table Tennis Log](/), build a dependable serve from the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "India Sports Hub: Muscat 2026 day one", url: "https://www.indiasportshub.com/articles/wtt-star-contender-muscat-2026-manav-thakkar-sreeja-akula-and-indian-doubles-pairs-advance" },
      { label: "Oman Observer: Main draw gets underway", url: "https://www.omanobserver.om/article/1199848/sports/tennis/main-draw-gets-underway-at-wtt-star-contender-muscat-2026" },
      { label: "Times of Oman: Star Contender to begin Monday", url: "https://timesofoman.com/article/179214-wtt-star-contender-muscat-to-begin-in-muscat-from-monday" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "world-para-table-tennis-championships-pattaya-2026-results-thailand-korea-china",
    topic: "results",
    title: "World Para Table Tennis Championships 2026: Pattaya Results, Thai Gold, Didier Ends Devos Run",
    seoTitle: "World Para Table Tennis Championships 2026 Pattaya: Results and Winners",
    description:
      "World Para Table Tennis Championships 2026 in Pattaya: Thailand's two golds, Korea and China's doubles titles, Taiwan's Lin and Tian, and India's first-ever medal.",
    published: "2026-11-18",
    readMinutes: 4,
    keywords: [
      "World Para Table Tennis Championships 2026",
      "Pattaya 2026 para table tennis results",
      "ITTF World Para Championships Pattaya",
      "Lucas Didier Laurens Devos",
      "Sonalben Patel medal",
      "Lin Tzu-yu Tian Shiau-wen",
      "para table tennis news",
    ],
    hero: {
      src: "/blog/berthier-paralympics-hero.webp",
      width: 1200,
      height: 675,
      alt: "French para table tennis player Clément Berthier smiling and pointing at his name on a wall of names at the Paris 2024 Paralympic Games",
      caption:
        "Clément Berthier, a men's doubles finalist in Pattaya, pointing at his name at the Paris 2024 Paralympics. Archive photo, not from Pattaya.",
      credit: "Margauxberthier16, CC BY 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Cl%C3%A9ment_Berthier_aux_Jeux_Paralympiques_de_Paris_2024.jpg",
    },
    intro:
      "The first para table tennis world championships with exactly as many women as men (165 each) are under way in Pattaya, Thailand, and the doubles titles are already settled. Thailand won two, South Korea five and China three, while a match-up between Taiwan and China from last month's Asian Para Games was repeated with the same winner.",
    takeaways: [
      "**Equal field:** Pattaya 2026 is the first edition with full gender parity, 165 men and 165 women, per the [ITTF recap](https://newswav.com/article/first-world-champions-crowned-at-pattaya-2026-as-home-crowd-celebrates-two-A2611_XkNFSm).",
      "**Thai double:** Rungroj Thainiyom won men's doubles MD14 and mixed doubles XD14 at home.",
      "**Taiwan beats China again:** Lin Tzu-yu and Tian Shiau-wen won WD20 gold, 10-12, 11-9, 11-2, 13-11.",
      "**India's first:** Sonalben Patel reached the Class 3 women's semi-finals, guaranteeing India's first world championships medal.",
      "**Singles to finish:** the 20 singles titles are decided by Thursday 19 November.",
    ],
    sections: [
      {
        heading: "Thailand's home double and Korea's haul",
        image: {
          src: "/blog/asean-para-games-2017-doubles.webp",
          width: 1000,
          height: 666,
          alt: "Two players in red and yellow shirts at a table during a para table tennis doubles match, with the ball in play and opponents at the far end",
          caption: "A Class 9 team match at the 2017 ASEAN Para Games in Kuala Lumpur, Philippines against Myanmar. Archive photo, not from Pattaya.",
          credit: "Joey Razon for the Philippine News Agency, public domain",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Catalan-Gaela_table_tennis_vs_Myanmar_Class_9_KL_2017.jpg",
        },
        blocks: [
          "The host nation got its party early. Per the [ITTF's finals-day summary](https://newswav.com/article/first-world-champions-crowned-at-pattaya-2026-as-home-crowd-celebrates-two-A2611_XkNFSm), Rungroj Thainiyom and Chalermpong Punpoo won MD14 over France's Clement Berthier and Esteban Herrault 3-2 (11-8, 6-11, 15-13, 5-11, 11-5). Thainiyom then added the XD14 mixed title with Kanlaya Chaiwut-Kriabklang, beating Russia's Artem Iakovlev and Maliak Alieva 3-1.",
          "South Korea collected five titles and five silvers, with three finals all-Korean. Seo Su Yeon won WD5 with Yoon Jiyu and XD4 with Park Jin Cheol, beating her own WD5 partner in the final. In WD10, Jung Young A and Kang Oejeong came back from two games down to win 3-2.",
          "China took three: Huang Wenjuan and Liu Xiaowu won WD14 without dropping a game, Feng Panfeng and Gu Xiaodan won XD7 from two games down, and Peng Weinan and Xiong Guiyan won XD17 over Croatia's Borna Zohil and Mirjana Lucic.",
          "**Why it matters:** the world championships award ranking points toward qualification for the 2028 Los Angeles Paralympics, per [Focus Taiwan](https://focustaiwan.tw/sports/202611150008).",
        ],
      },
      {
        heading: "Taiwan's Lin and Tian beat China again",
        blocks: [
          "Taiwan's [Lin Tzu-yu and Tian Shiau-wen](https://focustaiwan.tw/sports/202611150008) lost the first game 10-12 to China's Hou Chunxiao and Xiong Guiyan, then won 11-9, 11-2 and 13-11 to take WD20 gold on Sunday 15 November. It was the same final as at the Aichi-Nagoya Asian Para Games last month, with the same result.",
          "Elsewhere on the finals day, Germany's Valentin Baus and Thomas Schmidberger won MD8 over Thailand's Wanchai Chaiwut and Yuttajak Glinbanchuen 3-1, Ukraine's Lev Kats and Ivan Mai won MD18 over Spain 3-2, and Brazil's Lucas Carvalhal and Joyce de Oliveira won XD10 3-0.",
        ],
      },
      {
        heading: "Singles: Didier, Devos and India's first medal",
        blocks: [
          "Singles started on Sunday afternoon, and the reigning Paralympic champions Kim Gi Tae (Class 11), Yan Shuo (Class 7), Najlah Al Dayyeni (Class 6) and Kim Young-Gun (Class 4) all won their openers.",
          "The headline of the week so far, going by the title of the [ITTF's report](https://www.ittf.com/2026/11/18/lucas-didier-ends-laurens-devoss-11-year-unbeaten-run-at-pattaya-2026/): France's Lucas Didier ended Belgian Laurens Devos's 11-year unbeaten run. I could not open the article, so I cannot give you the score or round.",
          "India has its first world championships medal. Per [The Bridge](https://thebridge.in/para-sports/ittf-world-para-cships-sonalben-patel-confirms-first-ever-medal-58406), Sonalben Patel beat Brazil's Thais Fraga Severo 3-0 (11-9, 11-4, 11-5) on 17 November to reach the Class 3 semi-final against Italy's Carlotta Ragazzini. A semi-final place guarantees at least bronze.",
          "I could not confirm any singles gold medallists before publishing; see the official [ITTF event page](https://www.ittf.com/tournament/3258/WorldParaChampionships_Pattaya2026) for results.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Doubles titles are won on serve and return, and on the first three balls. Work on your serve with the [serve library](/serves), learn how [spin](/spins) changes the return, run the [drills](/drills), test yourself in the [quiz](/quiz), and log your own matches in [Ping Pong & Table Tennis Log](/).",
        ],
      },
    ],
    sources: [
      { label: "ITTF finals-day summary via Newswav", url: "https://newswav.com/article/first-world-champions-crowned-at-pattaya-2026-as-home-crowd-celebrates-two-A2611_XkNFSm" },
      { label: "Focus Taiwan: Taiwan's Lin, Tian win World Para Table Tennis gold", url: "https://focustaiwan.tw/sports/202611150008" },
      { label: "The Bridge: Sonalben Patel confirms India's first-ever medal", url: "https://thebridge.in/para-sports/ittf-world-para-cships-sonalben-patel-confirms-first-ever-medal-58406" },
      { label: "ITTF: Lucas Didier ends Laurens Devos's 11-year unbeaten run (headline only, page not retrievable)", url: "https://www.ittf.com/2026/11/18/lucas-didier-ends-laurens-devoss-11-year-unbeaten-run-at-pattaya-2026/" },
      { label: "ITTF event page: World Para Championships Pattaya 2026", url: "https://www.ittf.com/tournament/3258/WorldParaChampionships_Pattaya2026" },
    ],
  },
  {
    slug: "fang-bo-wins-wtt-contender-istanbul-2026-kazakhstan-comeback-hashimoto",
    topic: "results",
    title: "Fang Bo Wins WTT Contender Istanbul 2026 for Kazakhstan After Five-Year Retirement",
    seoTitle: "Fang Bo Wins WTT Contender Istanbul 2026: Kazakhstan Comeback at 34",
    description:
      "Fang Bo, 34, wins WTT Contender Istanbul 2026 for Kazakhstan after a five-year retirement. Plus Hashimoto's title, Green and Hursey's mixed gold, and Muscat next.",
    published: "2026-11-17",
    readMinutes: 4,
    keywords: [
      "Fang Bo WTT Contender Istanbul 2026",
      "Fang Bo Kazakhstan",
      "WTT Contender Istanbul results",
      "Honoka Hashimoto Istanbul",
      "WTT Star Contender Muscat 2026",
      "Green Hursey mixed doubles",
      "table tennis news",
    ],
    hero: {
      src: "/blog/fang-bo-istanbul-hero.webp",
      width: 1200,
      height: 675,
      alt: "Fang Bo in a green and yellow China shirt holding his racket at the table with a crowd behind him",
      caption: "Fang Bo in an archive photo from the 2017 Asian Table Tennis Championships, not from Istanbul.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Fang_Bo_ATTC2017.jpeg",
    },
    intro:
      "A 34-year-old who spent the last few years as a livestream host just won a WTT Contender. Fang Bo, now playing for Kazakhstan, came back from a five-year retirement, entered Istanbul ranked 160th and left with the title.",
    takeaways: [
      "**Comeback title:** Fang Bo (Kazakhstan, No. 160) won the men's singles in Istanbul, beating Kang Dongsoo (No. 120) in the final.",
      "**Ranking jump:** the 400 points for first place should lift him to about No. 65.",
      "**Hashimoto wins:** top seed Honoka Hashimoto beat Joo Cheonhui 4-1 in the women's final.",
      "**British gold:** Connor Green and Anna Hursey won mixed doubles, beating Tikhonov and Panfilova 3-0.",
      "**Next up:** the WTT Star Contender in Muscat runs 16-21 November.",
    ],
    sections: [
      {
        heading: "Fang Bo turns back the clock in Istanbul",
        image: {
          src: "/blog/fang-bo-2016-serve.webp",
          width: 1000,
          height: 666,
          alt: "Fang Bo in an orange China shirt watching the ball he has tossed up for a serve",
          caption: "Fang Bo serving at the 2016 World Team Championships. Archive photo, not from Istanbul.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Fang_Bo_WTTC2016_2.jpeg",
        },
        blocks: [
          "According to [Butterfly's report](https://butterflyonline.com/istan-bo-fang-bo-is-back-on-top-in-turkey/), Fang Bo won his first three matches 3-0, against Mehdi Bouloussa (No. 70), Chen Junsong (No. 89) and Lubomir Jancarik (No. 49). In the semi-final he came back from a game down to beat Ricardo Walther (No. 143). In the final he \"easily\" beat Korea's Kang Dongsoo (No. 120); the report gives no score.",
          "The back story is the hook. A decade ago Fang Bo was a solid member of China's national team, and his peak came at the [2015 World Championships](https://en.wikipedia.org/wiki/2015_World_Table_Tennis_Championships), where Butterfly says he beat Xu Xin and Zhang Jike before losing to [Ma Long](https://en.wikipedia.org/wiki/Ma_Long_(table_tennis)) in the final. In recent years he was known in China as an announcer and livestream host.",
          "**Why it matters:** the 400 ranking points should move him from No. 160 to about No. 65, which could get him into bigger main draws. It is also a reminder that Contender fields are open to anyone with form and experience.",
        ],
      },
      {
        heading: "Hashimoto, Kihara/Hirano and the doubles",
        blocks: [
          "Top seed [Honoka Hashimoto](https://en.wikipedia.org/wiki/Honoka_Hashimoto) of Japan won the women's singles, dropping only three games across five wins, and beat Joo Cheonhui of Korea 4-1 in the final. In women's doubles, Miyuu Kihara and Miu Hirano beat Hashimoto and a partner named Nagasaki in the final.",
          "Russia's Nikita Artemenko and Maksim Grebnev, the top seeds, won the men's doubles. Artemenko was also the player who beat Tom Jarvis in the last 32; see [our earlier report](/blog/wtt-contender-istanbul-2026-jarvis-upset-artemenko-hursey-faces-hashimoto).",
        ],
      },
      {
        heading: "Green and Hursey win mixed doubles",
        blocks: [
          "England's Connor Green and Wales' Anna Hursey, the third seeds, won the mixed doubles title, beating Russia's Evgeny Tikhonov and Maria Panfilova 3-0 in the final, per [Table Tennis England](https://www.tabletennisengland.co.uk/news/). On the way they beat two Brazilian pairs and the second-seeded Korean team of Lim Yunoh and Joo Cheonhui in the semi-final.",
          "**Why it matters:** it is a bright end to the week for the pair after Green's qualifying exit and Jarvis's loss on earlier days.",
        ],
      },
      {
        heading: "What's next: Muscat Star Contender",
        blocks: [
          "The tour moves straight to the WTT Star Contender in Muscat, 16-21 November, with Darko Jorgic, Shunsuke Togami and Dang Qiu the top men's seeds, per Butterfly. The season finale, the WTT Finals in Hong Kong, follows in December: see [who has qualified](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha). Draws and results are on the official [WTT site](https://www.worldtabletennis.com); I could not retrieve Muscat results before publishing.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Fang Bo's run is a lesson in experience beating raw rankings. Log your own matches in [Ping Pong & Table Tennis Log](/), work on a reliable serve from the [serve library](/serves), learn how [spin](/spins) behaves, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Butterfly: Istan-Bo! Fang Bo is Back on Top in Turkey", url: "https://butterflyonline.com/istan-bo-fang-bo-is-back-on-top-in-turkey/" },
      { label: "Table Tennis England news", url: "https://www.tabletennisengland.co.uk/news/" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-contender-istanbul-2026-jarvis-upset-artemenko-hursey-faces-hashimoto",
    topic: "results",
    title: "WTT Contender Istanbul 2026: Jarvis Upset by Artemenko, Hursey Meets Hashimoto",
    seoTitle: "WTT Contender Istanbul 2026 Results: Jarvis Out, Hursey vs Hashimoto Next",
    description:
      "WTT Contender Istanbul 2026 results: 8th seed Tom Jarvis loses 3-2 to Artemenko after a match point, Anna Hursey beats Yeh Yi-Tian and now faces Honoka Hashimoto.",
    published: "2026-11-13",
    readMinutes: 3,
    keywords: [
      "WTT Contender Istanbul 2026 results",
      "Tom Jarvis Artemenko",
      "Anna Hursey Honoka Hashimoto",
      "Istanbul Contender table tennis",
      "WTT Contender results",
      "Wales table tennis",
      "table tennis news",
    ],
    hero: arenaImage,
    intro:
      "Eighth seed Tom Jarvis had a 2-1 lead and a match point against a player ranked 25 places below him in Istanbul, and still lost. On the same day Anna Hursey cruised past Yeh Yi-Tian and earned a date with the top seed.",
    takeaways: [
      "**Upset:** Tom Jarvis (No. 51, 8th seed) lost 3-2 to Nikita Artemenko (No. 76): 10-12, 11-9, 11-7, 10-12, 8-11 from Jarvis's side.",
      "**Match point saved:** Artemenko saved a match point and won the decider 11-8.",
      "**Hursey through:** Anna Hursey (No. 38) beat Yeh Yi-Tian 3-1 (11-6, 11-2, 7-11, 11-9) and plays first seed Honoka Hashimoto next.",
      "**Doubles:** Jarvis and Connor Green lost 3-0 in the round of 16; Green and Hursey won their mixed round-of-16 match 3-0.",
      "**Why Istanbul matters:** the city hosts the European Games next summer, so this event is an early look at the venue.",
    ],
    sections: [
      {
        heading: "Jarvis falls to Artemenko in five",
        blocks: [
          "Per [Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/wtt-contender-istanbul-2026/), Jarvis lost 3-2 to Nikita Artemenko in the last 32 (12-10, 9-11, 7-11, 12-10, 11-8 in Artemenko's favour). Jarvis led 2-1 in games, but Artemenko won the deciding game after saving a match point.",
          "**Why it matters:** it echoes Connor Green's qualifying exit, where another lead slipped away. At Contender level a ranking gap of 25 places is small, and the player who stays calm at 10-10 usually wins.",
        ],
      },
      {
        heading: "Hursey advances to a Hashimoto showdown",
        blocks: [
          "Wales' Anna Hursey beat Yeh Yi-Tian of Chinese Taipei 3-1 (11-6, 11-2, 7-11, 11-9). She now plays the first seed, Japan's Honoka Hashimoto, in the round of 16. Hashimoto heads a women's field with four top-20 players, per the [pre-event report](https://www.tabletennisengland.co.uk/news/2026/jarvis-seeded-as-trio-head-to-wtt-contender-istanbul/).",
          "**Why it matters:** Hursey is the 12th-ranked player in the event, so she is a live underdog against a world No. 14 and has little to lose.",
        ],
      },
      {
        heading: "Doubles: mixed pair still alive",
        blocks: [
          "Jarvis and Green lost their men's doubles round of 16 to Italy's Danilo Faso and Türkiye's Gorkem Ocal, 3-0 (12-10, 11-8, 11-8). Green and Hursey beat Brazil's Leonardo Iizuka and Laura Watanabe 3-0 (11-8, 11-5, 11-8) and meet Guilherme Teodoro and Giulia Takahashi of Brazil in Friday's quarter-finals.",
        ],
      },
      {
        heading: "Context and what to watch",
        blocks: [
          "The event runs 10-15 November and streams on the WTT YouTube channel. Istanbul also hosts the European Games next summer. For the bigger picture, read our [WTT Finals Hong Kong qualification list](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) and the [Frankfurt Champions report](/blog/wtt-champions-frankfurt-2026-harimoto-hayata-win-franziska-final), or our [earlier Istanbul preview](/blog/wtt-contender-istanbul-2026-jarvis-hursey-main-draw-qualifying-results). I could not retrieve further results beyond these; check the official [WTT site](https://www.worldtabletennis.com) for the full draw.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Jarvis's loss is a lesson in closing games. Log your own deciding games in [Ping Pong & Table Tennis Log](/), practise a reliable serve from the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Table Tennis England: WTT Contender Istanbul 2026", url: "https://www.tabletennisengland.co.uk/news/2026/wtt-contender-istanbul-2026/" },
      { label: "Table Tennis England: Jarvis seeded as trio head to Istanbul", url: "https://www.tabletennisengland.co.uk/news/2026/jarvis-seeded-as-trio-head-to-wtt-contender-istanbul/" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-contender-istanbul-2026-jarvis-hursey-main-draw-qualifying-results",
    topic: "results",
    title: "WTT Contender Istanbul 2026: Jarvis and Hursey Open Main Draw, Qualifying Results",
    seoTitle: "WTT Contender Istanbul 2026: Main Draw Starts, Jarvis, Hursey, Qualifying Results",
    description:
      "WTT Contender Istanbul 2026 (10-15 Nov): qualifying results, Tom Jarvis vs Artemenko, Anna Hursey vs Yeh Yi-Tian and the Thursday doubles. Plus what comes next.",
    published: "2026-11-12",
    readMinutes: 3,
    keywords: [
      "WTT Contender Istanbul 2026",
      "Istanbul Contender results",
      "Tom Jarvis table tennis",
      "Anna Hursey",
      "Connor Green",
      "WTT Contender qualifying",
      "table tennis news",
    ],
    hero: {
      src: "/blog/felix-lebrun.webp",
      width: 1200,
      height: 675,
      alt: "Felix Lebrun leaning over the table to play a forehand with the ball just leaving his paddle",
      caption: "Archive photo of Félix Lebrun at the 2022 European Championships in Munich, not from Istanbul.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
    },
    intro:
      "A week after Frankfurt's big names, the circuit moves to Türkiye. WTT Contender Istanbul runs 10-15 November, and the main draw gets going on Thursday with a seeded Welshman, a top-40 Welsh woman and a handful of qualifying upsets already in the books.",
    takeaways: [
      "**Event:** WTT Contender Istanbul, 10-15 November 2026, per the [ITTF calendar](https://www.ittf.com/2026-events-calendar).",
      "**Men's last 32:** Tom Jarvis (world No. 51, 8th seed) plays Nikita Artemenko (No. 76) on Thursday.",
      "**Women's last 32:** Anna Hursey (No. 38) plays Yeh Yi-Tian of Chinese Taipei (No. 49).",
      "**Qualifying:** unranked Ao Hualei of China beat Connor Green (No. 118) 3-1.",
      "**Next:** a Star Contender in Muscat on 16-21 November, then WTT Finals Hong Kong in December.",
    ],
    sections: [
      {
        heading: "Thursday's main draw matches",
        blocks: [
          "According to [Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/wtt-contender-istanbul-2026/), Wales' Tom Jarvis, seeded eighth, meets Nikita Artemenko in the last 32 at 9:20am UK time. Anna Hursey follows at 3:15pm UK time against Yeh Yi-Tian. Rankings quoted are world rankings at the time of the draw.",
          "**Why it matters:** Contenders are where players ranked outside the top 30 pick up the points that decide seeding at bigger events. A seed against a No. 76 is a match he is expected to win, which makes it a good one to watch for nerves.",
        ],
      },
      {
        heading: "Qualifying: Ao Hualei stops Green",
        image: batraInline,
        blocks: [
          "Connor Green (No. 118) had a first-round bye, then lost 3-1 to the unranked Ao Hualei: 11-7, 11-8, 8-11, 11-7. Green took the third game from 5-5, but led 4-1 in the fourth and still lost it, and Ao closed on his second match point.",
          "In the women's qualifying, Tianer Yu (No. 358) beat Kazakhstan's Sarvinoz Mirkadirova (No. 187) 3-1 (8-11, 11-5, 11-9, 11-7), then lost 3-1 to the USA's Jessica Reyes Lai (No. 164): 11-8, 4-11, 11-6, 11-8.",
          "**Why it matters:** an unranked player beating a No. 118 shows how deep qualifying is. A 4-1 lead in a game is not safe at this level.",
        ],
      },
      {
        heading: "Doubles also start Thursday",
        blocks: [
          "Green and Hursey, the third seeds in mixed doubles, play Leonardo Iizuka and Laura Watanabe of Brazil in the round of 16 at 7:35am UK time. In men's doubles, Green and Jarvis face Italy's Danilo Faso and Türkiye's Gorcem Okay at 11:05am.",
        ],
      },
      {
        heading: "What is next",
        blocks: [
          "Calendar listings place a Star Contender in Muscat on 16-21 November and [WTT Finals Hong Kong](/blog/wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha) on 9-13 December. Catch up on the last big event in our [Frankfurt report](/blog/wtt-champions-frankfurt-2026-harimoto-hayata-win-franziska-final). Check the official [WTT site](https://www.worldtabletennis.com) for draws; I could not find main-draw results yet.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Close games are decided by who keeps their routine at 5-5. Log your own matches in [Ping Pong & Table Tennis Log](/), study the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Table Tennis England: WTT Contender Istanbul 2026", url: "https://www.tabletennisengland.co.uk/news/2026/wtt-contender-istanbul-2026/" },
      { label: "ITTF 2026 events calendar", url: "https://www.ittf.com/2026-events-calendar" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-finals-hong-kong-2026-qualified-players-lebrun-harimoto-sun-yingsha",
    topic: "previews",
    title: "WTT Finals Hong Kong 2026: Who Has Qualified So Far (Dec 9-13)",
    seoTitle: "WTT Finals Hong Kong 2026 Qualified Players: Lebrun, Harimoto, Sun Yingsha",
    description:
      "WTT Finals Hong Kong 2026 runs 9-13 December at Kai Tak Arena. See who has qualified so far, including Lebrun, Harimoto, Sun Yingsha and Hayata, and who is chasing.",
    published: "2026-11-11",
    readMinutes: 4,
    keywords: [
      "WTT Finals Hong Kong 2026",
      "WTT Finals qualified players",
      "Felix Lebrun WTT Finals",
      "Tomokazu Harimoto defending champion",
      "Sun Yingsha Kuai Man Wang Yidi",
      "Kai Tak Arena table tennis",
      "table tennis news",
    ],
    hero: {
      src: "/blog/harimoto-serve-toss-2017.webp",
      width: 1200,
      height: 675,
      alt: "Young Tomokazu Harimoto in a blue shirt looks up at the ball after a high serve toss",
      caption: "Tomokazu Harimoto in practice at the 2017 German Open in Magdeburg. Archive photo, not from Hong Kong.",
      credit: "Peter Porai-Koshits, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_04.jpg",
    },
    intro:
      "The season finale is four weeks away. WTT Finals Hong Kong 2026 takes over the new Kai Tak Arena on 9-13 December with only 16 men, 16 women and 8 mixed doubles pairs. Some names are already locked in; others, like Wang Chuqin, still have work to do.",
    takeaways: [
      "**When and where:** 9-13 December 2026 at Kai Tak Arena, Kai Tak Sports Park, Hong Kong, per [Archyde](https://www.archyde.com/wtt-finals-hong-kong-2026-sets-dates-and-ticket-sales/). Some earlier listings said 8 December, so check the official [WTT site](https://www.worldtabletennis.com).",
      "**Field:** 16 men's singles players, 16 women's singles players and 8 mixed doubles pairs.",
      "**Men's names in:** Félix Lebrun, Sora Matsushima and defending champion Tomokazu Harimoto (as of mid-October).",
      "**Women's names in:** Sun Yingsha, Miwa Harimoto, Hina Hayata, Kuai Man, Wang Yidi and Satsuki Odo (as of mid-October).",
      "**Still chasing:** Wang Chuqin was 8th in the race in mid-October with five men's places still open.",
    ],
    sections: [
      {
        heading: "What the Finals are",
        blocks: [
          "The Finals close the WTT season. Singles places go to the highest-ranked players, 16 men and 16 women, according to [gmw.cn](https://m.gmw.cn/2026-10/13/content_1304574912.htm). The venue is the newly built Kai Tak Arena, and ticket sales opened on 20 October for members and 23 October for the public, per Archyde.",
          "**Why it matters:** a 16-player field with no soft first rounds means every match is against a top-level opponent.",
        ],
      },
      {
        heading: "Men: Lebrun, Matsushima and Harimoto are in",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "Both reports list [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun), [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) and [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) among the men already through. Harimoto is the defending Finals champion, and he has just won WTT Champions Frankfurt, covered in our [Frankfurt report](/blog/wtt-champions-frankfurt-2026-harimoto-hayata-win-franziska-final).",
          "[Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) was 8th in the race in mid-October, with five men's places still open. Those lists are a month old, so treat them as a snapshot, not the final field.",
        ],
      },
      {
        heading: "Women: six places filled",
        blocks: [
          "Archyde lists [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha), [Miwa Harimoto](https://en.wikipedia.org/wiki/Miwa_Harimoto), [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata), Kuai Man, Wang Yidi and [Satsuki Odo](https://en.wikipedia.org/wiki/Satsuki_Odo) as locked in. Sun and Kuai also played the women's final in Montpellier, where Sun won 4-1, per [People's Daily](https://en.people.cn/n3/2026/1102/c90000-20514624.html).",
        ],
      },
      {
        heading: "Mixed doubles and the home crowd",
        blocks: [
          "Lim Jonghoon and Shin Yubin are named as defending champions, and Hong Kong's Wong Chun Ting and Doo Hoi Kem as the local pair, according to gmw.cn. Neither source gives the full list of eight pairs.",
        ],
      },
      {
        heading: "Before then",
        blocks: [
          "Calendar listings put a Contender in Istanbul on 10-15 November and a Star Contender in Muscat on 16-21 November, last chances to collect ranking points. I could not find draws or results for Istanbul yet.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Players at this level win on third-ball attacks and serve variation. Log your own matches in [Ping Pong & Table Tennis Log](/), study the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Archyde: WTT Finals Hong Kong 2026 sets dates and ticket sales", url: "https://www.archyde.com/wtt-finals-hong-kong-2026-sets-dates-and-ticket-sales/" },
      { label: "gmw.cn: WTT Finals Hong Kong 2026 field", url: "https://m.gmw.cn/2026-10/13/content_1304574912.htm" },
      { label: "People's Daily: Montpellier finals report", url: "https://en.people.cn/n3/2026/1102/c90000-20514624.html" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-champions-frankfurt-2026-harimoto-hayata-win-franziska-final",
    topic: "results",
    title: "WTT Champions Frankfurt 2026: Harimoto, Hayata Win, Franziska Falls",
    seoTitle: "WTT Champions Frankfurt 2026 Results: Harimoto and Hayata Win Titles",
    description:
      "Tomokazu Harimoto beat Patrick Franziska 4-2 and Hina Hayata beat Satsuki Odo 4-2 to win WTT Champions Frankfurt 2026. Full semifinal results and what is next.",
    published: "2026-11-09",
    readMinutes: 4,
    keywords: [
      "WTT Champions Frankfurt 2026 results",
      "Tomokazu Harimoto Frankfurt",
      "Hina Hayata Satsuki Odo final",
      "Patrick Franziska final",
      "Sora Matsushima upset",
      "table tennis news",
      "WTT Finals Hong Kong 2026",
    ],
    hero: {
      src: "/blog/hayata-hina-hero.webp",
      width: 1200,
      height: 675,
      alt: "Japan's Hina Hayata in a green and black shirt leaning in to play a shot over the net",
      caption: "Japan's Hina Hayata in action. Archive photo from the 2017 Asian Championships in Wuxi, not from Frankfurt.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Hayata_Hina_ATTC2017_9.jpeg",
    },
    intro:
      "Japan swept the singles titles in Frankfurt on Sunday: Tomokazu Harimoto beat Germany's Patrick Franziska 4-2 in the men's final, and Hina Hayata beat her compatriot Satsuki Odo 4-2 in the women's. The story of the weekend, though, was the 34-year-old Franziska, who knocked out world No. 1 Sora Matsushima on the way to a home final.",
    takeaways: [
      "**Men's final:** Tomokazu Harimoto beat Patrick Franziska 4-2 on Sunday 8 November, per [Sportschau](https://www.sportschau.de/regional/hr/hr-wtt-frankfurt-2026-patrick-franziska-verpasst-tischtennis-coup-nur-knapp-100.html).",
      "**Women's final:** Hina Hayata beat Satsuki Odo 4-2, an all-Japanese final.",
      "**Upset:** Franziska beat top seed and defending champion Sora Matsushima 4-2 in the quarterfinals, then Shunsuke Togami 4-2 in the semifinals.",
      "**Close call:** Harimoto needed seven games, winning the last 11-8, to beat Lin Yun-Ju in the semifinals.",
      "**Next:** a calendar listing shows a Contender in Istanbul (10-15 November) and the WTT Finals in Hong Kong (8-13 December).",
    ],
    sections: [
      {
        heading: "Harimoto beats Franziska in the men's final",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "[Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) won the final 4-2. [Tabletennis Reference](https://tabletennis-reference.com/matches/detail/6402) lists the games as 2-11, 11-9, 11-13, 11-8, 11-4, 11-4 from Harimoto's side: Franziska took the first game 11-2, then Harimoto won the last three games without trouble.",
          "In the semifinals Harimoto edged [Lin Yun-Ju](https://en.wikipedia.org/wiki/Lin_Yun-ju) 4-3, taking the deciding game 11-8, according to [Real TT](https://real-tt.com/en/blog/tournaments/wtt-champions-frankfurt-2026/). **Why it matters:** two straight wins over seven-game opposition show Harimoto is peaking before the season-ending events.",
        ],
      },
      {
        heading: "Franziska's run: Matsushima, Togami, then a home final",
        blocks: [
          "[Patrick Franziska](https://en.wikipedia.org/wiki/Patrick_Franziska) beat Benedikt Duda 12-10 in a fifth game on Friday, according to [hessenschau](https://www.hessenschau.de/sport/mehr-sport/wtt-champions-in-frankfurt-winter-und-franziska-wahren-titelchancen-v1,wtt-freitag-100.html), then beat [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) 4-2 on Saturday and Shunsuke Togami 4-2 in the semifinals. Reaching the final earned him a prize of 20,000 dollars, per Sportschau. His coach Lars Hielscher said: \"Seitdem spielt er einfach grandios!\" (\"Since then he has simply been playing brilliantly\").",
          "**Why it matters:** a 34-year-old beating the world No. 1 and defending champion in a knockout shows how little rankings guarantee over a single best-of-seven.",
        ],
      },
      {
        heading: "Hayata wins an all-Japanese women's final",
        blocks: [
          "[Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata) beat [Satsuki Odo](https://en.wikipedia.org/wiki/Satsuki_Odo) 4-2. Tabletennis Reference lists the games as 12-10, 11-3, 6-11, 11-5, 8-11, 11-6 from Hayata's side. She reached the final by beating [Miwa Harimoto](https://en.wikipedia.org/wiki/Miwa_Harimoto) 4-1, while Odo beat Germany's Sabine Winter 4-1.",
          "Hayata had said earlier this month she would give it her all in Frankfurt and then take a proper break, so this is a fitting finish to her season. Winter, the last German woman standing, went out in the semifinals.",
        ],
      },
      {
        heading: "What is next",
        blocks: [
          "According to a calendar listing, a Contender in Istanbul runs 10-15 November, a Star Contender in Muscat 16-21 November and the WTT Finals in Hong Kong 8-13 December. Check the official [WTT site](https://www.worldtabletennis.com) before planning, as dates can change. Earlier: our [Montpellier results](/blog/jang-woojin-wins-wtt-champions-montpellier-2026-sun-yingsha-kuai-man-final).",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Franziska won a 13-11 game and Hayata won a 12-10 opener: deuce games decide finals. Track yours in [Ping Pong & Table Tennis Log](/), copy pro serves from the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Sportschau: Franziska misses the table tennis coup in the Frankfurt final", url: "https://www.sportschau.de/regional/hr/hr-wtt-frankfurt-2026-patrick-franziska-verpasst-tischtennis-coup-nur-knapp-100.html" },
      { label: "Real TT: WTT Champions Frankfurt 2026 results and champions", url: "https://real-tt.com/en/blog/tournaments/wtt-champions-frankfurt-2026/" },
      { label: "Tabletennis Reference: WTT Champions Frankfurt 2026", url: "https://tabletennis-reference.com/matches/detail/6402" },
      { label: "hessenschau: Winter und Franziska wahren Titelchancen", url: "https://www.hessenschau.de/sport/mehr-sport/wtt-champions-in-frankfurt-winter-und-franziska-wahren-titelchancen-v1,wtt-freitag-100.html" },
      { label: "World Table Tennis", url: "https://www.worldtabletennis.com" },
    ],
  },
  {
    slug: "wtt-champions-frankfurt-2026-wang-yidi-out-kallberg-upset-ovtcharov-wins",
    topic: "results",
    title: "WTT Champions Frankfurt 2026: Wang Yidi Out, Kallberg Upset, Ovtcharov Wins",
    seoTitle: "WTT Champions Frankfurt 2026 Results: Wang Yidi, Kallberg Out",
    description:
      "WTT Champions Frankfurt 2026 day 2: Wang Yidi loses to Han Ying, Lim Jong-hoon stuns Kallberg, Ovtcharov beats Assar 3-1 and Wang Chuqin meets Wen Ruibo.",
    published: "2026-11-06",
    readMinutes: 4,
    keywords: [
      "WTT Champions Frankfurt 2026 results",
      "Wang Yidi Han Ying",
      "Lim Jong-hoon Anton Kallberg",
      "Dimitrij Ovtcharov Omar Assar",
      "Wang Chuqin Wen Ruibo",
      "table tennis news",
      "WTT Champions Frankfurt",
    ],
    hero: {
      src: "/blog/ovtcharov-frankfurt.webp",
      width: 1200,
      height: 675,
      alt: "Germany's Dimitrij Ovtcharov in a black, red and gold shirt clenching his fist after winning a point",
      caption: "Germany's Dimitrij Ovtcharov, who beat Omar Assar 3-1 in Frankfurt. Archive photo from the 2022 European Championships in Munich, not from Frankfurt.",
      credit: "Sandro Halank, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Dimitrij_Ovtcharov_(GER)_2022.jpg",
    },
    intro:
      "The home crowd in Frankfurt got a new favourite on Wednesday: Germany's Han Ying beat China's third-seeded Wang Yidi in straight games. Elsewhere a comeback from two games down ended Sweden's Anton Kallberg's run, and Dimitrij Ovtcharov won his opener at home.",
    takeaways: [
      "**Upset:** Han Ying (Germany, world No. 16) beat Wang Yidi 11-8, 12-10, 11-4 in the women's first round, per [People's Daily](http://en.people.cn/n3/2026/1105/c90000-20516101.html).",
      "**Comeback:** Lim Jong-hoon of Korea came back from two games down to beat Anton Kallberg in five.",
      "**Home win:** Dimitrij Ovtcharov beat Egypt's Omar Assar 3-1.",
      "**Next up:** Wen Ruibo (world No. 14) beat An Jae-hyun 11-5, 11-6, 11-3 and now meets compatriot Wang Chuqin in the round of 16.",
      "**Germany's women:** Annett Kaufmann, Sabine Winter and Nina Mittelham also reached the round of 16.",
    ],
    sections: [
      {
        heading: "Han Ying shocks Wang Yidi",
        blocks: [
          "[Han Ying](https://en.wikipedia.org/wiki/Han_Ying) won 11-8, 12-10, 11-4 against the third seed, and the close second game was the turning point. Why it matters: a straight 32-player knockout leaves no group stage to recover in, and China's women lose one of their strongest names before the round of 16.",
          "Three more Germans, Kaufmann, Winter and Mittelham, are through too, so the home crowd has plenty to cheer in the women's draw.",
        ],
      },
      {
        heading: "Kallberg falls, Ovtcharov survives",
        blocks: [
          "[Anton Kallberg](https://en.wikipedia.org/wiki/Anton_Kallberg) was two games up and lost in five to Korea's Lim Jong-hoon. It is a reminder that a two-game lead means little in a knockout.",
          "[Dimitrij Ovtcharov](https://en.wikipedia.org/wiki/Dimitrij_Ovtcharov) beat Omar Assar 3-1 in front of his home crowd. He advances to the round of 16.",
        ],
      },
      {
        heading: "Day one recap and Wang Chuqin v Wen Ruibo",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "On Tuesday, per [PingSunday](https://pingsunday.com/wtt-champions-frankfurt-2026-results-3-november/) and Infinity Sport, [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) beat Anders Lind 11-7, 14-12, 11-9 and [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) beat Vladimir Sidorenko 11-6, 11-8, 11-7 in about 20 minutes. Dang Qiu edged Elias Ranefur 3-2, and Sora Matsushima beat Joao Geraldo in straight games. In the women's draw Joo Cheonhui beat Adriana Diaz and Bernadette Szocs beat Peng Yu-Han.",
          "The round of 16 pairs Wang Chuqin with Wen Ruibo, an all-Chinese clash. I could not find the result before publishing, so check the official [WTT site](https://www.worldtabletennis.com) for the latest. The final is on Sunday 8 November.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Han Ying won the close second game 12-10. Track your own deuce games and comebacks in [Ping Pong & Table Tennis Log](/), copy pro serves from the [serve library](/serves), see how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz). Earlier: our [Frankfurt draw preview](/blog/wtt-champions-frankfurt-2026-draw-wang-chuqin-matsushima-harimoto-ovtcharov).",
        ],
      },
    ],
    sources: [
      { label: "People's Daily: China's Wen advances, Wang exits at WTT Champions Frankfurt", url: "http://en.people.cn/n3/2026/1105/c90000-20516101.html" },
      { label: "PingSunday: WTT Champions Frankfurt 2026 results, 3 November", url: "https://pingsunday.com/wtt-champions-frankfurt-2026-results-3-november/" },
      { label: "Infinity Sport: Revenge galore in Frankfurt", url: "https://www.infinitysport.asia/news/revenge-galore-in-frankfurt/" },
    ],
  },
  {
    slug: "wtt-champions-frankfurt-2026-draw-wang-chuqin-matsushima-harimoto-ovtcharov",
    topic: "previews",
    title: "WTT Champions Frankfurt 2026 Draw: Wang Chuqin, Matsushima, Harimoto and Germany's Stars",
    seoTitle: "WTT Champions Frankfurt 2026 Draw, Seeds and Matches to Watch",
    description:
      "WTT Champions Frankfurt 2026 starts 3 November: Matsushima top seed, Wang Chuqin opens against Anders Lind, Liang Jingkun meets Calderano. Draw and matches to watch.",
    published: "2026-11-03",
    readMinutes: 4,
    keywords: [
      "WTT Champions Frankfurt 2026",
      "WTT Champions Frankfurt draw",
      "Wang Chuqin Anders Lind",
      "Sora Matsushima top seed",
      "Dimitrij Ovtcharov Frankfurt",
      "table tennis news",
      "WTT Champions Germany schedule",
    ],
    hero: {
      src: "/blog/ovtcharov-frankfurt.webp",
      width: 1200,
      height: 675,
      alt: "Germany's Dimitrij Ovtcharov in a black, red and gold shirt clenching his fist after winning a point",
      caption: "Germany's Dimitrij Ovtcharov, one of five German men in the Frankfurt draw. Archive photo from the 2022 European Championships in Munich, not from Frankfurt.",
      credit: "Sandro Halank, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Dimitrij_Ovtcharov_(GER)_2022.jpg",
    },
    intro:
      "One week after Montpellier ended, the circuit has already moved on. WTT Champions Frankfurt opens today, 3 November, with a 500,000 dollar prize pool, 32 players per singles draw and a first-round clash between Liang Jingkun and Hugo Calderano. Wang Chuqin, fresh from sitting out Montpellier, starts against Anders Lind.",
    takeaways: [
      "**Dates and venue:** 3-8 November 2026 in Frankfurt am Main, 500,000 US dollars in prize money, per [German Wikipedia](https://de.wikipedia.org/wiki/WTT_Champions_Frankfurt_2026).",
      "**Seeds:** Sora Matsushima is top seed and Tomokazu Harimoto second, with Wang Chuqin fourth, according to [PingSunday's draw report](https://pingsunday.com/wtt-champions-frankfurt-2026-draw-wang-chuqin-anders-lind/).",
      "**Round-of-32 headliners:** Wang Chuqin v Anders Lind, Liang Jingkun v Hugo Calderano, Truls Möregårdh v Oh Junsung.",
      "**Home crowd:** Germany has five players in each draw, including Patrick Franziska, Dimitrij Ovtcharov and Dang Qiu among the men.",
      "**Unconfirmed:** a fan forum says Sun Yingsha withdrew and Natalia Bajor replaced her. Check the official draw before relying on it.",
    ],
    sections: [
      {
        heading: "The men's draw: Matsushima leads, Wang Chuqin returns",
        blocks: [
          "Both singles draws are straight 32-player knockouts, so there is no group stage to hide in. [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) is the top seed and [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) is second, with [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) fourth. Wang opens against Sweden's Anders Lind in the round of 32 on 3 November at 13:45 CET, per PingSunday.",
          "Harimoto's section includes Vladimir Sidorenko. Why it matters: a straight knockout means one bad day ends your week, as Harimoto learned in Montpellier when [Simon Gauzy knocked him out](/blog/simon-gauzy-beats-tomokazu-harimoto-wtt-champions-montpellier-2026).",
        ],
      },
      {
        heading: "Matches to watch in round one",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "[Liang Jingkun](https://en.wikipedia.org/wiki/Liang_Jingkun) against [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) is the pick of the round: a Chinese veteran against the Brazilian who reached the Montpellier semifinal. Truls Möregårdh, who has been in form, faces Korea's Oh Junsung.",
          "The women's draw is also stacked. Japan's Miwa Harimoto and Hina Hayata and China's Chen Xingtong and Wang Yidi are all listed, per German Wikipedia, and Honoka Sato opens against compatriot Satsuki Odo. Draws change, so confirm on the official [WTT site](https://www.worldtabletennis.com).",
        ],
      },
      {
        heading: "Germany at home",
        blocks: [
          "Five Germans in each draw. The men are [Patrick Franziska](https://en.wikipedia.org/wiki/Patrick_Franziska), Benedikt Duda, Wim Verdonschot, Dang Qiu and [Dimitrij Ovtcharov](https://en.wikipedia.org/wiki/Dimitrij_Ovtcharov). The women are Han Ying, Sabine Winter, Josephina Neumann, Annett Kaufmann and Nina Mittelham. Franziska reached the Montpellier final, losing 4-3, so he arrives with momentum and a crowd behind him. France also sends Simon Gauzy, Thibault Poret, Flavien Coton, Jia Nan Yuan and Prithika Pavade.",
        ],
      },
      {
        heading: "What comes next and how to follow along",
        blocks: [
          "After Frankfurt the calendar lists a Contender in Istanbul (10-15 November), a Star Contender in Muscat (16-21 November) and WTT Finals Hong Kong in December, per the [Goal.com schedule](https://www.goal.com/en-za/news/watch-stream-world-table-tennis-series/blt785781aba1cff83d). Matches stream on the WTT YouTube channel.",
        ],
      },
      {
        heading: "Turn the watching into practice",
        blocks: [
          "Knockout tables reward players who start fast. Log your own matches and opening-game results in [Ping Pong & Table Tennis Log](/), copy a pro serve from the [serve library](/serves), learn how [spin](/spins) changes the ball, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "PingSunday: WTT Champions Frankfurt 2026 draw", url: "https://pingsunday.com/wtt-champions-frankfurt-2026-draw-wang-chuqin-anders-lind/" },
      { label: "Wikipedia (DE): WTT Champions Frankfurt 2026", url: "https://de.wikipedia.org/wiki/WTT_Champions_Frankfurt_2026" },
      { label: "Tennis2Table: WTT Champions Frankfurt 2026", url: "https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-frankfurt-2026.html" },
      { label: "Goal.com: WTT 2026 schedule", url: "https://www.goal.com/en-za/news/watch-stream-world-table-tennis-series/blt785781aba1cff83d" },
      { label: "Table Tennis Daily forum: Frankfurt 2026 thread", url: "https://www.tabletennisdaily.com/forum/topics/wtt-champions-frankfurt-2026-november-3-8.39968/page-2#post-594353" },
    ],
  },
  {
    slug: "jang-woojin-wins-wtt-champions-montpellier-2026-sun-yingsha-kuai-man-final",
    topic: "results",
    title: "Jang Woojin Wins WTT Champions Montpellier 2026, Sun Yingsha Beats Kuai Man",
    seoTitle: "WTT Champions Montpellier 2026 Results: Jang Woojin and Sun Yingsha Win Titles",
    description:
      "Jang Woojin edged Patrick Franziska 4-3 and Sun Yingsha beat Kuai Man 4-1 to win WTT Champions Montpellier 2026. Full knockout results and what comes next.",
    published: "2026-11-02",
    readMinutes: 4,
    keywords: [
      "WTT Champions Montpellier 2026 results",
      "Jang Woojin WTT Champions",
      "Sun Yingsha Kuai Man final",
      "Patrick Franziska final",
      "table tennis news",
      "WTT Champions Frankfurt 2026",
      "WTT Finals Hong Kong 2026",
    ],
    hero: {
      src: "/blog/jang-woo-jin-montpellier.webp",
      width: 1200,
      height: 675,
      alt: "Jang Woo-jin of South Korea in a green and purple shirt stretching over the net to reach a short ball",
      caption: "Jang Woo-jin, archive photo from the 2017 Asian Table Tennis Championships, not from Montpellier.",
      credit: "Xiaoyu Tang, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Jang_Woo-jin_ATTC2017_1.jpeg",
    },
    intro:
      "The French crowd came for the Lebrun brothers and went home with a Korean champion. Jang Woojin, the world No. 10, edged Patrick Franziska 4-3 in the men's final of WTT Champions Montpellier, while Sun Yingsha beat Kuai Man 4-1 in an all-Chinese women's final.",
    takeaways: [
      "**Jang Woojin (KOR) beat Patrick Franziska (GER) 4-3** in the men's final, per [Tennis2Table](https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html) and [Wikipedia](https://en.wikipedia.org/wiki/Jang_Woo-jin).",
      "**Sun Yingsha beat Kuai Man 4-1** for the women's title, after edging Wang Yidi 4-3 in the semifinal.",
      "**Both men's semifinals went the distance:** Jang beat Hugo Calderano 4-3 and Franziska beat Truls Möregårdh 4-3.",
      "**Next up:** a WTT Champions event in Germany (3-8 November), then a Contender in Istanbul and a Star Contender in Muscat, per the [Goal.com schedule](https://www.goal.com/en-za/news/watch-stream-world-table-tennis-series/blt785781aba1cff83d).",
    ],
    sections: [
      {
        heading: "Jang Woojin outlasts Franziska in seven games",
        blocks: [
          "[Jang Woo-jin](https://en.wikipedia.org/wiki/Jang_Woo-jin) is 31 and ranked 10th, his career high being 8th. He knocked out China's Liang Jingkun 4-1 in the quarterfinal, edged Brazil's [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano) 4-3 in the semifinal, then won the final 4-3 against [Patrick Franziska](https://en.wikipedia.org/wiki/Patrick_Franziska). He had also beaten France's Flavien Coton in round one (see our [Alexis Lebrun report](/blog/alexis-lebrun-loses-franziska-four-match-points-wtt-champions-montpellier-2026)).",
          "Franziska had his own run: he beat Zhou Qihao 4-3 in the quarterfinal and Möregårdh 4-3 in the semifinal, the same man who had beaten Alexis Lebrun earlier in the week. Three straight seven-game wins, then one loss at the last step. Why it matters: with Wang Chuqin out injured and both Lebruns beaten, the men's title went to a Korean veteran and not to a Chinese or French favourite.",
        ],
      },
      {
        heading: "Sun Yingsha takes the women's title",
        blocks: [
          "The women's draw ended with three Chinese players in the semifinals. Sun Yingsha edged Hina Hayata of Japan 4-3 in the quarterfinal and Wang Yidi 4-3 in the semifinal. Kuai Man beat Chen Yi 4-2 to reach the final, where Sun won 4-1, per [Tennis2Table](https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html) and [Wikipedia](https://en.wikipedia.org/wiki/Sun_Yingsha). Sun is ranked No. 2 as of 12 October.",
          "Why it matters: two of her wins here needed a seventh game, a sign of how tight the women's elite is. Japan's Miwa Harimoto and Hitomi Sato were also in the quarterfinals, but no Japanese player reached the last four.",
        ],
      },
      {
        heading: "What is next on the calendar",
        blocks: [
          "There is no rest. The Goal.com listing shows a WTT Champions event in Germany from 3 to 8 November (a separate listing places it in Frankfurt), a Contender in Istanbul on 10-15 November and a Star Contender in Muscat on 16-21 November, with WTT Finals Hong Kong closing the season on 8-13 December. Check the official [WTT site](https://www.worldtabletennis.com) for draws.",
        ],
      },
      {
        heading: "Learn from the final",
        blocks: [
          "Three of the four semifinal results were 4-3. Matches that close are won on serve and third-ball attack. Log your own deciding games in [Ping Pong & Table Tennis Log](/), practise variations in the [serve library](/serves), see how [spin](/spins) works, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Tennis2Table: WTT Champions Montpellier 2026", url: "https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html" },
      { label: "Wikipedia: Jang Woo-jin", url: "https://en.wikipedia.org/wiki/Jang_Woo-jin" },
      { label: "Wikipedia: Sun Yingsha", url: "https://en.wikipedia.org/wiki/Sun_Yingsha" },
      { label: "Goal.com: WTT 2026 schedule", url: "https://www.goal.com/en-za/news/watch-stream-world-table-tennis-series/blt785781aba1cff83d" },
      { label: "FFTT: Suivre le WTT Champions de Montpellier 2026", url: "https://www.fftt.com/actualites/wtt/suivre-le-wtt-champions-de-montpellier-2026/" },
    ],
  },
  {
    slug: "alexis-lebrun-loses-franziska-four-match-points-wtt-champions-montpellier-2026",
    topic: "results",
    title: "Alexis Lebrun Loses to Franziska From 2-0 Up at WTT Champions Montpellier",
    seoTitle: "Alexis Lebrun Out of WTT Champions Montpellier 2026: 3-2 Loss to Franziska",
    description:
      "Alexis Lebrun led Patrick Franziska 2-0 and held match points but lost 11-9, 11-4, 12-14, 7-11, 9-11 in Montpellier. Plus Friday's Félix Lebrun and Gauzy matches.",
    published: "2026-10-30",
    readMinutes: 4,
    keywords: [
      "Alexis Lebrun Patrick Franziska",
      "WTT Champions Montpellier 2026",
      "Felix Lebrun Zhou Qihao",
      "Simon Gauzy Liang Jingkun",
      "table tennis results today",
      "WTT Champions Montpellier schedule",
      "French table tennis news",
    ],
    hero: {
      src: "/blog/patrick-franziska-2023.webp",
      width: 1200,
      height: 675,
      alt: "Patrick Franziska in a blue shirt leans over the table to play a forehand",
      caption: "Patrick Franziska at the 2023 German national championships. Archive photo, not from Montpellier.",
      credit: "Stefan Brending (2eight), CC BY-SA 3.0 DE",
      creditUrl: "https://commons.wikimedia.org/wiki/File:2023_DM_Tischtennis_-_Patrick_Franziska_-_by_2eight_-_9SC3376.jpg",
    },
    intro:
      "Two games up, match points in hand, a home crowd roaring: Alexis Lebrun had Patrick Franziska where he wanted him in Montpellier, and still lost 3-2. \"I had match points. It's hard,\" the world No. 8 said afterwards. Friday brings the next French test, with his brother Félix and Simon Gauzy both in the round of 16.",
    takeaways: [
      "**Franziska beat Alexis Lebrun 3-2** (9-11, 4-11, 14-12, 11-7, 11-9 from Franziska's side) in the first round of WTT Champions Montpellier, per the [Olympics.com results page](https://www.olympics.com/fr/infos/wtt-champions-montpellier-2026-resultats-programme-score-matchs-tennis-de-table) as relayed by [Dico du Sport](https://dicodusport.fr/blog/le-programme-et-les-resultats-en-direct-du-wtt-champions-montpellier-2026/).",
      "**Flavien Coton also blew a 2-0 lead**, losing 11-5, 11-9, 9-11, 6-11, 9-11 to South Korea's Jang Woojin.",
      "**Friday 30 October:** Simon Gauzy plays China's Liang Jingkun, and Félix Lebrun plays Zhou Qihao (20:15), per the [city of Montpellier](https://encommun.montpellier.fr/articles/2026-10-29-wtt-champions-2026-des-hauts-et-des-bas-pour-les-pongistes-francais) and the [FFTT](https://www.fftt.com/actualites/wtt/suivre-le-wtt-champions-de-montpellier-2026/).",
      "**Wang Chuqin withdrew injured** on 23 October and An Jaehyun took his place in the draw, per [Tennis2Table](https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html).",
    ],
    sections: [
      {
        heading: "How Alexis Lebrun let it slip",
        blocks: [
          "The scoreline reads like a thriller. Lebrun took the first two games 11-9 and 11-4, then Patrick Franziska won the third 14-12, the fourth 11-7 and the decider 11-9. Per the French reports, Lebrun had match points in that tight third game and could not convert them. The ranking gap was small too: Lebrun is world No. 8 and Franziska No. 12.",
          "Why it matters: Alexis reached the semifinals here last year and was drawn on course for a brother-versus-brother quarterfinal (see our [draw report](/blog/wtt-champions-montpellier-2026-draw-lebrun-brothers-wang-chuqin-out)). That now cannot happen, and the French hopes in the men's draw rest on Félix and Gauzy.",
        ],
      },
      {
        heading: "Coton and Poret: close, then out",
        image: {
          src: "/blog/alexis-lebrun-return.webp",
          width: 1000,
          height: 666,
          alt: "Alexis Lebrun in a red France shirt crouching to receive a serve, with the ball just above the table",
          caption: "Alexis Lebrun receiving serve. Archive photo from the 2022 European Championships in Munich, not from Montpellier.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9641.jpg",
        },
        blocks: [
          "Flavien Coton, ranked 23rd, led Jang Woojin 2-0 and 9-5 in the decider according to Tennis2Table, then lost 9-11 in the fifth. Thibault Poret was beaten 3-0 (8-11, 6-11, 8-11) by Sweden's Truls Möregårdh.",
          "Why it matters: five-game matches turn on a handful of points. Both French players led and lost, a reminder that closing a match out is its own skill.",
        ],
      },
      {
        heading: "Friday: Félix Lebrun and Gauzy carry France",
        image: { ...lebrunInline, caption: "Félix Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo, not from Montpellier." },
        blocks: [
          "Félix Lebrun, the Montpellier-area favourite and newly crowned European champion, beat Anders Lind 11-8, 11-3, 11-3 in his opener and now faces Zhou Qihao, ranked 13th, in the round of 16. Simon Gauzy, ranked 30th, stunned Tomokazu Harimoto 15-13, 11-7, 11-6 (full story in our [Gauzy report](/blog/simon-gauzy-beats-tomokazu-harimoto-wtt-champions-montpellier-2026)) and meets Liang Jingkun.",
          "We could not find results for these Friday matches at the time of writing, so check the official [WTT site](https://www.worldtabletennis.com) for scores. The finals are on Sunday 1 November (women 17:30, men 18:30), per the schedule.",
        ],
      },
      {
        heading: "Turn the heartbreak into practice",
        blocks: [
          "Leading 2-0 and losing is a mental game as much as a technical one. Track your own five-game matches and decider records in [Ping Pong & Table Tennis Log](/), sharpen your closing serves in the [serve library](/serves), study how [spin](/spins) changes tight points, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Dico du Sport: Montpellier 2026 schedule and live results", url: "https://dicodusport.fr/blog/le-programme-et-les-resultats-en-direct-du-wtt-champions-montpellier-2026/" },
      { label: "Ville de Montpellier: des hauts et des bas pour les pongistes français", url: "https://encommun.montpellier.fr/articles/2026-10-29-wtt-champions-2026-des-hauts-et-des-bas-pour-les-pongistes-francais" },
      { label: "Tennis2Table: WTT Champions Montpellier 2026", url: "https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html" },
      { label: "FFTT: Suivre le WTT Champions de Montpellier 2026", url: "https://www.fftt.com/actualites/wtt/suivre-le-wtt-champions-de-montpellier-2026/" },
    ],
  },
  {
    slug: "simon-gauzy-beats-tomokazu-harimoto-wtt-champions-montpellier-2026",
    topic: "results",
    title: "Simon Gauzy Beats Tomokazu Harimoto at WTT Champions Montpellier 2026",
    seoTitle: "Gauzy Beats Harimoto 3-0 at WTT Champions Montpellier 2026",
    description:
      "Simon Gauzy stunned world No. 3 Tomokazu Harimoto 3-0 (15-13, 11-7, 11-6) in Montpellier, while Alexis Lebrun and Flavien Coton went out. Results and what's next.",
    published: "2026-10-29",
    readMinutes: 4,
    keywords: [
      "Simon Gauzy Tomokazu Harimoto",
      "WTT Champions Montpellier 2026 results",
      "Alexis Lebrun Montpellier",
      "Felix Lebrun Zhou Qihao",
      "Flavien Coton Jang Woojin",
      "table tennis news today",
      "French table tennis",
    ],
    hero: {
      src: "/blog/simon-gauzy-2016.webp",
      width: 1200,
      height: 675,
      alt: "Simon Gauzy in a dark red France shirt watches the ball behind the net",
      caption: "Simon Gauzy at the 2016 World Team Championships in Kuala Lumpur. Archive photo, not from Montpellier.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Simon_Gauzy_(FRA)_2016.jpeg",
    },
    intro:
      "\"First time I've beaten him, and it's in front of you!\" Simon Gauzy said after he took down Tomokazu Harimoto, the world No. 3 and newly crowned Asian champion, 3-0 on Wednesday night in Montpellier. The French crowd got its upset, but it was a mixed day for the home team: Alexis Lebrun and Flavien Coton both lost.",
    takeaways: [
      "**Simon Gauzy beat Tomokazu Harimoto 15-13, 11-7, 11-6** in his opening match at WTT Champions Montpellier on 28 October, per [Tennis2Table](https://tennis2table.com/tennis-de-table/wtt-champions-montpellier-simon-gauzy-fait-tomber-harimoto.html).",
      "**Gauzy's next opponent** is Liang Jingkun or Wen Ruibo, according to [FFL](https://fflose.com/la-deroute-inexplicable-de-simon-gauzy-au-wtt-champions-de-montpellier/).",
      "**Alexis Lebrun is out.** Reports say he lost to Patrick Franziska despite holding four match points; we could not confirm the game scores.",
      "**Flavien Coton lost to Korea's Jang Woojin** in a close match, and in the women's draw Hitomi Sato and Sabine Winter advanced.",
    ],
    sections: [
      {
        heading: "Gauzy wins the match of his career against Harimoto",
        image: { ...harimotoImage, caption: "Tomokazu Harimoto serving, in an archive photo from 2017. Not from Montpellier." },
        blocks: [
          "The first game decided it. Gauzy took it 15-13, then ran away with 11-7 and 11-6, ending a long losing run against [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto). \"I told myself that if I could do it, maybe it would be here,\" he said, per Tennis2Table.",
          "Why it matters: Harimoto came to France as the Asian singles champion after a five-game final win over Li Tianyang (see our [Tashkent recap](/blog/asian-table-tennis-championships-2026-singles-chen-yi-tomokazu-harimoto-montpellier-day-one)). Losing in straight games in his first match is a rough reset, and it opens the top half of the draw for a home favourite.",
        ],
      },
      {
        heading: "A tough night for the other French hopes",
        blocks: [
          "Alexis Lebrun's match against Germany's Patrick Franziska was the evening headliner. FFL reports he lost despite having four match points, but the two reports we found disagree on the game scores, so we are not printing any. Flavien Coton went five games with South Korea's Jang Woojin before losing.",
          "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) is still alive: he beat Anders Lind 11-8, 11-3, 11-3 on Tuesday and was scheduled to play China's Zhou Qihao at 20:15 on Wednesday. We did not find that result yet, so check the official [WTT site](https://www.worldtabletennis.com) for the score. Read how the bracket was drawn in our [draw report](/blog/wtt-champions-montpellier-2026-draw-lebrun-brothers-wang-chuqin-out).",
        ],
      },
      {
        heading: "Women's draw: Sato and Winter through",
        image: { ...lebrunInline, caption: "Félix Lebrun at the 2022 European Championships in Munich. Archive photo, not from Montpellier." },
        blocks: [
          "In the women's first round, Japan's Hitomi Sato beat France's Prithika Pavade 10-12, 6-11, 14-12, 1-11 (that listing shows a four-game score, so we quote it as published), and Germany's Sabine Winter beat Jia Nan Yuan 4-11, 11-5, 4-11, 9-11. Camille Lutz had already lost 3-0 to Sun Yingsha on Tuesday.",
          "Why it matters: France has far fewer women left than men, so Winter, a finalist here last year, is a name to watch. Finals are on Sunday 1 November (women 17:30, men 18:30 local, per the schedule).",
        ],
      },
      {
        heading: "Turn the viewing into practice",
        blocks: [
          "Gauzy won the tight first game 15-13, and that is where matches are won. Log your own deuce games in [Ping Pong & Table Tennis Log](/), learn a new serve from the [serve library](/serves), see how [spin](/spins) changes the bounce, work the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Tennis2Table: Simon Gauzy bat Harimoto 3-0", url: "https://tennis2table.com/tennis-de-table/wtt-champions-montpellier-simon-gauzy-fait-tomber-harimoto.html" },
      { label: "FFL: Gauzy at WTT Champions Montpellier", url: "https://fflose.com/la-deroute-inexplicable-de-simon-gauzy-au-wtt-champions-de-montpellier/" },
      { label: "Dico du Sport: Montpellier 2026 schedule and results", url: "https://dicodusport.fr/blog/le-programme-et-les-resultats-en-direct-du-wtt-champions-montpellier-2026/" },
      { label: "Equipe-France.fr: Félix Lebrun shines, Poret and Lutz out", url: "https://www.equipe-france.fr/tennis-de-table/wtt-champions-montpellier-2026-felix-lebrun-brille-poret-et-lutz-elimines" },
    ],
  },
  {
    slug: "asian-table-tennis-championships-2026-singles-chen-yi-tomokazu-harimoto-montpellier-day-one",
    topic: "results",
    title: "Asian Championships 2026: Chen Yi and Tomokazu Harimoto Win Singles Gold",
    seoTitle: "Asian Championships 2026 Singles: Chen Yi, Tomokazu Harimoto Win Gold",
    description:
      "Chen Yi beat Miwa Harimoto 3-0 and Tomokazu Harimoto edged Li Tianyang 3-2 in Tashkent. China won 4 titles to Japan's 3. Plus Montpellier opening-day matches to watch.",
    published: "2026-10-27",
    readMinutes: 4,
    keywords: [
      "Asian Table Tennis Championships 2026 results",
      "Chen Yi women's singles champion",
      "Tomokazu Harimoto Asian champion",
      "Tashkent table tennis",
      "WTT Champions Montpellier day one",
      "Felix Lebrun Anders Lind",
      "table tennis news today",
    ],
    hero: {
      src: "/blog/harimoto-magdeburg-2017.webp",
      width: 1200,
      height: 675,
      alt: "Young Tomokazu Harimoto in a blue shirt reaches wide for a forehand",
      caption: "Tomokazu Harimoto at the 2017 German Open in Magdeburg. Archive photo, not from Tashkent.",
      credit: "Peter Porai-Koshits, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_06.jpg",
    },
    intro:
      "Tomokazu Harimoto needed five games to beat Li Tianyang for the Asian title, while China's Chen Yi, 22, swept Miwa Harimoto in the women's final. The Tashkent finals ended on Sunday with China on four titles and Japan on three. Now the spotlight moves to Montpellier, where play started today.",
    takeaways: [
      "**Tomokazu Harimoto won men's singles,** beating China's Li Tianyang 3-2 in the final, per [Butterfly Online](https://butterflyonline.com/china-wins-4-japan-wins-3-at-asian-championships/).",
      "**Chen Yi, 22, won women's singles** with an 11-5, 11-8, 11-6 final win over Japan's Miwa Harimoto, after sweeping teammate Wang Yidi in the semifinals ([UNI](https://www.uniindia.com/sports/sports-tt-asian-championships-chen-harimoto/225525)).",
      "**Medal-event tally: China 4, Japan 3.** China took men's team, men's doubles and women's doubles (Kuai Man / Wang Yidi) plus the women's singles; Japan took women's team, mixed doubles (Miwa Harimoto / Sora Matsushima) and men's singles.",
      "**WTT Champions Montpellier is under way** (27 October to 1 November). Félix Lebrun plays Anders Lind at 18:30 tonight and Truls Möregårdh meets Thibault Poret at 20:50, per the [published schedule](https://dicodusport.fr/blog/le-programme-et-les-resultats-en-direct-du-wtt-champions-montpellier-2026/).",
    ],
    sections: [
      {
        heading: "Tomokazu Harimoto edges Li Tianyang in five games",
        image: { ...harimotoImage, caption: "Tomokazu Harimoto serving, in an archive photo from 2017. Not from Tashkent." },
        blocks: [
          "[Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) took the Asian men's singles crown with a 3-2 win over Li Tianyang, according to Butterfly Online's wrap-up. The sources we read did not give the game scores, so we will not guess them.",
          "Why it matters: China won the men's team final 3-0 over Korea for a fourth straight title, so a Japanese singles champion is a real dent in the usual script. Harimoto arrives in Montpellier as world No. 3, per [Écho des Tribunes](https://echo-des-tribunes.com/herault-tribune/articles/wtt-champions-montpellier-les-freres-lebrun-fixes-sur-leurs-adversaires-un-tirage-releve-pour-les-francais), and plays Simon Gauzy tomorrow.",
        ],
      },
      {
        heading: "Chen Yi powers past Miwa Harimoto",
        blocks: [
          "In the women's final Chen Yi won 11-5, 11-8, 11-6 against Miwa Harimoto. Earlier she had swept Wang Yidi, her own teammate, in the semifinals, according to UNI. Japan still had a great week: the women's team beat China 3-2 in the team final (see our [team recap](/blog/asian-table-tennis-championships-2026-tashkent-results-japan-women-china-men-korea)), and Miwa Harimoto and Sora Matsushima won mixed doubles.",
          "China's other titles came in the men's and women's doubles, the latter through Kuai Man and Wang Yidi. Final scores for the doubles were not in the reports we saw.",
        ],
      },
      {
        heading: "Montpellier opening days: matches to circle",
        blocks: [
          "Today (Tuesday 27 October), French qualifier Camille Lutz meets China's Sun Yingsha at 13:10, [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) plays Denmark's Anders Lind at 18:30, and Thibault Poret takes on defending champion Truls Möregårdh at 20:50. Wednesday brings Alexis Lebrun against Patrick Franziska (20:15), Gauzy against Harimoto (19:05), Prithika Pavade against Hitomi Sato (18:30) and Jia Nan Yuan against Sabine Winter (20:50).",
          "We do not have results yet, so check the official [WTT site](https://www.worldtabletennis.com) for live scores. Our [draw report](/blog/wtt-champions-montpellier-2026-draw-lebrun-brothers-wang-chuqin-out) explains the bracket, including the possible Lebrun-versus-Lebrun quarterfinal. Finals are on Sunday 1 November.",
        ],
      },
      {
        heading: "Turn the viewing into practice",
        blocks: [
          "A five-game final is a lesson in staying calm at 2-2. Track your own deciding games in [Ping Pong & Table Tennis Log](/), steal a serve from the [serve library](/serves), learn how [spin](/spins) changes the bounce, run the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "UNI: Chen, Harimoto crowned in singles at Asian Championships", url: "https://www.uniindia.com/sports/sports-tt-asian-championships-chen-harimoto/225525" },
      { label: "Butterfly Online: China Wins 4, Japan Wins 3 at Asian Championships", url: "https://butterflyonline.com/china-wins-4-japan-wins-3-at-asian-championships/" },
      { label: "Écho des Tribunes: Montpellier draw", url: "https://echo-des-tribunes.com/herault-tribune/articles/wtt-champions-montpellier-les-freres-lebrun-fixes-sur-leurs-adversaires-un-tirage-releve-pour-les-francais" },
      { label: "Dico du Sport: Montpellier 2026 schedule", url: "https://dicodusport.fr/blog/le-programme-et-les-resultats-en-direct-du-wtt-champions-montpellier-2026/" },
    ],
  },
  {
    slug: "wtt-champions-montpellier-2026-draw-lebrun-brothers-wang-chuqin-out",
    topic: "previews",
    title: "WTT Champions Montpellier 2026 Draw: Lebrun Brothers on Collision Course, Wang Chuqin Out",
    seoTitle: "WTT Champions Montpellier 2026 Draw: Lebrun Brothers, Wang Chuqin Out",
    description:
      "Montpellier draw is out: Alexis and Félix Lebrun could meet in the quarterfinals, Wang Chuqin has withdrawn injured, and Matsushima and Wang Manyu lead the field from 27 October.",
    published: "2026-10-26",
    readMinutes: 4,
    keywords: [
      "WTT Champions Montpellier 2026 draw",
      "Lebrun brothers quarterfinal",
      "Wang Chuqin withdraws",
      "Felix Lebrun Montpellier",
      "Sora Matsushima Montpellier",
      "Wang Manyu Montpellier",
      "table tennis news today",
    ],
    hero: {
      src: "/blog/alexis-lebrun-euros.webp",
      width: 1200,
      height: 675,
      alt: "Alexis Lebrun in a red France shirt and glasses leaning over the net to receive a serve",
      caption: "Alexis Lebrun, who could meet his brother in the quarterfinals. Archive photo from the 2022 European Championships in Munich, not from Montpellier.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9513.jpg",
    },
    intro:
      "The draw for WTT Champions Montpellier was made on Sunday, and France got a spicy one: Alexis and Félix Lebrun are on course for a brother-versus-brother quarterfinal. The bigger blow landed two days earlier, when Wang Chuqin pulled out injured. Play starts tomorrow, 27 October.",
    takeaways: [
      "**The draw took place Sunday 25 October** at the Sud de France Arena, and the Lebrun brothers could meet in the quarterfinals, a one-in-four chance according to [Titres Presse](https://www.titrespresse.com/26495292603/wtt-champions-montpellier).",
      "**Wang Chuqin has withdrawn with an injury** (announced 23 October), per [tennis2table](https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html). He is the reigning world champion.",
      "**Sora Matsushima arrives as world No. 1** after winning China Smash; Félix Lebrun is No. 2 and Alexis Lebrun No. 8.",
      "**Wang Manyu is women's No. 1** and defending champion Wang Yidi is No. 4, with Hitomi Sato and Sabine Winter also in the field.",
      "**The event runs 27 October to 1 November,** with finals on Sunday 1 November.",
    ],
    sections: [
      {
        heading: "Lebrun vs Lebrun? The draw sets up a family quarterfinal",
        image: { ...lebrunInline, caption: "Félix Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo, not from Montpellier." },
        blocks: [
          "Both [Félix](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) and [Alexis Lebrun](https://en.wikipedia.org/wiki/Alexis_Lebrun) landed in the same quarter of the 32-player knockout draw, which means they would meet in the quarterfinals if both win their opening matches. [Titres Presse](https://www.titrespresse.com/26495292603/wtt-champions-montpellier) quotes the odds as roughly one in four. We could not see the first-round opponents in the sources we read, so check the official WTT bracket for those.",
          "Félix is the local favourite, world No. 2 and fresh from the European title in Ljubljana (see our [Europeans recap](/blog/felix-lebrun-european-champion-2026-abraamian-qualifier-gold-ljubljana)). Alexis is world No. 8 and was a semifinalist here last year, per [Presse Agence](https://presseagence.fr/montpellier-tennis-de-table-un-plateau-de-rois-pour-le-wtt-champions-2026/).",
        ],
      },
      {
        heading: "Wang Chuqin is out: who benefits?",
        blocks: [
          "Our [preview](/blog/wtt-champions-montpellier-2026-preview-lebrun-wang-manyu-rankings) warned the entry list could change, and it did. [tennis2table](https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html) reports that Wang Chuqin withdrew injured on 23 October and was replaced in the men's draw by South Korea's An Jaehyun. Titres Presse calls Wang Félix Lebrun's \"bête noire\", so France's home favourite loses a feared opponent. Defending champion [Truls Möregård](https://en.wikipedia.org/wiki/Truls_M%C3%B6reg%C3%A5rdh) remains in the field.",
          "Wang was also absent from China Smash, which Matsushima won. If you want the full context on who is where, our [rankings post](/blog/table-tennis-world-rankings-wang-manyu-no-1-asian-championships-montpellier-preview) has the list.",
        ],
      },
      {
        heading: "Matsushima, Wang Manyu and the rest of the field",
        image: { ...wangManyuImage, caption: "Wang Manyu in action, in an archive photo from 2016. Not from Montpellier." },
        blocks: [
          "[Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), 19, is world No. 1 and was runner-up in Montpellier last year. On the women's side [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) has been No. 1 since 12 October after beating Hitomi Sato in the China Smash final. Wang Yidi (No. 4) defends her title, Sato is No. 8, and Germany's Sabine Winter (No. 9) was a finalist last year.",
          "French women are in the mix too: Prithika Pavade, Europeans bronze medallist, and Jia Nan Yuan (No. 33). Matches are shown in France on L'Équipe, per the [City of Montpellier](https://encommun.montpellier.fr/articles/2026-10-24-wtt-2026-le-retour-des-meilleurs-pongistes-mondiaux-montpellier).",
        ],
      },
      {
        heading: "Asian Championships: the team story still echoes",
        blocks: [
          "Last week's Asian Championships in Tashkent ended the team events with China taking the men's title and Japan beating China 3-2 in the women's final; our [full recap](/blog/asian-table-tennis-championships-2026-tashkent-results-japan-women-china-men-korea) has the scores. We could not find confirmed singles results at the time of writing, so we are not reporting them.",
        ],
      },
      {
        heading: "Turn the viewing into practice",
        blocks: [
          "Brothers who know each other's game inside out make a great study: watch how they handle serve and receive, then copy one pattern. Log your own matches in [Ping Pong & Table Tennis Log](/), learn new serves from the [serve library](/serves), see how [spin](/spins) changes the bounce, work through the [drills](/drills) and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Titres Presse: WTT Champions Montpellier draw", url: "https://www.titrespresse.com/26495292603/wtt-champions-montpellier" },
      { label: "tennis2table: WTT Champions Montpellier 2026", url: "https://tennis2table.com/actualite/internationale/wtt-world-table-tennis/wtt-champions-montpellier-2026-2.html" },
      { label: "Presse Agence: WTT Champions 2026 Montpellier", url: "https://presseagence.fr/montpellier-tennis-de-table-un-plateau-de-rois-pour-le-wtt-champions-2026/" },
      { label: "City of Montpellier: WTT 2026", url: "https://encommun.montpellier.fr/articles/2026-10-24-wtt-2026-le-retour-des-meilleurs-pongistes-mondiaux-montpellier" },
    ],
  },
  {
    slug: "asian-table-tennis-championships-2026-tashkent-results-japan-women-china-men-korea",
    topic: "results",
    title: "Asian Table Tennis Championships 2026: Japan Stun China, Korea's B-Team Shocks Harimoto",
    seoTitle: "Asian Table Tennis Championships 2026 Results: Japan Beat China, Korea Silver",
    description:
      "Asian Championships 2026 Tashkent results: Japan beat China 3-2 for the women's team title, China won men's gold 3-0 over a Korean B-team that beat Harimoto.",
    published: "2026-10-23",
    readMinutes: 5,
    keywords: [
      "Asian Table Tennis Championships 2026",
      "Asian Championships Tashkent results",
      "Japan women China table tennis final",
      "Honoka Hashimoto",
      "Kang Dong-soo Harimoto",
      "ITTF-ATTU Asian Championships",
      "China men's team title 2026",
      "table tennis news today",
    ],
    hero: {
      src: "/blog/hayata-hina-hero.webp",
      width: 1200,
      height: 675,
      alt: "Japan's Hina Hayata in a green and black shirt leaning in to play a shot over the net at an Asian Championships",
      caption: "Japan's Hina Hayata in action. Archive photo from the 2017 Asian Championships in Wuxi, not from Tashkent.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Hayata_Hina_ATTC2017_9.jpeg",
    },
    intro:
      "China have won the Asian men's team title four years running, but the headline from Tashkent is on the other side of the draw: Japan came from 2-1 down to beat China 3-2 in the women's final. And before the men's final, a Korean B-team led by a player ranked 158th knocked out Tomokazu Harimoto and world No. 1 Sora Matsushima's Japan.",
    takeaways: [
      "**Japan beat China 3-2 in the women's team final** at the ITTF-ATTU Asian Championships in Tashkent, with Honoka Hashimoto winning the decisive fifth match 3-1 over Wang Yidi.",
      "**China won the men's team final 3-0 against South Korea** for a fourth straight title (2023, 2024, 2025, 2026), without Wang Chuqin, Sun Yingsha or Wang Manyu.",
      "**Korea's B-team stunned Japan 3-1 in the men's semifinal**: Kang Dong-soo (ranked 158th) beat Hiroto Shinozuka 3-0 and then Harimoto 3-1 in the decider.",
      "**Park Gyu-hyun beat world No. 1 Sora Matsushima 3-0** in that same semifinal; Korea were without Jang Woo-jin and Im Jong-hoon, who played the Asian Games.",
      "**Singles finals are on Sunday 25 October,** and WTT Champions Montpellier starts on 27 October.",
    ],
    sections: [
      {
        heading: "Japan beat China in a women's final for the ages",
        image: {
          src: "/blog/hayata-hina-celebrate.webp",
          width: 700,
          height: 1050,
          alt: "Hina Hayata clenching her fist and shouting between points",
          caption: "Hina Hayata celebrating a point. Archive photo from the 2017 Asian Championships, not from Tashkent.",
          credit: "XIAOYU TANG, CC BY-SA 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Hayata_Hina_ATTC2017_26.jpeg",
        },
        blocks: [
          "Both semifinals ended 3-0, then the final went the distance, according to [IANS](https://ianslive.in/china-retains-mens-team-crown-japan-takes-womens-title-at-table-tennis-asian-cships--20261022233022). [Honoka Hashimoto](https://en.wikipedia.org/wiki/Honoka_Hashimoto) opened with a 3-0 win over Chen Yi, but Wang Yidi beat [Miwa Harimoto](https://en.wikipedia.org/wiki/Miwa_Harimoto) 3-2 and Kuai Man beat [Hina Hayata](https://en.wikipedia.org/wiki/Hina_Hayata) 3-0 to put China 2-1 up.",
          "Japan then won the last two matches: Harimoto beat Chen Yi 3-0, and Hashimoto closed the title with a 3-1 win over Wang Yidi.",
          "**Why it matters:** China's women are still the benchmark, and they lost with a lineup that did not include Sun Yingsha or Wang Manyu. Even so, Japan's depth, with three different winners across five matches, is exactly the sort of team result that rewrites the pecking order ahead of the 2028 Olympics.",
        ],
      },
      {
        heading: "China's youth team wins men's gold, but Korea steal the story",
        blocks: [
          "China beat South Korea 3-0 in the men's final on 22 October, per IANS: Zhou Qihao beat Kang Dong-soo 3-1, [Lin Shidong](https://en.wikipedia.org/wiki/Lin_Shidong) beat Park Gyu-hyun 3-0 and Xiang Peng beat Park Gang-hyun 3-1. It is China's fourth consecutive Asian men's team title, won without Wang Chuqin.",
          "The games were closer than the scoreline, according to the [Seoul Economic Daily](https://en.sedaily.com/sports/2026/10/23/koreas-backup-table-tennis-squad-reaches-asian-final-falls): Kang lost the first match 8-11, 5-11, 11-9, 9-11, and Park Gang-hyun, the highest-ranked Korean at 46th, took the third game 11-9 before losing the fourth 7-11.",
          "**Why it matters:** this is a squad Korea sent without Jang Woo-jin and Im Jong-hoon, and it still reached its first Asian team final in five years. For a sport where rankings are treated as destiny, a final built around players ranked 158th, 80th and 46th is a good sign for Korea's next generation.",
        ],
      },
      {
        heading: "The upset: Kang Dong-soo beats Harimoto",
        image: {
          src: "/blog/harimoto-tomokazu.webp",
          width: 1000,
          height: 666,
          alt: "Young Tomokazu Harimoto crouching over the table about to serve during a practice session",
          caption: "Tomokazu Harimoto serving, in an archive photo from 2017.",
          credit: "Peter Porai-Koshits, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:ITTF_World_Tour_2017_German_Open_Harimoto_Tomokazu_02.jpg",
        },
        blocks: [
          "The men's semifinal was the shock of the week. As [SBS](https://news.sbs.co.kr/english/article.do?news_id=N1008810681) reports, Kang beat world No. 20 Shinozuka 3-0, Harimoto (No. 3) beat Park Gang-hyun 3-0, and Park Gyu-hyun beat [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), the world No. 1, 3-0. That left [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) against Kang in the decider, and Kang won it 3-1 to send Korea to the final.",
          "**Why it matters:** team formats punish any lineup that relies on one star. Japan won only one of four matches despite fielding two of the world's top three, a reminder that a hot underdog, a settled game plan and a decisive fourth match can beat rankings.",
        ],
      },
      {
        heading: "What's next and how to use it",
        blocks: [
          "The Asian Championships continue with singles and mixed doubles; the singles finals are on Sunday 25 October, per the [ITTF event page](https://www.ittf.com/tournament/3474/ITTF%20Attu%20Asian%20championships%202026/). Then the circuit moves to [WTT Champions Montpellier](/blog/wtt-champions-montpellier-2026-preview-lebrun-wang-manyu-rankings), 27 October to 1 November.",
          "Team finals are decided by who handles pressure, not who has the fanciest backhand. Log your own matches in [Ping Pong & Table Tennis Log](/) to see how you do in deciders, sharpen your first three balls with the [serve library](/serves), study [spin](/spins), run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "IANS: China retains men's team crown, Japan takes women's title at Asian Championships", url: "https://ianslive.in/china-retains-mens-team-crown-japan-takes-womens-title-at-table-tennis-asian-cships--20261022233022" },
      { label: "SBS: S. Korea beats Japan to reach Asian Championships men's team final", url: "https://news.sbs.co.kr/english/article.do?news_id=N1008810681" },
      { label: "Seoul Economic Daily: Korea's backup squad reaches Asian final, falls to China", url: "https://en.sedaily.com/sports/2026/10/23/koreas-backup-table-tennis-squad-reaches-asian-final-falls" },
      { label: "ITTF-ATTU Asian Championships Tashkent 2026", url: "https://www.ittf.com/tournament/3474/ITTF%20Attu%20Asian%20championships%202026/" },
    ],
  },
  {
    slug: "chris-tam-wtt-managing-director-africa-championships-tangier-2026",
    topic: "news",
    title: "Chris Tam Named WTT Managing Director + Africa Championships 2026 Tangier",
    seoTitle: "Chris Tam WTT Managing Director, Africa Championships Tangier 2026",
    description:
      "Chris Tam is the new WTT managing director after Steve Dainton left. Plus the 2026 Africa Championships in Tangier (to 25 Oct) and the Parkinson's worlds in Shanghai.",
    published: "2026-10-22",
    readMinutes: 4,
    keywords: [
      "Chris Tam WTT managing director",
      "World Table Tennis new boss",
      "Steve Dainton WTT",
      "ITTF Africa Championships 2026",
      "Tangier table tennis 2026",
      "World Parkinson's Table Tennis Championships",
      "2027 World Championships Astana qualification",
      "table tennis news today",
    ],
    hero: {
      src: "/blog/ibrahim-hamadtou-hero.webp",
      width: 1200,
      height: 675,
      alt: "Egyptian para table tennis player Ibrahim Hamadtou holding the racket in his mouth, eyes on a ball flying towards the table",
      caption: "Egypt's Ibrahim Hamadtou playing with the racket in his mouth. Archive photo from 2015, not from Tangier.",
      credit: "Gaël Marziou, CC BY 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Ibrahim_Hamadtou.jpg",
    },
    intro:
      "While the big names pack their bags for Montpellier, the sport's power structure quietly changed this week: World Table Tennis has a new managing director, and he is an accountant, not a former player. Meanwhile Africa is crowning its continental champions in Tangier, and Shanghai is hosting the world championships for players with Parkinson's and Alzheimer's.",
    takeaways: [
      "**Chris Tam is the new managing director of World Table Tennis (WTT)**, announced on 19 October 2026, replacing Steve Dainton, who left table tennis on 1 May.",
      "**Tam stays ITTF chief operations officer** and is backed by Bart Vermoesen and Tristan Lavier as executive directors; the WTT board also added an independent member.",
      "**The ITTF Africa Championships run 18-25 October in Tangier,** Morocco's first time hosting since 2016, with Egypt the favourites and the event doubling as qualification for the 2027 World Championships in Astana.",
      "**Nigeria is missing from the team events** because it skipped the Western Region qualifier in Conakry.",
      "**Over 200 players from 33 countries and territories** are in Shanghai for the World Table Tennis for Health Festival, the first held in Asia.",
    ],
    sections: [
      {
        heading: "Chris Tam takes the wheel at WTT",
        blocks: [
          "According to [Sportcal](https://www.sportcal.com/?p=154346), the ITTF has promoted Chris Tam to managing director of WTT, the body that runs the commercial side of the sport and the tour you watch every week. A Singaporean chartered accountant, Tam joined the ITTF in 2024 as director of operations, became chief operations officer in January 2026 and has been WTT's acting COO since May. He keeps the ITTF COO role.",
          "He succeeds Steve Dainton, who became WTT CEO in January and ended his 21 years in table tennis on 1 May, staying on as an adviser while a successor was found. ITTF president and WTT board chair Petra Sörling said Tam \"has led WTT's operations through a strong 2026 season with rigour, and he has the board's full confidence.\"",
          "**Why it matters:** WTT decides calendars, prize money and broadcast deals. Sportcal also notes the ITTF recently signed an eight-year marketing rights deal with Infront, which becomes WTT's lead agency for commercial development. Expect continuity rather than a shake-up, but the next big tour decisions will carry Tam's name. The ITTF's own [news page](https://www.ittf.com/news/) lists the announcement dated 19 October.",
        ],
      },
      {
        heading: "Africa Championships 2026: Tangier hosts the continent",
        image: {
          src: "/blog/ibrahim-hamadtou.webp",
          width: 800,
          height: 1121,
          alt: "Ibrahim Hamadtou leaning towards the table with the racket gripped in his teeth while the ball arrives",
          caption: "Ibrahim Hamadtou, the Egyptian para player known for his mouth-held racket. Archive photo from 2015, not from the Africa Championships.",
          credit: "Gaël Marziou, CC BY 2.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:Ibrahim_Hamadtou.jpg",
        },
        blocks: [
          "The ITTF Africa Championships started on Sunday 18 October in Tangier and run through 25 October, reports [ThisDay](https://www.thisdaylive.com/2026/10/18/tangier-sets-stage-for-continental-table-tennis-showdown/). Men's and women's team events, doubles, mixed doubles and singles are all on the programme, hosted by the Royal Moroccan Table Tennis Federation. It is Morocco's first time hosting since Agadir in 2016.",
          "Defending champions Egypt are the favourites, with Algeria, Tunisia, Morocco and Madagascar expected to push them. Nigeria will not play the team events after missing the Western Region tournament in Conakry, though Mathew Kuti and Sultan Agunbiade received singles wildcards, per [Guardian Nigeria](https://guardian.ng/?p=2907335). We could not find results yet, so check the ITTF Africa pages for scores.",
          "**Why it matters:** the championships also feed qualification for the 2027 ITTF World Championships in Astana, Kazakhstan, the first Worlds in Central Asia. Egyptian table tennis has a proud history, including para star [Ibrahim Hamadtou](https://en.wikipedia.org/wiki/Ibrahim_Hamadtou), pictured here in an archive photo.",
        ],
      },
      {
        heading: "Shanghai: table tennis as medicine",
        blocks: [
          "The World Table Tennis for Health Festival opened on 20 October at the Fok Yingdong Sports Centre, Shanghai Jiao Tong University, according to [Sport and Dev](https://sportanddev.org/latest/news/2026-world-table-tennis-health-festival-opens-shanghai). It is the first time the festival has been held in Asia. More than 200 players living with Parkinson's or Alzheimer's from 33 countries and territories compete in the World Parkinson's and World Alzheimer's Table Tennis Championships, with live streams on the ITTF Foundation YouTube channel from 21 to 25 October.",
          "After the event the tables will be donated to eight local organisations, including hospitals, fitness centres and sports bureaus. Sörling said: \"Here, table tennis brings people together across borders and backgrounds.\"",
          "**Why it matters:** the sport's fast hand-eye demands and social side are exactly why it is used in health programmes. It is a reminder that a rally is a good workout at any level.",
        ],
      },
      {
        heading: "Next up, and how to use it",
        blocks: [
          "The next headline event is [WTT Champions Montpellier](/blog/wtt-champions-montpellier-2026-preview-lebrun-wang-manyu-rankings) from 27 October to 1 November. Whether you follow the pros or play at the club, track your own progress: log matches in [Ping Pong & Table Tennis Log](/), pick up new serves in the [serve library](/serves), learn how [spin](/spins) works, run the [drills](/drills) and test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Sportcal: Chris Tam promoted to WTT managing director (19 Oct 2026)", url: "https://www.sportcal.com/?p=154346" },
      { label: "ITTF news", url: "https://www.ittf.com/news/" },
      { label: "ThisDay: Tangier sets stage for continental table tennis showdown", url: "https://www.thisdaylive.com/2026/10/18/tangier-sets-stage-for-continental-table-tennis-showdown/" },
      { label: "Guardian Nigeria: Kuti, Agunbiade, Coker get wildcards for Tangier 2026", url: "https://guardian.ng/?p=2907335" },
      { label: "Sport and Dev: 2026 World Table Tennis for Health Festival opens in Shanghai", url: "https://sportanddev.org/latest/news/2026-world-table-tennis-health-festival-opens-shanghai" },
    ],
  },
  {
    slug: "wtt-champions-montpellier-2026-preview-lebrun-wang-manyu-rankings",
    topic: "previews",
    title: "WTT Champions Montpellier 2026 Preview: Lebrun Brothers, No. 1 Rankings, Schedule",
    seoTitle: "WTT Champions Montpellier 2026 Preview: Dates, Lebruns, Rankings",
    description:
      "WTT Champions Montpellier runs 27 Oct-1 Nov 2026 with 32 players per draw. Dates, finals times, French entrants, world No. 1s Matsushima and Wang Manyu, and what to watch.",
    published: "2026-10-20",
    readMinutes: 4,
    keywords: [
      "WTT Champions Montpellier 2026",
      "Montpellier table tennis schedule",
      "Felix Lebrun Montpellier",
      "Wang Manyu world number 1",
      "Sora Matsushima world number 1",
      "table tennis rankings October 2026",
      "WTT Champions 2026 how to watch",
      "table tennis news today",
    ],
    hero: { ...lebrunHero, caption: "Félix Lebrun in action. Archive photo from the 2022 European Championships in Munich, not from Montpellier." },
    intro:
      "A week after Ljubljana, the table tennis circus moves to the south of France. WTT Champions Montpellier starts on 27 October with only the top 32 players in each singles draw, and the two Lebrun brothers get to play it at home as European champion and world No. 2.",
    takeaways: [
      "**WTT Champions Montpellier runs 27 October to 1 November 2026** at the Sud de France Arena in Pérols, with men's and women's singles.",
      "**Finals day is Sunday 1 November:** semifinals at 11:00 and the singles finals at 17:30 local time, per [Olympics.com](https://www.olympics.com/fr/infos/wtt-champions-montpellier-2026-programme-calendrier-dates-heures-sessions-felix-lebrun-alexis-lebrun).",
      "**France's entrants:** Alexis and Félix Lebrun, Flavien Coton and Thibault Poret in the men's draw; Jia Nan Yuan and Prithika Pavade among the women.",
      "**Sora Matsushima is men's world No. 1 and Wang Manyu is women's No. 1** after China Smash, with Félix Lebrun second in the men's list.",
      "**Check the final entry lists:** Chinese stars have withdrawn from this event in recent years, so the field can change late.",
    ],
    sections: [
      {
        heading: "What WTT Champions Montpellier is, and when to watch",
        blocks: [
          "WTT Champions is the elite tier of the [World Table Tennis](https://www.worldtabletennis.com/) circuit. Montpellier brings together the 32 best men and 32 best women in the world, and the schedule listed by [Olympics.com](https://www.olympics.com/fr/infos/wtt-champions-montpellier-2026-programme-calendrier-dates-heures-sessions-felix-lebrun-alexis-lebrun) puts the semifinals at 11:00 and the singles finals at 17:30 on Sunday 1 November. The venue is the Sud de France Arena in Pérols, just outside Montpellier, according to the [Équipe de France](https://www.equipe-france.fr/tennis-de-table/wtt-champions-montpellier-2026) page.",
          "Only singles are played, which keeps the draw tight: there are no easy rounds, and a seed can lose on day one. If you care about upsets, the opening round is where to look.",
        ],
      },
      {
        heading: "The home angle: Lebrun, Lebrun and a European gold",
        image: { ...lebrunInline, caption: "Félix Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo, not from Montpellier." },
        blocks: [
          "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) arrives as European champion after coming back from 2-3 down to beat Anton Källberg 4-3 in Ljubljana, with the seventh game won 11-1 (see our [Europeans recap](/blog/felix-lebrun-european-champion-2026-abraamian-qualifier-gold-ljubljana)). [Alexis Lebrun](https://en.wikipedia.org/wiki/Alexis_Lebrun) is also in the field, along with Flavien Coton and Thibault Poret.",
          "On the women's side France is represented by Jia Nan Yuan and Prithika Pavade, who took Europeans bronze last week. Expect the arena to be loud whenever a French player is on court.",
        ],
      },
      {
        heading: "The rankings picture: two No. 1s to watch",
        image: {
          ...wangManyuImage,
          caption: "Wang Manyu in action, in an archive photo from 2016. Not from Montpellier.",
        },
        blocks: [
          "After China Smash the ITTF list was topped by Japan's Sora Matsushima in the men's singles, with Félix Lebrun second, while [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) returned to women's No. 1 by beating Hitomi Sato 4-0 in the final, as reported by [China Daily](https://www.chinadailyhk.com/article/640965). Sato rose to eighth and Miwa Harimoto stayed third. In doubles the Lebrun brothers lead the men's list.",
          "Our [rankings post](/blog/table-tennis-world-rankings-wang-manyu-no-1-asian-championships-montpellier-preview) has the full picture. A Champions title is worth a lot, so a deep run here can reshuffle the top of both lists before the season finals.",
        ],
      },
      {
        heading: "Watch for late withdrawals",
        blocks: [
          "Last year several Chinese players, including Wang Chuqin and Sun Yingsha, pulled out of Montpellier before the draw, as [IANS reported](https://ianslive.in/table-tennis-chinas-wang-sun-pull-out-of-wtt-champions-montpellier--20251021220127). We have not seen a confirmed 2026 entry list, so check the [WTT event page](https://www.worldtabletennis.com/) for the draw once it is published rather than assuming any one star is playing.",
        ],
      },
      {
        heading: "Turn the viewing into practice",
        blocks: [
          "Watching the pros is most useful if you copy one thing. Pick a player, notice how they open a rally after the serve, then try it. Log your own matches in [Ping Pong & Table Tennis Log](/), learn new serves from the [serve library](/serves), see how [spin](/spins) changes the bounce, run the [drills](/drills) and test your knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Olympics.com: WTT Champions Montpellier 2026 programme", url: "https://www.olympics.com/fr/infos/wtt-champions-montpellier-2026-programme-calendrier-dates-heures-sessions-felix-lebrun-alexis-lebrun" },
      { label: "Équipe de France: WTT Champions Montpellier 2026", url: "https://www.equipe-france.fr/tennis-de-table/wtt-champions-montpellier-2026" },
      { label: "China Daily HK: ITTF rankings after China Smash (13 Oct 2026)", url: "https://www.chinadailyhk.com/article/640965" },
      { label: "IANS: Wang, Sun pull out of WTT Champions Montpellier (2025)", url: "https://ianslive.in/table-tennis-chinas-wang-sun-pull-out-of-wtt-champions-montpellier--20251021220127" },
      { label: "ETTU: Félix Lebrun completes golden double", url: "https://www.ettu.org/felix-lebrun-completes-golden-double-with-european-mens-singles-title-in-ljubljana/" },
    ],
  },
  {
    slug: "felix-lebrun-european-champion-2026-abraamian-qualifier-gold-ljubljana",
    topic: "results",
    title: "Félix Lebrun Wins European Gold 2026: Abraamian, a Qualifier, Wins Women's Title",
    seoTitle: "Félix Lebrun European Champion 2026: Abraamian Wins Women's Gold",
    description:
      "Félix Lebrun came back from 2-3 to beat Källberg 4-3 (11-1 decider) for Europeans gold, while qualifier Elizabet Abraamian won the women's title. Full Ljubljana results.",
    published: "2026-10-19",
    readMinutes: 5,
    keywords: [
      "Felix Lebrun European champion 2026",
      "European Table Tennis Championships 2026 results",
      "Elizabet Abraamian",
      "Lebrun Kallberg final",
      "Ljubljana table tennis",
      "Duda Mittelham mixed doubles",
      "Lebrun brothers men's doubles",
      "table tennis news today",
    ],
    hero: { ...lebrunHero, caption: "Félix Lebrun in action. Archive photo from the 2022 European Championships in Munich, not from Ljubljana." },
    intro:
      "Félix Lebrun trailed Sweden's Anton Källberg 2-3 in the European final, then won the last two games, the decider 11-1. The same day, 23-year-old Elizabet Abraamian became the first qualifier ever to win the European women's singles title. Ljubljana ended with a golden double, a doubles record and a few lost suitcases.",
    takeaways: [
      "**Félix Lebrun beat Anton Källberg 4-3** (7-11, 11-9, 13-11, 8-11, 9-11, 11-6, 11-1) after trailing 2-3.",
      "**Elizabet Abraamian, seeded 35 and 23, won women's singles** by beating Annett Kaufmann 4-3 in the final, the first qualifier ever to take the title.",
      "**The Lebrun brothers retained men's doubles** with a 3-2 win over Källberg/Karlsson, only the second pair to defend the title after Boll/Süss.",
      "**Duda/Mittelham won mixed doubles** 3-2 over Alexis Lebrun/Charlotte Lutz, with the deciding game 17-15.",
      "**Kukulkova/Bajor took women's doubles** 3-0 over Wielgos/Brzyska of Poland.",
    ],
    sections: [
      {
        heading: "Félix Lebrun: from 2-3 down to an 11-1 decider",
        image: { ...lebrunInline, caption: "Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo, not from Ljubljana." },
        blocks: [
          "In the men's singles final at Arena Stožice on 18 October, top seed [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) beat Sweden's Anton Källberg 4-3 (7-11, 11-9, 13-11, 8-11, 9-11, 11-6, 11-1). Källberg led 3-2 and was a game from the title; Lebrun took the last two games, the seventh by 11-1. In the semifinal he had beaten France's Léo de Nodrest 4-2 (6-11, 11-8, 5-11, 11-7, 11-8, 14-12), per the [ETTU report](https://www.ettu.org/felix-lebrun-completes-golden-double-with-european-mens-singles-title-in-ljubljana/).",
          "At 20, Lebrun follows his brother [Alexis](https://en.wikipedia.org/wiki/Alexis_Lebrun), the 2024 champion, and it was his second gold of the week. De Nodrest, meanwhile, was the first men's qualifier in the semifinals since the qualification-group format began in 2012.",
          "Why it matters: a deciding game that lopsided shows what a reset does. Lebrun lost two close games (8-11, 9-11), then stopped trying to win points and started winning rallies on his terms.",
        ],
      },
      {
        heading: "Abraamian: a qualifier wins the women's title",
        blocks: [
          "Seeded 35th, Elizabet Abraamian came through the qualification groups, saved a deciding game in which she trailed 2-5, and then beat France's Prithika Pavade 4-3 in the semifinal from 2-3 down, saving a match point (8-11, 11-5, 7-11, 11-8, 8-11, 12-10, 13-11). In the final she beat Germany's Annett Kaufmann 4-3 (15-13, 11-5, 5-11, 9-11, 12-10, 6-11, 11-6), according to the [ETTU report](https://www.ettu.org/elizabet-abraamian-completes-remarkable-journey-from-qualification-to-european-gold-in-ljubljana/).",
          "She is the first qualifier ever to win the European singles title and the first from the qualification groups to reach the semifinals since Yu Fu in 2013. Before the event she dealt with injury, visa trouble and a trip from Italy to Moscow on which her luggage was lost; the bags arrived three days later. Pavade and Nina Mittelham took bronze, and it was the first senior European final for both finalists.",
        ],
      },
      {
        heading: "Doubles: a record for the Lebruns, Duda's first mixed title",
        image: {
          src: "/blog/alexis-lebrun-return.webp",
          width: 1000,
          height: 666,
          alt: "Alexis Lebrun in a red France shirt crouching to receive a serve, with the ball just above the table",
          caption: "Alexis Lebrun receiving serve. Archive photo from the 2022 European Championships in Munich, not from Ljubljana.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9641.jpg",
        },
        blocks: [
          "On 17 October, Alexis and Félix Lebrun beat Kristian Karlsson and Anton Källberg 3-2 (5-11, 11-5, 11-8, 7-11, 11-8) for their second straight men's doubles title. Only Timo Boll and Christian Süss, with four in a row from 2007 to 2010, had defended it before, says the [ETTU](https://www.ettu.org/alexis-and-felix-lebrun-retain-european-mens-doubles-crown-after-fantastic-final-in-ljubljana/). Karlsson's silver was his tenth European Championships medal.",
          "In mixed doubles, Germany's Benedikt Duda and Nina Mittelham beat Alexis Lebrun and Charlotte Lutz 3-2 (11-7, 7-11, 13-11, 6-11, 17-15), and the French pair held several match points in the fifth game. It was Duda's first European mixed title and Mittelham's second, per the [ETTU](https://www.ettu.org/duda-and-mittelham-crowned-european-mixed-doubles-champions-after-dramatic-final-in-ljubljana/). Lebrun and Lutz had only been playing together since July.",
          "Poland's Natalia Bajor and Slovakia's Tatiana Kukulkova won women's doubles 3-0 over Zuzanna Wielgos and Anna Brzyska, taking the first game 14-12 after Brzyska's pair held two game points, per the [ETTU](https://www.ettu.org/kukulkova-and-bajor-crowned-european-womens-doubles-champions-in-ljubljana/).",
        ],
      },
      {
        heading: "What's next, and how to use it",
        blocks: [
          "Next up is [WTT Champions Montpellier](https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026) from 27 October to 1 November. Live scores are on [WTT](https://www.worldtabletennis.com/) and the [ETTU site](https://www.ettu.org/).",
          "The lesson from Lebrun and Abraamian is to stay in the match when it slips. Log your own deciders in [Ping Pong & Table Tennis Log](/), rehearse closing out games with the [drills](/drills), build a reliable serve from the [serve library](/serves), learn how [spin](/spins) works and test yourself in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Félix Lebrun completes golden double with European men's singles title", url: "https://www.ettu.org/felix-lebrun-completes-golden-double-with-european-mens-singles-title-in-ljubljana/" },
      { label: "ETTU: Elizabet Abraamian completes remarkable journey from qualification to European gold", url: "https://www.ettu.org/elizabet-abraamian-completes-remarkable-journey-from-qualification-to-european-gold-in-ljubljana/" },
      { label: "ETTU: Alexis and Félix Lebrun retain European men's doubles crown", url: "https://www.ettu.org/alexis-and-felix-lebrun-retain-european-mens-doubles-crown-after-fantastic-final-in-ljubljana/" },
      { label: "ETTU: Duda and Mittelham crowned European mixed doubles champions", url: "https://www.ettu.org/duda-and-mittelham-crowned-european-mixed-doubles-champions-after-dramatic-final-in-ljubljana/" },
      { label: "ETTU: Kukulkova and Bajor crowned European women's doubles champions", url: "https://www.ettu.org/kukulkova-and-bajor-crowned-european-womens-doubles-champions-in-ljubljana/" },
      { label: "City of Montpellier: WTT Champions Montpellier 2026", url: "https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026" },
    ],
  },
  {
    slug: "european-table-tennis-championships-2026-round-of-16-haug-freitas-lebrun-moregard",
    topic: "results",
    title: "Europeans 2026 Round of 16: Haug Stuns Freitas, Lebruns and Moregard Advance",
    seoTitle: "Europeans 2026 Round of 16: Haug Beats Freitas, Lebrun, Moregard",
    description:
      "Borgar Haug beat Marcos Freitas 4-3, Jorgic and Alexis Lebrun came back from 0-2, and Ni Xia Lian, 63, won again as the Ljubljana Europeans reach the last 16.",
    published: "2026-10-16",
    readMinutes: 5,
    keywords: [
      "European Table Tennis Championships 2026",
      "Borgar Haug Marcos Freitas",
      "Ljubljana table tennis results",
      "Felix Lebrun Ljubljana",
      "Ni Xia Lian 63",
      "Truls Moregard Europeans",
      "Lebrun Lutz Duda Mittelham mixed doubles final",
      "table tennis news today",
    ],
    hero: {
      src: "/blog/marcos-freitas-2016.webp",
      width: 1200,
      height: 675,
      alt: "Marcos Freitas in a green Portugal shirt after a forehand with the ball in front of him",
      caption: "Marcos Freitas at the 2016 World Team Championships in Kuala Lumpur. Archive photo, not from Ljubljana.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Marcos_Freitas_WTTC2016_10.jpeg",
    },
    intro:
      "Norway's Borgar Haug took down 11th seed Marcos Freitas 4-3 in the European Championships round of 16 in Ljubljana, and he was not even the only man to survive a scare. Darko Jorgic and Alexis Lebrun both came back from 0-2 down. And at 63, Luxembourg's Ni Xia Lian is still winning seven-game matches.",
    takeaways: [
      "**Haug beats Freitas 4-3** (11-4, 11-6, 8-11, 11-4, 5-11, 7-11, 11-7) after leading 3-1.",
      "**Jorgic and Alexis Lebrun both recovered from 0-2** against Redzimski and Ursu to reach the quarterfinals.",
      "**Félix Lebrun (4-0 over Ivor Ban) and Truls Moregard (4-0 over Andre Bertelsmeier)** cruised through.",
      "**Ni Xia Lian, aged 63,** beat Margaryta Pesotska 4-3, leading 3-1 and winning the seventh game 11-9.",
      "**Mixed Doubles final is set:** Lebrun/Lutz (France) against Duda/Mittelham (Germany).",
    ],
    sections: [
      {
        heading: "Haug's 4-3 over Freitas",
        blocks: [
          "Borgar Haug raced to a 3-1 lead over Portugal's [Marcos Freitas](https://en.wikipedia.org/wiki/Marcos_Freitas) with 11-4, 11-6 and 11-4 wins either side of a game lost, then had to survive 5-11 and 7-11 before closing the seventh 11-7. In the [ETTU report](https://www.ettu.org/borgar-haug-stuns-marcos-freitas-as-europes-leading-stars-battle-into-the-last-16-in-ljubljana/), Haug said he felt he \"got off to a very good start\", then found solutions and went into the decider determined to give everything.",
          "Why it matters: a 3-1 lead is the most dangerous scoreline in table tennis. Haug went from cruising to under pressure in two games and still held on.",
        ],
      },
      {
        heading: "Favourites: two scares, two cruises",
        image: lebrunInline,
        blocks: [
          "Fourth seed [Darko Jorgic](https://en.wikipedia.org/wiki/Darko_Jorgi%C4%87) beat Poland's Milosz Redzimski after trailing 0-2. Second seed [Alexis Lebrun](https://en.wikipedia.org/wiki/Alexis_Lebrun) did the same against Moldova's Vladislav Ursu, crediting coach Nathanaël Molin's tactical adjustments and a \"wide range of technical options\". Full game scores were not published.",
          "Top seed [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) beat Croatia's Ivor Ban 4-0 (11-6, 11-5, 11-3, 11-7), saying he served very well. [Truls Moregard](https://en.wikipedia.org/wiki/Truls_M%C3%B6reg%C3%A5rd) beat Germany's Andre Bertelsmeier 4-0 (11-5, 11-2, 11-9, 18-16).",
          "Also through: Dang Qiu (4-0 over Jonathan Groth), Patrick Franziska (4-0 over Deni Kozul), Anton Källberg (4-2 over Iulian Chirita) and Simon Gauzy, who beat fellow Frenchman Flavien Coton 4-2 after losing the first two games. Qiu says he is looking forward to revenge against Gauzy, who beat him in Saarlouis a year ago.",
        ],
      },
      {
        heading: "Ni Xia Lian, 63, keeps going",
        blocks: [
          "In the women's round of 32, Luxembourg's Ni Xia Lian beat Ukraine's Margaryta Pesotska 4-3, leading 3-1 before taking the seventh game 11-9, according to the [ETTU report](https://www.ettu.org/ni-xia-lian-defies-age-as-polcanova-winter-and-szocs-advance-in-ljubljana/). Next she plays Germany's Annett Kaufmann.",
          "Sofia Polcanova (4-1 over Hana Arapovic), Sabine Winter (4-0 over Lea Rakovac), Bernadette Szocs (4-0 over Alexia Nodin) and Prithika Pavade (4-2 over Adina Diaconu) also advanced. Nina Mittelham plays Andreea Dragoman in the last 16.",
        ],
      },
      {
        heading: "Doubles: French final in sight, mixed final set",
        blocks: [
          "In men's doubles, the Lebruns beat Finland's Naumi and Olah 3-2, and Esteban Dorr and Florian Bourrassaud beat Serbia's Peto and Ninkovic 3-0 (12-10, 11-7, 11-8), so the semifinal is an all-French one, per the [ETTU report](https://www.ettu.org/french-showdown-awaits-as-four-pairs-secure-mens-doubles-medals-in-ljubljana/). Källberg/Karlsson came back from 0-2 against Duda/Qiu to win 3-2.",
          "In mixed, Alexis Lebrun and Charlotte Lutz beat Karlsson and Källberg 3-2 (6-11, 11-9, 13-11, 11-13, 11-9) and face Germany's Benedikt Duda and Nina Mittelham in the [final](https://www.ettu.org/lebrun-and-lutz-will-face-duda-and-mittelham-in-mixed-doubles-final/). I did not find the final's result when writing this.",
        ],
      },
      {
        heading: "What's next, and how to use it",
        blocks: [
          "Singles quarterfinals follow, then the finals on 18 October. After that, [WTT Champions Montpellier](https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026) runs 27 October to 1 November at the Sud de France Arena. Live scores are on [WTT](https://www.worldtabletennis.com/) and the [ETTU site](https://www.ettu.org/).",
          "The takeaway from Haug, Jorgic and Lebrun is that a score is never safe. Track your own comebacks in [Ping Pong & Table Tennis Log](/), practise closing out games with the [drills](/drills), add a reliable serve from the [serve library](/serves), study [spin](/spins) and test your knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Haug stuns Freitas as Europe's leading stars battle into the last 16", url: "https://www.ettu.org/borgar-haug-stuns-marcos-freitas-as-europes-leading-stars-battle-into-the-last-16-in-ljubljana/" },
      { label: "ETTU: Ni Xia Lian defies age as Polcanova, Winter and Szocs advance", url: "https://www.ettu.org/ni-xia-lian-defies-age-as-polcanova-winter-and-szocs-advance-in-ljubljana/" },
      { label: "ETTU: French showdown awaits as four pairs secure Men's Doubles medals", url: "https://www.ettu.org/french-showdown-awaits-as-four-pairs-secure-mens-doubles-medals-in-ljubljana/" },
      { label: "ETTU: Lebrun and Lutz will face Duda and Mittelham in Mixed Doubles final", url: "https://www.ettu.org/lebrun-and-lutz-will-face-duda-and-mittelham-in-mixed-doubles-final/" },
      { label: "City of Montpellier: WTT Champions Montpellier 2026", url: "https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026" },
    ],
  },
  {
    slug: "european-table-tennis-championships-2026-ljubljana-results-lebrun-jorgic",
    topic: "results",
    title: "European Table Tennis Championships 2026: Ljubljana Results, Lebrun, Jorgic",
    seoTitle: "European Table Tennis Championships 2026: Ljubljana Results",
    description:
      "Jorgic saved a 2-3 deficit to beat Lillo 4-3, Alexis Lebrun started his title defence 4-0 and Mixed Doubles semifinals are set at the 2026 Europeans in Ljubljana.",
    published: "2026-10-15",
    readMinutes: 5,
    keywords: [
      "European Table Tennis Championships 2026",
      "Ljubljana table tennis results",
      "Alexis Lebrun European Championships",
      "Darko Jorgic Diego Lillo",
      "ETTU European Individual Championships",
      "table tennis mixed doubles Europeans 2026",
      "Truls Moregard Ljubljana",
      "table tennis news this week",
    ],
    hero: {
      src: "/blog/alexis-lebrun-euros.webp",
      width: 1200,
      height: 675,
      alt: "Alexis Lebrun in a red France shirt and glasses leaning over the net to receive a serve",
      caption: "Alexis Lebrun, the defending champion. Archive photo from the 2022 European Championships in Munich, not from Ljubljana.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9513.jpg",
    },
    intro:
      "Home hero Darko Jorgic was one game from going out in the first round of the European Championships in Ljubljana. Down 2-3 against Spain's Diego Lillo, he won the last two games 11-8, 11-6 for a 4-3 escape. Around him, the defending champion started with a 4-0 and the favourites mostly fell in line. Here is what has happened so far, and what to watch before Sunday's finals.",
    takeaways: [
      "**Jorgic survives:** the Slovenian beat Diego Lillo 4-3 (11-4, 6-11, 11-6, 9-11, 9-11, 11-8, 11-6) after trailing 2-3.",
      "**Alexis Lebrun starts his defence 4-0** against Tiago Apolonia (11-4, 11-7, 11-0, 13-11), and Félix Lebrun also won in four straight.",
      "**Moregard is through:** Truls Moregard beat Ivan Kahn 4-0, but he and Elias Ranefur lost the men's doubles round of 16 to France's Dorr and Bourrassaud.",
      "**British exits:** Liam Pitchford lost 4-0 to Slovenia's Deni Kozul, and Connor Green went out 4-2 to Flavien Coton.",
      "**Mixed Doubles semifinals are set,** with Lebrun/Lutz, Duda/Mittelham, Ionescu/Szocs and Karlsson/Källberg all in medal position.",
    ],
    sections: [
      {
        heading: "Jorgic's seven-game escape",
        image: {
          src: "/blog/alexis-lebrun-return.webp",
          width: 1000,
          height: 666,
          alt: "Alexis Lebrun in a red France shirt crouching to receive a serve, with the ball just above the table",
          caption: "Alexis Lebrun receiving serve. Archive photo from the 2022 European Championships in Munich.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Alexis_Lebrun_850_9641.jpg",
        },
        blocks: [
          "The [European Individual Championships](https://www.ettu.org/european-individual-championships/) run from 11 to 18 October at Arena Stožice in Ljubljana. [Darko Jorgic](https://en.wikipedia.org/wiki/Darko_Jorgi%C4%87), the 2022 European runner-up, carries the home crowd's hopes, and his round of 64 match against Lillo nearly ended them.",
          "He lost games four and five 9-11, 9-11 to fall behind 2-3, then reset: 11-8 and 11-6 to take the decider. According to the [ETTU report](https://www.ettu.org/jorgic-survives-dramatic-seven-game-battle-as-leading-contenders-advance-in-ljubljana/), Jorgic's comeback was one of the headline results of the day.",
          "Why it matters: main-draw matches are best of seven, so a slow start is survivable. Qualifying groups were best of five, where there is no room to recover.",
        ],
      },
      {
        heading: "Lebrun brothers and Moregard cruise",
        blocks: [
          "Defending champion [Alexis Lebrun](https://en.wikipedia.org/wiki/Alexis_Lebrun) beat Portugal's Tiago Apolonia 4-0, including an 11-0 third game. His brother [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) also won in four straight games, and [Truls Moregard](https://en.wikipedia.org/wiki/Truls_M%C3%B6reg%C3%A5rd) beat Netherlands' Ivan Kahn 4-0 (13-11, 11-9, 12-10, 11-7), all three of his first games were close and he closed each out.",
          "Germany's Patrick Franziska (4-0 over Ovidiu Ionescu) and Dang Qiu (4-0 over Dimitrije Levajac) also advanced without dropping a game. Sweden's Anton Källberg needed seven games to beat Nikita Artemenko 4-3, with scores of 11-8, 11-6, 8-11, 12-14, 11-8, 6-11, 11-8.",
          "In doubles, the Lebruns beat Jorgic and Kozul 3-0 (15-13, 11-9, 11-8) in the round of 16, while Moregard and Ranefur lost 3-1 to France's Esteban Dorr and Florian Bourrassaud (8-11, 11-8, 11-9, 11-9).",
        ],
      },
      {
        heading: "British hopes fade",
        blocks: [
          "Liam Pitchford topped his qualifying group without dropping a game, but lost 4-0 to Slovenia's Deni Kozul (11-9, 12-10, 11-7, 11-8) in the round of 64. Connor Green lost 4-2 to France's Flavien Coton, including 13-11 in the third game, as reported by [Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/european-championships-2026/).",
          "Tom Jarvis did win his opener, 4-0 over Romania's Andrei Istrate, and faces Germany's Benedikt Duda. In women's doubles, Wales' Tin-Tin Ho and Anna Hursey won a five-game thriller before losing to Poland's Wielgos and Brzyska.",
        ],
      },
      {
        heading: "Mixed Doubles: four teams in medal position",
        blocks: [
          "The mixed quarterfinals produced the closest matches so far, per the [ETTU report](https://ettu.org/four-nations-celebrate-mixed-doubles-medals-after-dramatic-quarterfinal-battles-in-ljubljana). Alexis Lebrun and Charlotte Lutz beat Luxembourg's Mladenovic and Ni Xia Lian 3-2 (13-11, 5-11, 11-9, 8-11, 11-9), and Romania's Eduard Ionescu and Bernadette Szocs edged France's Poret and Pavade 3-2.",
          "Benedikt Duda and Nina Mittelham beat Moldova's Chiriacova and Ursu 3-0, and Sweden's Kristian Karlsson and Christina Källberg beat Portugal's Santa and Geraldo 3-0. Doubles finals are on 16 and 17 October, with the singles champions crowned on 18 October.",
        ],
      },
      {
        heading: "What's next, and how to use it",
        blocks: [
          "Round of 32 and 16 matches decide the singles quarterfinals this week, and the [Asian Championships](https://www.ittf.com/2026-events-calendar/) in Tashkent begin on 19 October. Check [WTT](https://www.worldtabletennis.com/) and the [ETTU site](https://www.ettu.org/) for live scores.",
          "The lesson from Jorgic's comeback is mental: reset after a lost game. Log your own deciding games in [Ping Pong & Table Tennis Log](/), practise pressure points with the [drills](/drills), build a reliable opener from the [serve library](/serves), study [spin](/spins), and test your rules in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Jorgic survives dramatic seven-game battle", url: "https://www.ettu.org/jorgic-survives-dramatic-seven-game-battle-as-leading-contenders-advance-in-ljubljana/" },
      { label: "ETTU: Lebrun brothers, Moregard and Jorgic head the field", url: "https://www.ettu.org/lebrun-brothers-moregard-and-home-favourite-jorgic-head-ljubljana-field/" },
      { label: "ETTU: Lebrun brothers stay on course", url: "https://www.ettu.org/lebrun-brothers-stay-on-course-as-ninkovic-and-peto-produce-serbian-breakthrough-in-ljubljana/" },
      { label: "ETTU: Mixed Doubles medals after dramatic quarterfinals", url: "https://ettu.org/four-nations-celebrate-mixed-doubles-medals-after-dramatic-quarterfinal-battles-in-ljubljana" },
      { label: "Table Tennis England: European Championships 2026", url: "https://www.tabletennisengland.co.uk/news/2026/european-championships-2026/" },
    ],
  },
  {
    slug: "ettu-congress-ljubljana-2026-youth-best-of-five-games-won-team-format",
    topic: "news",
    title: "European Table Tennis Rule Changes 2026: Youth Best-of-Five, New Team Format",
    seoTitle: "European Table Tennis Rules 2026: Youth & Team Formats",
    description:
      "The ETTU Congress in Ljubljana cut youth singles to best of five and will test a games-won team format in 2027. Plus Montpellier's top-32 field and the Asian Championships.",
    published: "2026-10-14",
    readMinutes: 4,
    keywords: [
      "ETTU Congress 2026",
      "table tennis youth best of five",
      "European Youth Championships 2027",
      "table tennis team format games won",
      "Europe Top 16 Cup wild cards",
      "WTT Champions Montpellier 2026",
      "Asian Table Tennis Championships Tashkent",
      "table tennis news this week",
    ],
    hero: {
      src: "/blog/bernadette-szocs-serve-2022.webp",
      width: 1200,
      height: 675,
      alt: "Bernadette Szocs in a red Romania shirt low behind the table with the ball in the air",
      caption: "Bernadette Szocs at the 2022 European Championships in Munich. Archive photo, not from Ljubljana.",
      credit: "Granada, CC BY-SA 4.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:20220815_European_Championships_Munich_2022_Bernadette_Szocs_850_5481.jpg",
    },
    intro:
      "Europe's table tennis bosses just rewrote how young players compete. At the ETTU Congress in Ljubljana, delegates cut youth singles from best of seven to best of five and approved a team format where every single game counts. Here is what changed, why it matters for your own matches, and what is coming up next in Montpellier and Tashkent.",
    takeaways: [
      "**Youth singles go best of five.** At the European Youth Championships, all singles matches, knockouts included, move from best of seven to best of five games.",
      "**A new team test in 2027:** at the European Youth Championships, team results will be decided by games won, not matches won.",
      "**A youth-to-senior pathway:** the Europe Youth Top 10 Under 19 singles winner gets an automatic place at the next European Championships.",
      "**Montpellier is a top-32 event:** WTT Champions Montpellier runs 27 October to 1 November with no qualifiers.",
      "**Asian Championships start 19 October** in Tashkent, and five of China's top players opted out of selection.",
    ],
    sections: [
      {
        heading: "Youth singles drop to best of five",
        image: ljubljanaArena,
        blocks: [
          "The [European Table Tennis Union](https://ettu.org/ettu-congress-approves-new-competition-formats-and-opportunities-for-european-players) announced the changes on 13 October after its Congress in Ljubljana. At the European Youth Championships, every singles match, knockouts included, moves from best of seven to best of five games. The Europe Youth Top 10 singles for Under 15 and Under 19 follows the same change.",
          "The stated aim is to reduce the physical demands on young players. Shorter matches also mean fewer late-night finishes and more room to schedule rest days.",
          "The Top 10 qualification also changes. It now uses the European Under 15 and Under 19 rankings published at least seven weeks before the event, replacing the August rankings, following the tournament's move to spring.",
        ],
      },
      {
        heading: "A team format where every game counts",
        blocks: [
          "The most interesting experiment is for the 2027 European Youth Championships. Team results will be decided by the number of individual games won rather than matches won. Teams stay at two players in Under 15 and three in Under 19, and each individual match is best of three games, so a team match has 15 games.",
          "All 15 games are played in the group stage. Knockout team matches end once a team reaches eight games. The ETTU says the format will be evaluated after the Championships.",
          "Why it matters: a team that loses narrowly in a match still banks the games it won, which should cut dead rubbers and reward consistency across all games.",
        ],
      },
      {
        heading: "Pathways for young stars and wild cards",
        blocks: [
          "The Congress also strengthened the path from junior to senior. The reigning Europe Youth Top 10 Under 15 champion gets direct entry into the next Under 19 event, and the Under 19 winner earns an automatic place at the following European Championships, on top of the existing national quota.",
          "For the Europe Top 16 Cup, each event can now have up to two ETTU wild cards for players whose level may not yet show in the European rankings. The field stays at 22 players.",
          "Beyond competition rules, the Congress, chaired by ETTU President Pedro Moura, also approved a new Women's Champions League model with a Final 4 in Metz, according to the [ETTU Congress report](https://ettu.org/ettu-congress-in-ljubljana-charts-the-future-of-european-table-tennis). Spain's Raúl Calin was named an [ETTU honorary member](https://ettu.org/ettu-honours-outstanding-contributions-to-european-table-tennis).",
        ],
      },
      {
        heading: "Next up: Tashkent and Montpellier",
        image: lebrunInline,
        blocks: [
          "The ITTF-ATTU Asian Championships run in Tashkent from 19 to 25 October. China's coach Qin Zhijian cited a heavy schedule as [Wang Chuqin, Sun Yingsha and Wang Manyu opted out of selection](https://www.scmp.com/sport/china/article/3365765/fan-zhedong-falls-flat-after-cinemas-sell-out-chinas-big-5-skip-asian-championships), per the South China Morning Post. The event is also a qualification pathway for the 2027 World Championships Finals.",
          "Then comes [WTT Champions Montpellier](https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026), 27 October to 1 November at the Sud de France Arena in Pérols. The city's page describes a field of the world's 32 best players over 12 sessions in six days. No entry list was published at the time of writing, so check [WTT](https://www.worldtabletennis.com/) for the draw.",
        ],
      },
      {
        heading: "Best of five: train for it",
        blocks: [
          "Best of five is also the format most club leagues use, so the youth change mirrors what you play. Log each match in [Ping Pong & Table Tennis Log](/) to see how you fare in deciding games, sharpen your openers with the [serve library](/serves), learn to read [spin](/spins), run through our [drills](/drills) and test your rules knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "ETTU: Congress approves new competition formats", url: "https://ettu.org/ettu-congress-approves-new-competition-formats-and-opportunities-for-european-players" },
      { label: "ETTU: Congress in Ljubljana charts the future", url: "https://ettu.org/ettu-congress-in-ljubljana-charts-the-future-of-european-table-tennis" },
      { label: "ETTU: honours for outstanding contributions", url: "https://ettu.org/ettu-honours-outstanding-contributions-to-european-table-tennis" },
      { label: "SCMP: China's big 5 to skip Asian Championships", url: "https://www.scmp.com/sport/china/article/3365765/fan-zhedong-falls-flat-after-cinemas-sell-out-chinas-big-5-skip-asian-championships" },
      { label: "City of Montpellier: WTT Champions Montpellier 2026", url: "https://www.montpellier.fr/campagnes/wtt-champions-montpellier-2026" },
      { label: "ITTF 2026 events calendar", url: "https://www.ittf.com/2026-events-calendar/" },
    ],
  },
  {
    slug: "table-tennis-world-rankings-wang-manyu-no-1-asian-championships-montpellier-preview",
    topic: "news",
    title: "Table Tennis Rankings: Wang Manyu Back at No. 1, Asian Championships and Montpellier Next",
    seoTitle: "Table Tennis Rankings: Wang Manyu No. 1 & Next Tournaments",
    description:
      "Wang Manyu is back at world No. 1 and Sora Matsushima holds men's No. 1. Plus the Asian Championships in Tashkent, WTT Champions Montpellier and the 2027 calendar.",
    published: "2026-10-13",
    readMinutes: 4,
    keywords: [
      "table tennis world rankings",
      "Wang Manyu world number 1",
      "Sora Matsushima world number 1",
      "Asian Table Tennis Championships 2026",
      "WTT Champions Montpellier 2026",
      "table tennis 2027 calendar",
      "WTT Finals Hong Kong 2026",
      "table tennis news this week",
    ],
    hero: {
      src: "/blog/wang-manyu-forehand-2016.webp",
      width: 1200,
      height: 675,
      alt: "Wang Manyu in a yellow and green shirt with her racket ready and the ball in the air",
      caption: "Wang Manyu at the 2016 Chinese national championships. Archive photo.",
      credit: "XIAOYU TANG, CC BY-SA 2.0",
      creditUrl: "https://commons.wikimedia.org/wiki/File:Wang_Manyu_ACTTC2016_12.jpeg",
    },
    intro:
      "Two days after the China Smash final, the new ITTF rankings are out: Wang Manyu is back at world No. 1, and Sora Matsushima keeps the top spot on the men's side. The next big dates are already on the calendar, from the Asian Championships in Tashkent to WTT Champions Montpellier. Here is your table tennis news roundup and what to watch next.",
    takeaways: [
      "**Wang Manyu returned to world No. 1** in the rankings released Monday, overtaking Sun Yingsha after her China Smash title.",
      "**Sora Matsushima stays men's No. 1**, ahead of Félix Lebrun, Tomokazu Harimoto, Truls Möregårdh and Wang Chuqin.",
      "**The Asian Championships run 19-25 October in Tashkent**, and five of China's top players skipped selection.",
      "**WTT Champions Montpellier is 27 October-1 November** at the Sud de France Arena, with the Lebrun brothers as home favourites.",
      "**2027 brings a new Doubles World Cup** (19-25 April) and the World Championships Finals in Astana (22-30 May).",
    ],
    sections: [
      {
        heading: "Wang Manyu reclaims world No. 1",
        image: wangManyuImage,
        blocks: [
          "[Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) gained 2,000 ranking points for winning the China Smash and moved back above her teammate [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha). She had first reached No. 1 in September but slipped to second when her points from the 2025 China Smash expired, according to [Sentinel Assam](https://www.sentinelassam.com/sports-news/wang-manyu-reclaims-world-no-1-spot-after-dominant-china-smash-victory). She beat Hitomi Sato 4-0 in the final.",
          "In the men's list, [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) keeps No. 1 after his title. The same report puts [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) second, [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) third, [Truls Möregårdh](https://en.wikipedia.org/wiki/Truls_M%C3%B6reg%C3%A5rdh) fourth and [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) fifth. Full results are in our [China Smash final recap](/blog/china-smash-2026-results-matsushima-wang-manyu-champions).",
        ],
      },
      {
        heading: "Asian Championships in Tashkent, without China's big five",
        blocks: [
          "The 29th ITTF-ATTU Asian Table Tennis Championships take place in Tashkent, Uzbekistan, from 19 to 25 October, and Oman's federation notes the event is a qualification pathway for the 2027 World Championships Finals. The [South China Morning Post](https://www.scmp.com/sport/china/article/3365765/fan-zhedong-falls-flat-after-cinemas-sell-out-chinas-big-5-skip-asian-championships) reports that five leading Chinese players, including Wang Chuqin and Sun Yingsha, gave up their selection places for scheduling reasons. (We could only see search snippets of that article, so check it for the full detail.)",
          "That opens the door for Japan, Korea, India and Chinese Taipei to chase medals. The official calendar lives on the [ITTF events page](https://www.ittf.com/2026-events-calendar/).",
        ],
      },
      {
        heading: "WTT Champions Montpellier: Lebrun at home",
        blocks: [
          "The season rolls on at the Sud de France Arena in Pérols, near Montpellier, from 27 October to 1 November, per the [Occitanie tourism listing](https://www.tourisme-occitanie.com/fr/fiche/fete-et-manifestation/wtt-champions-montpellier-2026-perols_TFOFMALAR034V52UT2G/). French coverage points to Félix and Alexis Lebrun as the local leaders. Last year Truls Möregårdh won the men's singles here. Another source gives different dates for this event, so confirm on [worldtabletennis.com](https://www.worldtabletennis.com) before you plan a trip.",
          "After that comes the season-ending WTT Finals at Kai Tak Arena in Hong Kong, where Hang Seng Bank was just announced as a presenting partner.",
        ],
      },
      {
        heading: "2027 calendar: new Doubles World Cup",
        blocks: [
          "The ITTF and WTT [unveiled the 2027 calendar](https://www.ittf.com/2026/09/01/ittf-and-wtt-unveil-2027-table-tennis-calendar/) on 1 September. A Chinese report on it lists a new ITTF Doubles World Cup on 19-25 April, a Singles World Cup from 29 March, the World Championships Finals in Astana from 22 to 30 May, and a Mixed Team World Cup in Chengdu from 28 November. Dates come from that report and the ITTF page was not readable for us, so treat them as provisional.",
        ],
      },
      {
        heading: "Turn the headlines into your own progress",
        blocks: [
          "Rankings reward consistency, and so does your own game. Log every session in [Ping Pong & Table Tennis Log](/) to see your win rate climb, practise the Lebrun-style short game with our [drills](/drills), expand your [serve repertoire](/serves), learn to read [spin](/spins), and test your rules knowledge in the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Sentinel Assam: Wang Manyu reclaims world No. 1", url: "https://www.sentinelassam.com/sports-news/wang-manyu-reclaims-world-no-1-spot-after-dominant-china-smash-victory" },
      { label: "SCMP: China's big five to skip Asian Championships", url: "https://www.scmp.com/sport/china/article/3365765/fan-zhedong-falls-flat-after-cinemas-sell-out-chinas-big-5-skip-asian-championships" },
      { label: "Occitanie tourism: WTT Champions Montpellier 2026", url: "https://www.tourisme-occitanie.com/fr/fiche/fete-et-manifestation/wtt-champions-montpellier-2026-perols_TFOFMALAR034V52UT2G/" },
      { label: "ITTF: 2027 calendar announcement", url: "https://www.ittf.com/2026/09/01/ittf-and-wtt-unveil-2027-table-tennis-calendar/" },
      { label: "GMW (Chinese): 2027 calendar with new Doubles World Cup", url: "https://m.gmw.cn/2026-09/02/content_1304557644.htm" },
      { label: "ITTF 2026 events calendar", url: "https://www.ittf.com/2026-events-calendar/" },
    ],
  },
  {
    slug: "china-smash-2026-results-matsushima-wang-manyu-champions",
    topic: "results",
    title: "China Smash 2026 Results: Matsushima Wins in Seven, Wang Manyu Sweeps Sato",
    seoTitle: "China Smash 2026 Champions: Matsushima & Wang Manyu",
    description:
      "China Smash 2026 final results: Sora Matsushima beat Lin Yun-ju 4-3 in a seven-game thriller, and Wang Manyu swept Hitomi Sato 4-0 for the title. All five champions.",
    published: "2026-10-12",
    readMinutes: 4,
    keywords: [
      "China Smash 2026 results",
      "Sora Matsushima champion",
      "Wang Manyu China Smash",
      "Lin Yun-ju final",
      "WTT Grand Smash Beijing",
      "table tennis results",
      "table tennis news today",
      "Hugo Calderano Lebrun",
    ],
    hero: {
      ...hero,
      caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Beijing.",
    },
    intro:
      "Japan's Sora Matsushima has won the biggest title of his career, outlasting Lin Yun-ju 4-3 in a final that swung back and forth until the seventh game. In the women's draw, Wang Manyu defended her China Smash crown without dropping a game against Hitomi Sato. Here is how the last Grand Smash of the season ended.",
    takeaways: [
      "**Sora Matsushima beat Lin Yun-ju 4-3** (11-7, 11-9, 7-11, 8-11, 5-11, 11-7, 11-9) in the men's singles final.",
      "**Wang Manyu beat Hitomi Sato 4-0** (11-2, 11-8, 11-3, 11-9) to retain the women's title.",
      "**Hugo Calderano knocked out top seed Félix Lebrun 4-1** in the quarterfinals.",
      "**Wang Manyu and Kuai Man won women's doubles**, beating Miwa Harimoto and Hina Hayata 13-11, 11-2, 9-11, 11-7.",
      "**South Korea took men's doubles (Lim Jong-hoon/Oh Jun-sung) and mixed doubles (Lim Jong-hoon/Shin Yu-bin).**",
    ],
    sections: [
      {
        heading: "Matsushima survives a seven-game final",
        blocks: [
          "[Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), the second seed, took the first two games against fifth seed [Lin Yun-ju](https://en.wikipedia.org/wiki/Lin_Yun-ju) 11-7 and 11-9. Lin then won three in a row (11-7, 11-8, 11-5) to lead 3-2. Matsushima answered with 11-7 and 11-9 to win the match 4-3, according to the [Wikipedia bracket](https://en.wikipedia.org/wiki/China_Smash_2026).",
          "The route there was just as tough. Matsushima beat Feng Yi-hsin 4-1 in the quarterfinals, then China's Zhou Qihao 4-2 in the semifinals. Lin got past Truls Möregårdh 4-0 and then Hugo Calderano 4-3 in the other semifinal, after Calderano had led 2-0 and Lin had led 3-2.",
        ],
      },
      {
        heading: "Calderano ends Lebrun's run",
        image: {
          src: "/blog/felix-lebrun-serve.webp",
          width: 1000,
          height: 666,
          alt: "Felix Lebrun playing a close-to-the-table shot with glasses on and the ball by his paddle",
          caption: "Lebrun at the 2022 European Championships in Munich, aged 15. Archive photo, not from Beijing.",
          credit: "Granada, CC BY-SA 4.0",
          creditUrl: "https://commons.wikimedia.org/wiki/File:20220818_European_Championships_Munich_2022_Felix_Lebrun_850_9499.jpg",
        },
        blocks: [
          "The headline of the quarterfinals was top seed [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) losing 4-1 to [Hugo Calderano](https://en.wikipedia.org/wiki/Hugo_Calderano). Lebrun won game one 11-9, then Calderano took four straight, including two tight ones at 12-10. Zhou Qihao also beat Jang Woo-jin 4-2 to reach the last four, where he finally ran out of road against Matsushima.",
        ],
      },
      {
        heading: "Wang Manyu is untouchable in Beijing",
        image: wangManyuImage,
        blocks: [
          "[Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) beat Miwa Harimoto 4-1 in the semifinals, while Japan's Hitomi Sato beat Chen Xingtong 4-1 after losing the first game 2-11. In the final Wang gave Sato little to work with: 11-2, 11-8, 11-3, 11-9.",
          "She added the women's doubles title with Kuai Man, beating Harimoto/Hayata 13-11, 11-2, 9-11, 11-7, per [NewKerala](https://www.newkerala.com/news/a/chinas-wangkuai-claim-womens-doubles-title-wtt-china-463.htm).",
        ],
      },
      {
        heading: "Korea wins two doubles titles",
        blocks: [
          "In men's doubles, Lim Jong-hoon and Oh Jun-sung of South Korea beat the French pair of Alexis and Félix Lebrun. Lim also won the mixed doubles with Shin Yu-bin, so he leaves Beijing with two titles.",
        ],
      },
      {
        heading: "What it means",
        blocks: [
          "This was the fourth and final Grand Smash of the season, with US$2,050,000 in prize money and 2,000 ranking points for each singles winner. With Wang Chuqin and Lin Shidong absent, the men's draw opened up and Matsushima grabbed the chance. Check the official [World Table Tennis](https://www.worldtabletennis.com) results for the full draws. Earlier coverage: [the quarterfinal lineup](/blog/china-smash-2026-upsets-zhu-sibing-zhou-qihao-quarterfinals) and [the preview](/blog/china-smash-2026-beijing-table-tennis-preview).",
        ],
      },
      {
        heading: "The lesson for your own matches",
        blocks: [
          "Matsushima was 2-0 up, 2-3 down and still won, which is a reminder that a match is never over at game three. After your next session, log the score in [Ping Pong & Table Tennis Log](/) and check how you do in deciding games. Then work on weak spots with our [drills](/drills), borrow ideas from the [serve encyclopedia](/serves), learn to read [spin](/spins), or test yourself with the [quiz](/quiz).",
        ],
      },
    ],
    sources: [
      { label: "Wikipedia: China Smash 2026 (brackets and scores)", url: "https://en.wikipedia.org/wiki/China_Smash_2026" },
      { label: "NewKerala: Wang Manyu and Kuai Man retain WTT China Smash doubles title", url: "https://www.newkerala.com/news/a/chinas-wangkuai-claim-womens-doubles-title-wtt-china-463.htm" },
      { label: "CGTN: WTT China Smash highlighted by string of major early upsets in Beijing", url: "https://news.cgtn.com/news/2026-10-08/WTT-China-Smash-highlighted-by-string-of-major-early-upsets-in-Beijing-1R4py2V4RKo/p.html" },
      { label: "Olympics.com: China Smash 2026 top stars and how to watch", url: "https://www.olympics.com/en/news/table-tennis-china-smash-2026-top-stars-watch-live" },
    ],
  },
  {
  slug: "how-to-practise-table-tennis-serves-alone",
  topic: "tips",
  title: "How to Practise Table Tennis Serves Alone: A 30-Minute Routine",
  description:
    "A 30-minute serve practice routine for club players: a legal toss, short backspin, different spins from one motion, placement targets and serve plus third ball.",
  published: "2026-10-09",
  readMinutes: 6,
  keywords: [
    "table tennis serve practice",
    "how to practice serves table tennis",
    "ping pong serve drills",
    "short backspin serve",
    "table tennis serve routine",
    "table tennis tips",
  ],
  hero: {
    ...harimotoImage,
    alt: "Tomokazu Harimoto crouching over the table with the ball in his palm, about to serve",
    caption: "Tomokazu Harimoto about to serve. Archive photo from the 2017 German Open.",
  },
  intro:
    "Service changes every two points, so you serve on about half the points of every game, and it is the one shot you can practise with nobody on the other side of the table. All you need is a box of balls and half an hour. Here is a routine for club players, with links to the serves and drills on this site.",
  takeaways: [
    "**Start legal:** ball on an open palm, tossed up almost vertically at least 16 cm, struck on the way down and never hidden from the receiver.",
    "**Short backspin first:** a serve that would bounce twice on the other side is hard to attack.",
    "**One motion, several spins:** backspin, no-spin and sidespin from an action that looks the same.",
    "**Aim at targets and count hits out of 10**, so you can tell whether you are improving.",
    "**Finish with serve plus third ball**, the way you will use the serve in a match.",
  ],
  sections: [
    {
      heading: "Before you start: make it legal",
      blocks: [
        "Under the laws of table tennis the ball rests on the open palm of your free hand, you toss it nearly straight up, without spin, at least 16 cm, and you hit it as it falls. It has to stay behind your end line and above the level of the table, and your body or free arm must not hide it from the receiver. If the umpire doubts a serve you get a warning; after that, a doubtful serve costs a point.",
        "Club matches are often played without an umpire, so a barely-there toss or a hidden contact becomes a habit nobody corrects until a refereed match. Practise the legal version from the first ball. The [serve rules page](/rules) shows the common faults.",
      ],
    },
    {
      heading: "Minutes 0-10: short backspin",
      blocks: [
        "Start with the serve most club players need most: [pendulum backspin short](/serves/pendulum-backspin-short). Brush under the back of the ball and keep it low over the net. For a short serve the first bounce lands on your half close to the net; a first bounce near your own end line sends the ball long.",
        "The test: if nobody touches it, a good short serve bounces at least twice on the other side instead of dropping off the end. Serve 10, count how many pass, write the number down, and repeat. Your goal is to raise that number over the weeks, not to hit 10 out of 10 today.",
      ],
    },
    {
      heading: "Minutes 10-20: same motion, different spin",
      blocks: [
        "Receivers read your racket. If every backspin serve looks different from every no-spin serve, a good receiver will know what is coming. So keep the motion and change only the contact: brush under the ball for backspin, and for [no-spin](/serves/pendulum-no-spin) push through the ball with little brush, contacting nearer the handle. Alternate them, and ask a clubmate later whether they can tell which is which.",
        "When that feels natural, add [sidespin](/serves/pendulum-sidespin-long) from the same [pendulum motion](/motions/pendulum). The [spin guide](/spins) explains what each spin does on the bounce and off the receiver's racket.",
      ],
    },
    {
      heading: "Minutes 20-25: placement",
      blocks: [
        "Put two targets on the other side, a sheet of paper or a cap works: one short to the forehand, one short to the middle. Alternate between them. Then, every third or fourth serve, go [fast and long to the backhand](/serves/fast-long-surprise-bh). A long serve works because the receiver is expecting short, so it belongs in the mix, not on its own.",
      ],
    },
    {
      heading: "Minutes 25-30: serve plus third ball",
      blocks: [
        "A serve only matters for the ball that comes back. With a partner, have them push or flick your serve and attack the third ball. On your own, serve and step straight into your ready position each time, so the recovery becomes part of the serve. The [serve and receive training plan](/drills/serve-and-receive) has timed blocks for both sides when you do have a partner.",
      ],
    },
    {
      heading: "Keep score of your practice",
      blocks: [
        "Log the half hour in [Ping Pong & Table Tennis Log](/) as a Serve Practice session, with your counts out of 10 in the note. After a few weeks the notes show whether the short serve is getting shorter, and your match record shows whether it is winning points. Want to check how well you read serves? Try the [serve quiz](/quiz).",
      ],
    },
  ],
  sources: [
    { label: "Wikipedia: Table tennis, service and return", url: "https://en.wikipedia.org/wiki/Table_tennis#Service_and_return" },
    { label: "Wikipedia: Table tennis, alternation of services and ends", url: "https://en.wikipedia.org/wiki/Table_tennis#Alternation_of_services_and_ends" },
  ],
},
  {
  slug: "china-smash-2026-upsets-zhu-sibing-zhou-qihao-quarterfinals",
  topic: "results",
  title: "China Smash 2026: Zhu Sibing and Zhou Qihao Stun Seeds, Quarterfinals Set",
    seoTitle: "China Smash 2026: Zhu Sibing, Zhou Qihao & Quarterfinals",
  description:
    "China Smash 2026 round of 16: qualifier Zhu Sibing beats Kuai Man, Zhou Qihao sweeps Harimoto, and Sun Yingsha falls to world No. 101. Full quarterfinal lineup.",
  published: "2026-10-09",
  readMinutes: 4,
  keywords: [
    "China Smash 2026 quarterfinals",
    "Zhu Sibing Kuai Man",
    "Zhou Qihao Harimoto",
    "Sun Yingsha Orawan Paranang",
    "Wang Manyu Shin Yu-bin",
    "WTT China Smash Beijing",
    "table tennis results",
    "table tennis news today",
  ],
  hero: {
    ...hero,
    caption: "A packed arena at the 2026 World Team Table Tennis Championships in London. Archive photo, not from Beijing.",
  },
  intro:
    "Beijing has turned into the upset capital of table tennis. World No. 1 Sun Yingsha lost to a player ranked 101st, qualifier Zhu Sibing (No. 134) knocked out fourth seed Kuai Man, and Zhou Qihao swept third seed Tomokazu Harimoto. The quarterfinals at the WTT China Smash are now wide open.",
  takeaways: [
    "**Orawan Paranang (Thailand, No. 101) beat Sun Yingsha 3-1** (8-11, 11-4, 12-10, 12-10), then lost to Honoka Hashimoto.",
    "**Qualifier Zhu Sibing beat Kuai Man 5-11, 12-10, 9-11, 11-9, 11-7** for her first Grand Smash quarterfinal.",
    "**Zhou Qihao beat Tomokazu Harimoto 11-9, 11-8, 11-9** and plays Jang Woo-jin next.",
    "**Defending champion Wang Manyu** beat Shi Xunyao in five games and meets Shin Yu-bin in the quarters.",
    "**Félix Lebrun (seed 1) plays Hugo Calderano** in the men's quarterfinals.",
  ],
  sections: [
    {
      heading: "Sun Yingsha out, Zhu Sibing in",
      image: wangManyuImage,
      blocks: [
        "On Wednesday, Thai qualifier Orawan Paranang beat two-time defending champion [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) 3-1 (8-11, 11-4, 12-10, 12-10), according to [CGTN](https://news.cgtn.com/news/2026-10-08/WTT-China-Smash-highlighted-by-string-of-major-early-upsets-in-Beijing-1R4py2V4RKo/p.html). On Thursday Honoka Hashimoto beat her in straight games, but the damage to the draw was done.",
        "Then came Zhu Sibing, ranked 134th, who beat fourth seed Kuai Man 5-11, 12-10, 9-11, 11-9, 11-7, per [China Daily](https://chinadailyhk.com/hk/article/640772). She trailed in the match and won both deciding games. She now plays Japan's Hitomi Sato.",
        "Defending champion [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) beat Shi Xunyao in five games and plays Korea's Shin Yu-bin, who beat Hina Hayata. The other women's quarterfinals are Miwa Harimoto against Wang Yidi, and Chen Xingtong against Hashimoto.",
      ],
    },
    {
      heading: "Zhou Qihao ends Harimoto's run",
      image: harimotoImage,
      blocks: [
        "[Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) came back from 0-2 in round one, but on Thursday he had no such rescue: Zhou Qihao won 11-9, 11-8, 11-9. Zhou plays ninth seed Jang Woo-jin of South Korea on Friday.",
        "Elsewhere Truls Möregårdh beat 13th seed Wen Ruibo in five games, and Sora Matsushima beat Kuo Guan-Hong 11-6, 5-11, 11-6, 11-4. Top seed [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) meets Hugo Calderano, Möregårdh plays Lin Yun-Ju, and Matsushima plays Feng Yi-hsin, per the [Wikipedia bracket](https://en.wikipedia.org/wiki/China_Smash_2026).",
      ],
    },
    {
      heading: "Doubles and mixed doubles",
      blocks: [
        "In women's doubles, Wang Yidi/Jiang Yiyi beat Bernadette Szocs/Elizabeta Samara 3-0, and Wang Manyu/Kuai Man, Chen Yi/Li Yihui also reached the semifinals. In men's doubles, Wen Ruibo/Yuan Licen beat Izaac Quek/Koen Pang. The mixed doubles final on Friday is Lin Yun-ju/Cheng I-ching of Chinese Taipei against Korea's Lim Jong-hoon/Shin Yu-bin.",
      ],
    },
    {
      heading: "What it means",
      blocks: [
        "With Wang Chuqin and Lin Shidong absent injured, and Sun out, this is the most open Grand Smash of the year. Follow the final rounds (the event ends October 11) on [World Table Tennis](https://www.worldtabletennis.com). Our earlier posts cover the [preview](/blog/china-smash-2026-beijing-table-tennis-preview) and the [round of 32](/blog/china-smash-2026-day-results-wang-manyu-batra-lebrun-scare).",
      ],
    },
    {
      heading: "The lesson for your own matches",
      blocks: [
        "Both Zhu and Paranang won the deciding games by staying aggressive when ranking said they should not. At club level, the same happens at 9-9. Log your matches in [Ping Pong & Table Tennis Log](/) to see how you do in close games, then work on them with [drills](/drills), new options from the [serve encyclopedia](/serves) and reading [spin](/spins). Not sure where you stand? Try the [quiz](/quiz).",
      ],
    },
  ],
  sources: [
    { label: "CGTN: WTT China Smash highlighted by string of major early upsets in Beijing", url: "https://news.cgtn.com/news/2026-10-08/WTT-China-Smash-highlighted-by-string-of-major-early-upsets-in-Beijing-1R4py2V4RKo/p.html" },
    { label: "China Daily HK: Zhu, Zhou stun top seeds as Chinese paddlers surge at China Smash", url: "https://chinadailyhk.com/hk/article/640772" },
    { label: "Wikipedia: China Smash 2026", url: "https://en.wikipedia.org/wiki/China_Smash_2026" },
    { label: "Olympics.com: China Smash 2026 top stars and how to watch", url: "https://www.olympics.com/en/news/table-tennis-china-smash-2026-top-stars-watch-live" },
  ],
},
  {
    slug: "china-smash-2026-day-results-wang-manyu-batra-lebrun-scare",
    topic: "results",
  title: "China Smash 2026 Results: Wang Manyu Survives Batra, Lebrun Escapes a French Scare",
    seoTitle: "China Smash 2026: Wang Manyu Beats Batra, Lebrun Survives",
  description:
    "China Smash 2026 round of 32 results from Beijing: Wang Manyu beats Manika Batra, Félix Lebrun survives Coton, Wen Ruibo stops Duda and Harimoto comes back from 0-2.",
  published: "2026-10-07",
  readMinutes: 4,
  keywords: [
    "China Smash 2026 results",
    "Wang Manyu Manika Batra",
    "Felix Lebrun Flavien Coton",
    "Harimoto China Smash",
    "WTT China Smash Beijing",
    "table tennis results",
    "table tennis news today",
    "WTT Grand Smash",
  ],
  hero: batraHero,
  intro:
    "Two top seeds, two scares. At the WTT China Smash in Beijing, world No. 58 Manika Batra took a game off top-seeded Wang Manyu, and Félix Lebrun had to come back from a game down against his own countryman Flavien Coton. Both got through, but the early rounds showed how thin the margin is at a Grand Smash.",
  takeaways: [
    "**Wang Manyu beat Manika Batra 11-5, 9-11, 11-6, 11-5** in 31 minutes, after Batra led 9-9 in the second game.",
    "**Félix Lebrun beat Flavien Coton 9-11, 14-12, 11-9, 11-4** to reach the last 16.",
    "**Wen Ruibo, 19, swept Benedikt Duda 11-6, 11-8, 11-7** a day after Duda beat England's Tom Jarvis 3-2.",
    "**Tomokazu Harimoto came back from 0-2** to beat Denmark's Jonathan Groth 3-2 in round one.",
    "**The tournament runs until October 11** at Shougang Park in Beijing.",
  ],
  sections: [
    {
      heading: "Wang Manyu holds off Manika Batra",
      image: batraInline,
      blocks: [
        "Top seed [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) won 11-5, 9-11, 11-6, 11-5 in 31 minutes, but it was not as comfortable as the result suggests. India's [Manika Batra](https://en.wikipedia.org/wiki/Manika_Batra), ranked 58th, was level at 9-9 in the second game and took it. [Xinhua](https://english.news.cn/20261006/5f57048bb3574fc9ae0d31bc1ffc82a6/c.html) quotes Wang afterwards: \"I didn't handle some opportunity balls particularly well, and there were some unforced errors.\"",
        "Why it matters: Wang is the favorite in a women's draw without much resistance at the top, so any wobble is news. Other round-of-32 results: Shi Xunyao beat Poland's Natalia Bajor 13-11, 11-7, 11-9, Wang Yidi beat Cheng I-Ching 15-13, 11-9, 2-11, 11-7, and Japan's Miwa Harimoto beat Hong Kong's Su Tsz Tung 11-5, 13-15, 11-6, 11-5.",
      ],
    },
    {
      heading: "Lebrun survives an all-French battle",
      blocks: [
        "[Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun), the top seed since Wang Chuqin and Lin Shidong withdrew injured (see our [China Smash preview](/blog/china-smash-2026-beijing-table-tennis-preview)), lost the first game 9-11 to Flavien Coton, who then held two game points in the second. Lebrun saved them, won 14-12 and closed out 11-9, 11-4.",
        "Also through to the last 16 was Chinese Taipei's [Lin Yun-Ju](https://en.wikipedia.org/wiki/Lin_Yun-ju), who survived a five-game match against China's Huang Youzheng in which Huang had two match points.",
      ],
    },
    {
      heading: "Wen Ruibo stops Duda, Harimoto fights back",
      image: harimotoImage,
      blocks: [
        "Benedikt Duda (Germany) had beaten England's Tom Jarvis 3-2 in the round of 64 (12-14, 11-3, 9-11, 11-9, 11-6), according to [Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/wtt-china-smash-2026/). The next day 19-year-old Wen Ruibo beat him 11-6, 11-8, 11-7.",
        "Japan's [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) lost the first two games to Jonathan Groth, 9-11 and 7-11, then won three straight to take the match 3-2.",
        "In mixed doubles, Huang Youzheng and Chen Yi advanced 11-8, 11-6, 11-7 and now face Japan's Sora Matsushima and Miwa Harimoto.",
      ],
    },
    {
      heading: "What to watch next",
      blocks: [
        "Rankings after the event will matter: as of September 14, Wang Chuqin was world No. 1 on 8,157 points, with Lebrun second on 7,479 and Matsushima third on 6,930, according to the [ITTF ranking](https://en.wikipedia.org/wiki/ITTF_World_Ranking). A deep run for Lebrun with Wang Chuqin out could change that. Follow the bracket on [Wikipedia](https://en.wikipedia.org/wiki/China_Smash_2026) or [World Table Tennis](https://www.worldtabletennis.com).",
        "After Beijing: the Youth Contender in Lignano (October 21-27) and the Parkinson's and Alzheimer's world championships in Shanghai (October 20-25).",
      ],
    },
    {
      heading: "The lesson for your own matches",
      blocks: [
        "Batra won a game off the world's top-seeded player by playing the big points better for one game. You can do the same at club level, but only if you know where your points go. Log your matches in [Ping Pong & Table Tennis Log](/) and see which games you lose from 9-9. Then practice the shots that decide close games: [drills](/drills) for your third-ball attack, new options from the [serve encyclopedia](/serves), and reading incoming [spin](/spins). Not sure what you are facing? Try the [quiz](/quiz).",
      ],
    },
  ],
  sources: [
    { label: "Xinhua: Wang Manyu holds off tricky Batra as Lebrun, Lin survive scares at WTT China Smash", url: "https://english.news.cn/20261006/5f57048bb3574fc9ae0d31bc1ffc82a6/c.html" },
    { label: "Table Tennis England: WTT China Smash 2026", url: "https://www.tabletennisengland.co.uk/news/2026/wtt-china-smash-2026/" },
    { label: "Wikipedia: China Smash 2026", url: "https://en.wikipedia.org/wiki/China_Smash_2026" },
    { label: "Wikipedia: ITTF World Ranking", url: "https://en.wikipedia.org/wiki/ITTF_World_Ranking" },
    { label: "Olympics.com: China Smash 2026 top stars and how to watch", url: "https://www.olympics.com/en/news/table-tennis-china-smash-2026-top-stars-watch-live" },
  ],
},
  {
  slug: "china-smash-2026-beijing-table-tennis-preview",
  topic: "previews",
  title: "China Smash 2026: Lebrun Leads Beijing Draw as Wang Chuqin and Lin Shidong Withdraw",
    seoTitle: "China Smash 2026 Draw: Lebrun Leads, Wang & Lin Withdraw",
  description:
    "WTT China Smash 2026 in Beijing: Lebrun is top seed after Wang Chuqin and Lin Shidong pulled out, with $2M prize money, 2,000 ranking points and early upsets.",
  published: "2026-10-05",
  readMinutes: 4,
  keywords: [
    "China Smash 2026",
    "WTT China Smash Beijing",
    "Felix Lebrun",
    "Wang Manyu",
    "Sun Yingsha",
    "table tennis news",
    "WTT Grand Smash",
    "ping pong news",
  ],
  hero: lebrunHero,
  intro:
    "The last big WTT event of the season is under way in Beijing, and the draw just lost its two biggest stars. Wang Chuqin and Lin Shidong have both withdrawn injured, which hands France's Félix Lebrun the No. 1 seed and a very open path to 2,000 ranking points. Here is what you need to know before the main draw hits full speed.",
  takeaways: [
    "**WTT China Smash runs October 1-11** at Shougang Park in Beijing, with the main draw from October 4.",
    "**Wang Chuqin and Lin Shidong withdrew injured**, so Félix Lebrun is now the top men's seed.",
    "**Wang Manyu and Sun Yingsha are the top two women's seeds**, with China holding six of the top nine.",
    "**The winners collect 2,000 ranking points**, and the singles champions take home $135,000.",
    "**English qualifiers fell early**, including Liam Pitchford and Tin-Tin Ho.",
  ],
  sections: [
    {
      heading: "Lebrun is the man to beat",
      image: lebrunInline,
      blocks: [
        "With Wang Chuqin and Lin Shidong out through injury, [Félix Lebrun](https://en.wikipedia.org/wiki/F%C3%A9lix_Lebrun) is the No. 1 seed in men's singles, followed by Japan's [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima), [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto) and Sweden's Truls Möregårdh. Both Japanese players arrive on a high after the Asian Games, which we covered in our [Asian Games recap](/blog/asian-games-2026-table-tennis-recap).",
        "Why it matters: Wang Chuqin was the defending champion and the world No. 1 coming into the event, so his absence reshuffles the rankings race as well as the trophy picture. [Olympics.com's preview](https://www.olympics.com/en/news/table-tennis-china-smash-2026-top-stars-watch-live) calls the China Smash the last major of the WTT circuit season.",
      ],
    },
    {
      heading: "Women's draw: Wang Manyu and Sun Yingsha lead",
      blocks: [
        "In the women's singles, [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) is seeded first and [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) second, followed by Japan's Miwa Harimoto and China's Kuai Man. China has six of the top nine women in the field. Wang Manyu beat Sun 4-2 in the Asian Games final last week, so the rematch everyone wants is a semifinal at the earliest.",
      ],
    },
    {
      heading: "What is at stake",
      blocks: [
        "China Smash is a WTT Grand Smash, the top tier of the circuit, and the numbers show it:",
        {
          list: [
            "**Prize money:** US$2,050,000 in total, with $135,000 for each singles winner and $68,000 for the finalists.",
            "**Ranking points:** 2,000 for the singles winner, 1,400 for the finalist, 900 for a semifinalist and 580 for a quarterfinalist.",
            "**Venue:** Shougang Park in Shijingshan, Beijing, with qualifying from October 1 and the main draw from October 4 to 11.",
          ],
        },
        "Draws, schedules and live streams are on [World Table Tennis](https://www.worldtabletennis.com), and the [China Smash 2026 Wikipedia page](https://en.wikipedia.org/wiki/China_Smash_2026) tracks the bracket as it fills in.",
      ],
    },
    {
      heading: "Early upsets: England's hopes end in qualifying",
      image: arenaImage,
      blocks: [
        "The qualifiers produced some tight finishes. [Table Tennis England](https://www.tabletennisengland.co.uk/news/2026/wtt-china-smash-2026/) reports that Liam Pitchford beat Edward Ly 11-4, 11-7, 5-11, 11-9 and Maciej Kubik 11-5, 11-3, 11-8, before losing a five-game thriller to Belgium's Cedric Nuytinck (world No. 59) 11-9, 11-5, 3-11, 8-11, 11-4.",
        "Tin-Tin Ho beat Chile's Paulina Vega 11-5, 11-3, 11-9, then lost in five to France's Audrey Zarif (world No. 105), 10-12, 7-11, 13-11, 11-7, 11-3, after leading two games to nil. Connor Green also went out in round one, losing 3-2 to Egypt's Youssef Abdelaziz. Lesson for everyone: leading 2-0 means nothing at this level.",
      ],
    },
    {
      heading: "More table tennis coming up",
      blocks: [
        {
          list: [
            "**WTT Champions Montpellier:** October 27 to November 1.",
            "**WTT Feeder Chennai:** October 28 to November 1.",
            "**WTT Youth Contender Lignano:** October 21-27.",
          ],
        },
        "Check the [ITTF events calendar](https://www.ittf.com/2026-events-calendar/) in case dates change.",
      ],
    },
    {
      heading: "Learn from Pitchford and Ho: how to close a match",
      blocks: [
        "Losing from 2-0 up or 2-1 up is the most common way club players give away matches too. Log your games in [Ping Pong & Table Tennis Log](/) and check whether your losses come in deciding games, and against which opponents. Then work on the fix: sharpen your third-ball attack with a few [training drills](/drills), add a surprise from the [serve encyclopedia](/serves), and make sure you understand the [spin](/spins) coming back at you. Test yourself with the [serve quiz](/quiz).",
      ],
    },
  ],
  sources: [
    { label: "Olympics.com: China Smash 2026 top stars and how to watch", url: "https://www.olympics.com/en/news/table-tennis-china-smash-2026-top-stars-watch-live" },
    { label: "Wikipedia: China Smash 2026", url: "https://en.wikipedia.org/wiki/China_Smash_2026" },
    { label: "Table Tennis England: WTT China Smash 2026", url: "https://www.tabletennisengland.co.uk/news/2026/wtt-china-smash-2026/" },
    { label: "Butterfly: China Smash, Japan brings momentum to Beijing", url: "https://butterflyonline.com/china-smash-japan-brings-momentum-to-beijing/" },
    { label: "PingSunday: China Smash 2026 players, schedule and prize money", url: "https://pingsunday.com/china-smash-2026-players-schedule-prize-money-and-ranking-points/" },
    { label: "ITTF 2026 events calendar", url: "https://www.ittf.com/2026-events-calendar/" },
  ],
},
  {
  slug: "asian-games-2026-table-tennis-recap",
  topic: "results",
  title: "Table Tennis News: Japan Stuns China, Lin Shidong Wins Three Golds at the 2026 Asian Games",
    seoTitle: "Asian Games 2026 Table Tennis: Japan Upset & Lin’s Three Golds",
  description:
    "Asian Games 2026 table tennis recap: Japan's men end China's gold streak, Lin Shidong and Wang Manyu take singles titles, plus the WTT events to watch in October.",
  published: "2026-10-03",
  readMinutes: 5,
  keywords: [
    "table tennis news",
    "Asian Games 2026 table tennis",
    "Aichi-Nagoya Asian Games",
    "Lin Shidong",
    "Wang Manyu",
    "WTT Champions Montpellier",
    "ping pong news",
  ],
  hero,
  intro:
    "One week, seven gold medals, and one result nobody saw coming. The Aichi-Nagoya Asian Games just wrapped up its table tennis programme, and Japan's men won Asian Games team gold for the first time since 1966, beating China to do it. Here is the full recap, the upset that stole the quarterfinals, and what to watch next.",
  takeaways: [
    "**Japan's men won team gold**, ending China's eight-title streak at the Asian Games.",
    "**China still won 6 of 7 golds**, with Lin Shidong taking three on his Asian Games debut.",
    "**Wang Manyu beat Sun Yingsha 4-2** in an all-Chinese women's singles final.",
    "**World No. 344 Noshad Alamiyan stunned world No. 4 Tomokazu Harimoto** in the quarterfinals.",
    "**Next up:** WTT Champions Montpellier starts October 27.",
  ],
  sections: [
    {
      heading: "Japan's men beat China for team gold",
      blocks: [
        "The headline result came in the men's team event on September 24 at Sky Hall Toyota. **Japan beat China**, with [Sora Matsushima](https://en.wikipedia.org/wiki/Sora_Matsushima) winning the deciding match 3-1 against Wen Ruibo.",
        "It was Japan's first Asian Games men's team title since Bangkok 1966, and it ended China's run of eight straight titles in the event. China did win the women's team gold, so the evening ended with the old order restored on one side of the draw and shaken on the other.",
      ],
    },
    {
      heading: "China still took six of seven golds",
      blocks: [
        "The men's team final was the only gold China missed. Across the individual events the results were:",
        {
          list: [
            "**Men's singles:** [Lin Shidong](https://en.wikipedia.org/wiki/Lin_Shidong) beat defending champion [Wang Chuqin](https://en.wikipedia.org/wiki/Wang_Chuqin) in an all-Chinese final.",
            "**Women's singles:** [Wang Manyu](https://en.wikipedia.org/wiki/Wang_Manyu) beat [Sun Yingsha](https://en.wikipedia.org/wiki/Sun_Yingsha) 4-2, again an all-Chinese final.",
            "**Mixed doubles:** Lin Shidong and Kuai Man beat Wang Chuqin and Sun Yingsha 4-0 (11-9, 13-11, 11-9, 11-9).",
            "**Women's doubles:** Kuai Man and Wang Manyu beat Japan's Miwa Harimoto and Hina Hayata 4-0.",
          ],
        },
        "Lin Shidong won three titles on his Asian Games debut, and Kuai Man collected three of her own. For the full draw, see the [Asian Games table tennis page on Wikipedia](https://en.wikipedia.org/wiki/Table_tennis_at_the_2026_Asian_Games) and the [PingSunday results tracker](https://pingsunday.com/2026-asian-games-table-tennis-schedules-and-results/).",
      ],
    },
    {
      heading: "The upset of the week: Alamiyan beats Harimoto",
      image: harimotoImage,
      blocks: [
        "In the men's singles quarterfinals, Iran's **Noshad Alamiyan**, ranked 344th in the world, beat Japan's [Tomokazu Harimoto](https://en.wikipedia.org/wiki/Tomokazu_Harimoto), ranked fourth, 4-3. Harimoto's exit came two days after Japan's team triumph, and it is a reminder of how thin the margin is in a best-of-seven: a ranking gap of 340 places can disappear in one hot game.",
        "It was not the only Japanese disappointment in the singles. Matsushima, the hero of the team final, lost 4-2 to Lin Shidong in the quarterfinals.",
      ],
    },
    {
      heading: "Women's singles: Wang Manyu takes gold",
      image: wangManyuImage,
      blocks: [
        "The women's draw was a Chinese affair at the sharp end. Wang Manyu beat Sun Yingsha 4-2 for the singles title, then added the women's doubles with Kuai Man. Japan's Hina Hayata and Miwa Harimoto were the best of the rest, reaching the singles semifinals and the doubles final.",
      ],
    },
    {
      heading: "What to watch in October",
      blocks: [
        {
          list: [
            "**WTT Champions Montpellier:** October 27 to November 1.",
            "**WTT Feeder Chennai:** October 28 to November 1.",
            "**WTT Youth Contenders:** Houston (October 18-21), Lignano and Senec (October 21-27), Chennai (October 23-26) and Szombathely (October 29 to November 1).",
          ],
        },
        "Streams, draws and rankings are on [World Table Tennis](https://www.worldtabletennis.com), and the [ITTF events calendar](https://www.ittf.com/2026-events-calendar/) has the full schedule. Dates can change, so check before you plan to watch.",
      ],
    },
    {
      heading: "Steal one idea from the pros this week",
      blocks: [
        "Alamiyan's win is a case study in preparation: a lower-ranked player who knows an opponent's habits can take the match to a seventh game. You do not need a coach to do that. Log your matches and opponents in [Ping Pong & Table Tennis Log](/), and you will see which serves, spins and patterns decide your own results.",
        "Want a new weapon? Browse the [serve encyclopedia](/serves) for the serves the pros use, learn the [spins](/spins), or run one of the free [training drills](/drills) before your next session. Quick test of your knowledge: take the [serve quiz](/quiz).",
      ],
    },
  ],
  sources: [
    { label: "Xinhua: Asian Games table tennis, September 26", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
    { label: "China Daily: Wang beats Sun to win women's singles gold", url: "https://www.chinadailyhk.com/hk/article/640211" },
    { label: "China Daily: China takes six table tennis golds", url: "https://www.chinadailyasia.com/hk/article/640271" },
    { label: "SCMP: Japan men stun China to claim team gold", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
    { label: "ITTF 2026 events calendar", url: "https://www.ittf.com/2026-events-calendar/" },
  ],
}],
  es: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Noticias de Tenis de Mesa: Japón sorprende a China y Lin Shidong gana tres oros en los Juegos Asiáticos 2026",
    seoTitle: "Tenis de Mesa: Japón y Lin Shidong en los Juegos Asiáticos 2026",
      description:
        "Resumen de tenis de mesa de los Juegos Asiáticos 2026: el equipo masculino de Japón corta la racha de China, Lin Shidong y Wang Manyu ganan en individuales, y los torneos WTT de octubre.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "noticias de tenis de mesa",
        "Juegos Asiáticos 2026 tenis de mesa",
        "Juegos Asiáticos Aichi-Nagoya",
        "Lin Shidong",
        "Wang Manyu",
        "WTT Champions Montpellier",
        "noticias de ping pong",
      ],
      hero,
      intro:
        "El mundo del tenis de mesa se concentró la última semana en Nagoya, donde los Juegos Asiáticos de Aichi-Nagoya dejaron una de las mayores sorpresas por equipos en décadas. Esto es lo que ocurrió, quiénes ganaron y qué torneos seguir próximamente.",
      takeaways: [
        "**El equipo masculino de Japón ganó el oro**, cortando la racha de ocho títulos consecutivos de China.",
        "**China aun así se llevó 6 de los 7 oros**, con Lin Shidong logrando tres en su debut en los Juegos Asiáticos.",
        "**Wang Manyu venció a Sun Yingsha por 4-2** en una final individual femenina íntegramente china.",
        "**El número 344 del mundo Noshad Alamiyan sorprendió al número 4 Tomokazu Harimoto** en cuartos.",
        "**Próxima cita:** el WTT Champions Montpellier arranca el 27 de octubre.",
      ],
      sections: [
        {
          heading: "Japón vence a China en la final masculina por equipos",
          blocks: [
            "El resultado más destacado se produjo en la prueba masculina por equipos el 24 de septiembre en el Sky Hall Toyota. **Japón superó a China**, con Sora Matsushima ganando el partido decisivo por 3-1 ante Wen Ruibo.",
            "Fue el primer título por equipos masculino de Japón en unos Juegos Asiáticos desde Bangkok 1966, rompiendo una racha china de ocho oros consecutivos en esta modalidad. China, por su parte, revalidó el oro en la prueba femenina por equipos.",
          ],
        },
        {
          heading: "China suma seis de los siete oros en juego",
          blocks: [
            "La final masculina por equipos fue el único oro que se le escapó a la delegación china. En las pruebas individuales y de dobles, estos fueron los resultados:",
            {
              list: [
                "**Individual masculino:** Lin Shidong superó al campeón defensor Wang Chuqin en una final íntegramente china.",
                "**Individual femenino:** Wang Manyu venció a Sun Yingsha por 4-2, en otra final entre compatriotas.",
                "**Dobles mixto:** Lin Shidong y Kuai Man derrotaron a Wang Chuqin y Sun Yingsha por 4-0 (11-9, 13-11, 11-9, 11-9).",
                "**Dobles femenino:** Kuai Man y Wang Manyu se impusieron a las japonesas Miwa Harimoto y Hina Hayata por 4-0.",
              ],
            },
            "Lin Shidong se colgó tres oros en su debut en unos Juegos Asiáticos, al igual que su compañera Kuai Man.",
          ],
        },
        {
          heading: "La sorpresa individual: Alamiyan elimina a Harimoto",
          image: harimotoImage,
          blocks: [
            "En los cuartos de final de individual masculino, el iraní **Noshad Alamiyan**, número 344 del ranking mundial, derrotó al japonés Tomokazu Harimoto, cuarto del mundo, por 4-3. La eliminación de Harimoto llegó pocos días después del triunfo histórico de su equipo y demuestra lo ajustados que son los márgenes al mejor de siete sets.",
          ],
        },
        {
          heading: "Individual femenino: Wang Manyu se lleva el oro",
          image: wangManyuImage,
          blocks: [
            "El cuadro femenino fue un duelo plenamente chino en su fase final. Wang Manyu superó a Sun Yingsha por 4-2 para alzarse con el título individual, sumando luego el dobles femenino con Kuai Man. Las japonesas Hina Hayata y Miwa Harimoto fueron las mejores del resto, alcanzando las semifinales individuales y la final de dobles.",
          ],
        },
        {
          heading: "Qué torneos seguir en octubre",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier:** del 27 de octubre al 1 de noviembre.",
                "**WTT Feeder Chennai:** del 28 de octubre al 1 de noviembre.",
                "**WTT Youth Contenders:** Houston (18-21 de octubre), Lignano y Senec (21-27 de octubre), Chennai (23-26 de octubre) y Szombathely (29 de octubre al 1 de noviembre).",
              ],
            },
            "Las fechas proceden de los calendarios oficiales de la ITTF y WTT y pueden variar, por lo que te recomendamos revisar el calendario oficial antes de planear verlos.",
          ],
        },
        {
          heading: "Aprende de los profesionales: qué aplicar a tu juego esta semana",
          blocks: [
            "La victoria de Alamiyan es un gran caso de estudio sobre preparación táctica: un jugador con menor ranking que conoce a fondo las tendencias de su rival puede forzar un séptimo set. No necesitas un entrenador para registrar tus partidos y rivales en [Ping Pong y Tenis de Mesa](/); así podrás identificar qué saques, efectos y jugadas marcan la diferencia en tus propios resultados.",
            "Si quieres incorporar un saque nuevo, consulta la [enciclopedia de saques](/serves) o practica con los [planes de entrenamiento](/drills) gratuitos.",
          ],
        },
      ],
      sources: [
        { label: "Xinhua: Tenis de mesa en los Juegos Asiáticos, 26 de septiembre", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily: Wang vence a Sun para ganar el oro individual femenino", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily: China cosecha seis oros en tenis de mesa", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: El equipo masculino de Japón sorprende a China", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "Calendario de eventos ITTF 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  de: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Tischtennis-News: Japan schlägt China sensationell, Lin Shidong holt dreimal Gold bei den Asienspielen 2026",
    seoTitle: "Tischtennis: Japan und Lin Shidong bei den Asienspielen 2026",
      description:
        "Tischtennis bei den Asienspielen 2026: Japans Herren beenden Chinas Gold-Serie im Team, Lin Shidong und Wang Manyu gewinnen die Einzeltitel, plus die WTT-Turniere im Oktober.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "Tischtennis News",
        "Asienspiele 2026 Tischtennis",
        "Aichi-Nagoya Asienspiele",
        "Lin Shidong",
        "Wang Manyu",
        "WTT Champions Montpellier",
        "Ping Pong News",
      ],
      hero,
      intro:
        "Die Tischtenniswelt blickte in der vergangenen Woche nach Nagoya, wo die Asienspiele von Aichi-Nagoya eine der größten Team-Sensationen der letzten Jahrzehnte boten. Hier ist der komplette Rückblick, die Überraschungen und worauf Sie sich im Oktober freuen können.",
      takeaways: [
        "**Japans Herren holten Team-Gold** und beendeten Chinas Serie von acht Titeln in Folge.",
        "**China gewann dennoch 6 von 7 Goldmedaillen**, Lin Shidong glänzte mit dreimal Gold bei seinem Asienspiele-Debüt.",
        "**Wang Manyu besiegte Sun Yingsha mit 4:2** in einem rein chinesischen Einzelfinale der Damen.",
        "**Die Nr. 344 der Welt Noshad Alamiyan schockte die Nr. 4 Tomokazu Harimoto** im Viertelfinale.",
        "**Als Nächstes:** WTT Champions Montpellier ab 27. Oktober.",
      ],
      sections: [
        {
          heading: "Japans Herren bezwingen China und holen Team-Gold",
          blocks: [
            "Das herausragende Ergebnis fiel am 24. September in der Sky Hall Toyota: **Japan besiegte China** im Finale des Herren-Teamwettbewerbs, nachdem Sora Matsushima das entscheidende Einzel mit 3:1 gegen Wen Ruibo gewann.",
            "Es war Japans erster Mannschaftstitel bei den Asienspielen seit Bangkok 1966 und beendete eine Serie von acht chinesischen Triumphen in Folge. Bei den Damen sicherte sich China souverän den Mannschaftstitel.",
          ],
        },
        {
          heading: "China sichert sich sechs von sieben Goldmedaillen",
          blocks: [
            "Das Herren-Team war das einzige Gold, das China verpasste. In den Einzel- und Doppelwettbewerben dominierten die chinesischen Stars:",
            {
              list: [
                "**Herreneinzel:** Lin Shidong schlug Titelverteidiger Wang Chuqin im Finale.",
                "**Dameneinzel:** Wang Manyu setzte sich mit 4:2 gegen Sun Yingsha durch.",
                "**Mixed-Doppel:** Lin Shidong und Kuai Man besiegten Wang Chuqin und Sun Yingsha mit 4:0 (11:9, 13:11, 11:9, 11:9).",
                "**Damendoppel:** Kuai Man und Wang Manyu schlugen die Japanerinnen Miwa Harimoto und Hina Hayata mit 4:0.",
              ],
            },
            "Lin Shidong gewann bei seinem Asienspiele-Debüt gleich drei Titel, ebenso wie Kuai Man.",
          ],
        },
        {
          heading: "Die Sensation der Woche: Alamiyan schlägt Harimoto",
          image: harimotoImage,
          blocks: [
            "Im Viertelfinale des Herreneinzels besiegte der Iraner **Noshad Alamiyan** (Weltrangliste Nr. 344) überraschend Japans Topstar Tomokazu Harimoto (Nr. 4 der Welt) mit 4:3. Diese Niederlage zeigt eindrucksvoll, wie eng die Weltspitze über sieben Sätze beieinander liegt.",
          ],
        },
        {
          heading: "Dameneinzel: Wang Manyu holt Gold",
          image: wangManyuImage,
          blocks: [
            "Die Damenkonkurrenz war in der entscheidenden Phase eine rein chinesische Angelegenheit. Wang Manyu bezwang Sun Yingsha mit 4:2 und holte im Doppel mit Kuai Man ein weiteres Gold. Hina Hayata und Miwa Harimoto aus Japan überzeugten als Halbfinalistinnen im Einzel und Finalistinnen im Doppel.",
          ],
        },
        {
          heading: "Turnier-Vorschau für Oktober",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier:** 27. Oktober bis 1. November.",
                "**WTT Feeder Chennai:** 28. Oktober bis 1. November.",
                "**WTT Youth Contenders:** Houston (18.–21. Oktober), Lignano und Senec (21.–27. Oktober), Chennai (23.–26. Oktober) und Szombathely (29. Oktober bis 1. November).",
              ],
            },
            "Die Termine basieren auf dem ITTF- und WTT-Turnierkalender. Bitte prüfen Sie vorab die aktuellen Spielzeiten.",
          ],
        },
        {
          heading: "Tipp für dein eigenes Training",
          blocks: [
            "Alamiyans Überraschungssieg zeigt, was taktische Spielvorbereitung ausmacht: Wer die Gewohnheiten des Gegners studiert, kann auch gegen Favoriten punkten. Mit dem [Tischtennis Trainingstagebuch](/) erfassen Sie Ihre Matches und Gegner ganz einfach und erkennen eigene Stärken und Schwächen.",
            "Möchten Sie einen neuen Aufschlag lernen? Werfen Sie einen Blick in die [Aufschlag-Enzyklopädie](/serves) oder nutzen Sie unsere kostenlosen [Trainingsübungen](/drills).",
          ],
        },
      ],
      sources: [
        { label: "Xinhua: Asienspiele Tischtennis, 26. September", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily: Wang schlägt Sun und gewinnt Einzelgold", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily: China holt sechs Tischtennis-Goldmedaillen", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: Japans Herren überraschen China", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "ITTF Turnierkalender 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  fr: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Actualités Tennis de Table : Le Japon surprend la Chine, Lin Shidong s'offre trois médailles d'or aux Jeux asiatiques 2026",
    seoTitle: "Tennis de table : Japon et Lin Shidong aux Jeux asiatiques 2026",
      description:
        "Bilan du tennis de table aux Jeux asiatiques 2026 : l'équipe masculine du Japon brise l'hégémonie chinoise, Lin Shidong et Wang Manyu titrés en simple, et les tournois WTT d'octobre.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "actualités tennis de table",
        "Jeux asiatiques 2026 tennis de table",
        "Jeux asiatiques Aichi-Nagoya",
        "Lin Shidong",
        "Wang Manyu",
        "WTT Champions Montpellier",
        "ping pong actualités",
      ],
      hero,
      intro:
        "La planète tennis de table était réunie à Nagoya la semaine passée pour les Jeux asiatiques d'Aichi-Nagoya, théâtre d'un immense coup de théâtre par équipes. Retrouvez ici tous les résultats marquants et le calendrier d'octobre.",
      takeaways: [
        "**Les messieurs japonais remportent l'or par équipes**, mettant fin à 8 titres consécutifs de la Chine.",
        "**La Chine s'adjuge tout de même 6 des 7 médailles d'or**, avec un triplé pour Lin Shidong.",
        "**Wang Manyu bat Sun Yingsha 4-2** lors d'une finale individuelle dames 100 % chinoise.",
        "**Le 344e mondial Noshad Alamiyan surprend le 4e Tomokazu Harimoto** en quarts de finale.",
        "**Prochain rendez-vous :** le WTT Champions Montpellier débute le 27 octobre.",
      ],
      sections: [
        {
          heading: "Les messieurs japonais dominent la Chine pour l'or par équipes",
          blocks: [
            "Le résultat choc a eu lieu le 24 septembre au Sky Hall Toyota : **le Japon a battu la Chine** en finale par équipes hommes, Sora Matsushima offrant le point décisif 3-1 face à Wen Ruibo.",
            "C'est le premier sacre par équipes masculin du Japon aux Jeux asiatiques depuis Bangkok 1966, mettant un terme à une série de huit titres consécutifs pour la Chine. La Chine a quant à elle remporté l'or par équipes chez les dames.",
          ],
        },
        {
          heading: "La Chine rafle six des sept médailles d'or",
          blocks: [
            "L'épreuve par équipes masculine aura été le seul titre échappant à la Chine. Dans les épreuves individuelles :",
            {
              list: [
                "**Simple messieurs :** Lin Shidong s'impose face au tenant du titre Wang Chuqin.",
                "**Simple dames :** Wang Manyu bat Sun Yingsha 4-2 dans une finale 100 % chinoise.",
                "**Double mixte :** Lin Shidong et Kuai Man battent Wang Chuqin et Sun Yingsha 4-0 (11-9, 13-11, 11-9, 11-9).",
                "**Double dames :** Kuai Man et Wang Manyu dominent les Japonaises Miwa Harimoto et Hina Hayata 4-0.",
              ],
            },
            "Lin Shidong remporte trois médailles d'or pour ses premiers Jeux asiatiques, tout comme Kuai Man.",
          ],
        },
        {
          heading: "La sensation : Alamiyan élimine Harimoto",
          image: harimotoImage,
          blocks: [
            "En quarts de finale du simple messieurs, l'Iranien **Noshad Alamiyan** (344e mondial) a éliminé le Japonais Tomokazu Harimoto (4e mondial) au terme d'un match haletant en sept manches (4-3).",
          ],
        },
        {
          heading: "Simple dames : Wang Manyu s'offre l'or",
          image: wangManyuImage,
          blocks: [
            "Le tableau féminin s'est joué entre Chinoises au sommet. Wang Manyu a battu Sun Yingsha 4-2 pour le titre en simple, avant de décrocher le double dames avec Kuai Man. Les Japonaises Hina Hayata et Miwa Harimoto ont réalisé un beau parcours, atteignant les demi-finales en simple et la finale en double.",
          ],
        },
        {
          heading: "Les compétitions à suivre en octobre",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier :** du 27 octobre au 1er novembre.",
                "**WTT Feeder Chennai :** du 28 octobre au 1er novembre.",
                "**WTT Youth Contenders :** Houston (18-21 octobre), Lignano et Senec (21-27 octobre), Chennai (23-26 octobre) et Szombathely (29 octobre au 1er novembre).",
              ],
            },
            "Les dates officielles sont issues des calendriers ITTF et WTT.",
          ],
        },
        {
          heading: "Le conseil des pros pour votre entraînement",
          blocks: [
            "La victoire d'Alamiyan montre l'importance de l'analyse tactique. Dans [Tennis de table & Ping Pong](/), notez vos matchs et adversaires pour identifier vos schémas gagnants.",
            "Envie de perfectionner un service ? Explorez notre [encyclopédie des services](/serves) ou testez nos [plans d'entraînement](/drills) gratuits.",
          ],
        },
      ],
      sources: [
        { label: "Xinhua : Tennis de table aux Jeux asiatiques, 26 septembre", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily : Wang bat Sun et remporte l'or en simple", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily : La Chine remporte six médailles d'or", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP : L'équipe masculine du Japon surprend la Chine", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "Calendrier des événements ITTF 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  it: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Notizie Tennis Tavolo: Il Giappone batte la Cina, Lin Shidong vince tre ori ai Giochi Asiatici 2026",
    seoTitle: "Tennis Tavolo: Giappone e Lin Shidong ai Giochi Asiatici 2026",
      description:
        "Resoconto del tennistavolo ai Giochi Asiatici 2026: la squadra maschile giapponese interrompe il dominio cinese, Lin Shidong e Wang Manyu campioni nel singolo, e i tornei WTT di ottobre.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "notizie tennis tavolo",
        "Giochi Asiatici 2026 tennistavolo",
        "Giochi Asiatici Aichi-Nagoya",
        "Lin Shidong",
        "Wang Manyu",
        "WTT Champions Montpellier",
        "ping pong notizie",
      ],
      hero,
      intro:
        "Il mondo del tennistavolo ha vissuto una settimana straordinaria a Nagoya, dove i Giochi Asiatici di Aichi-Nagoya hanno regalato una delle più grandi sorprese a squadre della storia recente. Ecco tutti i verdetti e i tornei da non perdere ad ottobre.",
      takeaways: [
        "**La nazionale maschile del Giappone conquista l'oro**, interrompendo una striscia di 8 titoli della Cina.",
        "**La Cina vince comunque 6 ori su 7**, con Lin Shidong che ne porta a casa tre al debutto.",
        "**Wang Manyu supera Sun Yingsha 4-2** in una finale singolare femminile tutta cinese.",
        "**Il n. 344 del mondo Noshad Alamiyan sorprende il n. 4 Tomokazu Harimoto** ai quarti di finale.",
        "**Prossimo appuntamento:** WTT Champions Montpellier al via il 27 ottobre.",
      ],
      sections: [
        {
          heading: "Il Giappone maschile batte la Cina per l'oro a squadre",
          blocks: [
            "Il risultato più clamoroso è arrivato il 24 settembre allo Sky Hall Toyota: **il Giappone ha battuto la Cina** nella finale a squadre maschile, grazie alla vittoria decisiva di Sora Matsushima per 3-1 su Wen Ruibo.",
            "Per il Giappone è il primo titolo a squadre maschile ai Giochi Asiatici da Bangkok 1966, mettendo fine a una serie di otto vittorie consecutive della Cina. Nel torneo femminile, la Cina ha conquistato l'oro.",
          ],
        },
        {
          heading: "La Cina si aggiudica sei delle sette medaglie d'oro",
          blocks: [
            "La gara a squadre maschile è stata l'unico oro mancato dalla Cina. Nei tabelloni individuali:",
            {
              list: [
                "**Singolare maschile:** Lin Shidong supera il campione in carica Wang Chuqin in finale.",
                "**Singolare femminile:** Wang Manyu batte Sun Yingsha 4-2 in un derby cinese.",
                "**Doppio misto:** Lin Shidong e Kuai Man superano Wang Chuqin e Sun Yingsha 4-0 (11-9, 13-11, 11-9, 11-9).",
                "**Doppio femminile:** Kuai Man e Wang Manyu battono le giapponesi Miwa Harimoto e Hina Hayata 4-0.",
              ],
            },
            "Lin Shidong ha vinto tre medaglie d'oro al suo debutto ai Giochi Asiatici, così come Kuai Man.",
          ],
        },
        {
          heading: "La sorpresa individuale: Alamiyan supera Harimoto",
          image: harimotoImage,
          blocks: [
            "Nei quarti di finale del singolare maschile, l'iraniano **Noshad Alamiyan** (n. 344 del ranking mondiale) ha superato il giapponese Tomokazu Harimoto (n. 4 al mondo) al settimo set (4-3).",
          ],
        },
        {
          heading: "Singolare femminile: Wang Manyu conquista l'oro",
          image: wangManyuImage,
          blocks: [
            "Il tabellone femminile è stato un affare tutto cinese nella fase calda. Wang Manyu ha battuto Sun Yingsha 4-2 per il titolo del singolare, conquistando poi anche il doppio femminile con Kuai Man. Le giapponesi Hina Hayata e Miwa Harimoto si sono distinte raggiungendo le semifinali in singolare e la finale di doppio.",
          ],
        },
        {
          heading: "I tornei da seguire a ottobre",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier:** dal 27 ottobre al 1° novembre.",
                "**WTT Feeder Chennai:** dal 28 ottobre al 1° novembre.",
                "**WTT Youth Contenders:** Houston (18-21 ottobre), Lignano e Senec (21-27 ottobre), Chennai (23-26 ottobre) e Szombathely (29 ottobre al 1° novembre).",
              ],
            },
            "Gli orari e le dirette sono disponibili su World Table Tennis e sul calendario ufficiale ITTF.",
          ],
        },
        {
          heading: "Un consiglio dai campioni per il tuo gioco",
          blocks: [
            "La vittoria di Alamiyan è una lezione di preparazione strategica: conoscere le abitudini del rivale fa la differenza. Con [Ping Pong & Tennis Tavolo](/), registra partite e avversari per affinare la tua tattica.",
            "Vuoi arricchire il tuo servizio? Consulta l'[enciclopedia dei servizi](/serves) o allenati con i nostri [programmi di allenamento](/drills) gratuiti.",
          ],
        },
      ],
      sources: [
        { label: "Xinhua: Tennistavolo ai Giochi Asiatici, 26 settembre", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily: Wang batte Sun e vince l'oro nel singolare", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily: La Cina vince sei ori nel tennistavolo", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: Il Giappone maschile batte a sorpresa la Cina", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "Calendario eventi ITTF 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  pt: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Notícias de Tênis de Mesa: Japão surpreende a China e Lin Shidong conquista três ouros nos Jogos Asiáticos 2026",
    seoTitle: "Tênis de Mesa: Japão e Lin Shidong nos Jogos Asiáticos 2026",
      description:
        "Resumo do tênis de mesa nos Jogos Asiáticos 2026: equipe masculina do Japão quebra hegemonia chinesa, Lin Shidong e Wang Manyu levam o ouro no individual, e os torneios WTT de outubro.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "notícias de tênis de mesa",
        "Jogos Asiáticos 2026 tênis de mesa",
        "Jogos Asiáticos Aichi-Nagoya",
        "Lin Shidong",
        "Wang Manyu",
        "WTT Champions Montpellier",
        "notícias de ping pong",
      ],
      hero,
      intro:
        "O mundo do tênis de mesa esteve focado em Nagoya na última semana, onde os Jogos Asiáticos de Aichi-Nagoya proporcionaram uma das maiores zebras por equipes em décadas. Confira o resumo completo e os próximos torneios.",
      takeaways: [
        "**A equipe masculina do Japão levou o ouro**, encerrando a sequência de 8 títulos da China.",
        "**A China ainda faturou 6 dos 7 ouros**, com Lin Shidong conquistando três no seu debute.",
        "**Wang Manyu superou Sun Yingsha por 4-2** em uma final feminina 100% chinesa.",
        "**O n.º 344 do mundo Noshad Alamiyan surpreendeu o n.º 4 Tomokazu Harimoto** nas quartas.",
        "**A seguir:** WTT Champions Montpellier começa em 27 de outubro.",
      ],
      sections: [
        {
          heading: "Japão derrota a China e fatura o ouro por equipes masculino",
          blocks: [
            "O resultado mais marcante ocorreu em 24 de setembro no Sky Hall Toyota: **o Japão derrotou a China** na final por equipes masculina, com Sora Matsushima vencendo o jogo decisivo por 3-1 contra Wen Ruibo.",
            "Foi o primeiro ouro por equipes masculino do Japão nos Jogos Asiáticos desde Bangcoc 1966, quebrando uma série de oito títulos seguidos da China. Na disputa feminina, a China garantiu o ouro por equipes.",
          ],
        },
        {
          heading: "China conquista seis dos sete ouros disputados",
          blocks: [
            "A prova masculina por equipes foi o único ouro não conquistado pela China. Nas competições individuais e de duplas:",
            {
              list: [
                "**Individual masculino:** Lin Shidong superou o atual campeão Wang Chuqin na final.",
                "**Individual feminino:** Wang Manyu derrotou Sun Yingsha por 4-2.",
                "**Duplas mistas:** Lin Shidong e Kuai Man venceram Wang Chuqin e Sun Yingsha por 4-0 (11-9, 13-11, 11-9, 11-9).",
                "**Duplas femininas:** Kuai Man e Wang Manyu bateram as japonesas Miwa Harimoto e Hina Hayata por 4-0.",
              ],
            },
            "Lin Shidong faturou três títulos logo na sua estreia nos Jogos Asiáticos, assim como Kuai Man.",
          ],
        },
        {
          heading: "A grande zebra: Alamiyan bate Harimoto",
          image: harimotoImage,
          blocks: [
            "Nas quartas de final do individual masculino, o iraniano **Noshad Alamiyan** (n.º 344 do ranking mundial) derrotou o japonês Tomokazu Harimoto (n.º 4 do mundo) por 4-3, provando como o formato melhor de sete sets é imprevisível.",
          ],
        },
        {
          heading: "Individual feminino: Wang Manyu conquista o ouro",
          image: wangManyuImage,
          blocks: [
            "A chave feminina foi dominada pelas atletas chinesas na reta final. Wang Manyu superou Sun Yingsha por 4-2 no individual e ainda faturou o ouro em duplas femininas ao lado de Kuai Man. As japonesas Hina Hayata e Miwa Harimoto foram o grande destaque internacional, alcançando as semifinais no individual e a final de duplas.",
          ],
        },
        {
          heading: "Torneios para acompanhar em outubro",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier:** 27 de outubro a 1 de novembro.",
                "**WTT Feeder Chennai:** 28 de outubro a 1 de novembro.",
                "**WTT Youth Contenders:** Houston (18-21 de outubro), Lignano e Senec (21-27 de outubro), Chennai (23-26 de outubro) e Szombathely (29 de outubro a 1 de novembro).",
              ],
            },
            "As datas são do calendário oficial da ITTF e WTT.",
          ],
        },
        {
          heading: "Lição dos profissionais para seu treino",
          blocks: [
            "A vitória de Alamiyan comprova o valor da preparação tática. Registre seus treinos e adversários no [Ping Pong e Tênis de Mesa](/) para entender seus padrões de jogo.",
            "Quer aprender um novo saque? Explore a [enciclopédia de saques](/serves) ou pratique com os [planos de treino](/drills) gratuitos.",
          ],
        },
      ],
      sources: [
        { label: "Xinhua: Tênis de mesa nos Jogos Asiáticos, 26 de setembro", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily: Wang bate Sun e vence o ouro individual", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily: China fatura seis ouros no tênis de mesa", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: Japão surpreende a China e leva o ouro masculino", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "Calendário de eventos ITTF 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  ja: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "卓球ニュース：日本男子が中国を破る歴史的快挙、林詩棟が2026アジア大会で3冠達成",
      description:
        "2026年愛知・名古屋アジア大会卓球総括：日本男子が中国の連覇を阻み団体金メダル獲得、林詩棟と王曼昱がシングルス制覇、10月の注目WTT大会スケジュール。",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "卓球ニュース",
        "アジア大会2026 卓球",
        "愛知・名古屋アジア大会",
        "林詩棟",
        "王曼昱",
        "WTTチャンピオンズ・モンペリエ",
        "ピンポン最新情報",
      ],
      hero,
      intro:
        "愛知・名古屋アジア大会の卓球競技が閉幕。男子団体で日本が中国を破り金メダルを獲得するという歴史的快挙が生まれました。大会の全容、注目試合、そして10月の注目大会を振り返ります。",
      takeaways: [
        "**日本男子が男子団体で金メダルを獲得**、中国の8連覇を阻止。",
        "**中国は全7種目中6種目の金メダルを獲得**、林詩棟がアジア大会デビューで3冠達成。",
        "**王曼昱が孫穎莎を4-2で破り**、女子シングルス優勝。",
        "**世界ランキング344位のノシャド・アラミアンが同4位の張本智和を準々決勝で破る大波乱**。",
        "**次回注目大会：** WTTチャンピオンズ・モンペリエが10月27日開幕。",
      ],
      sections: [
        {
          heading: "日本男子が中国を下し男子団体で金メダル獲得",
          blocks: [
            "最大のハイライトは9月24日、スカイホール豊田で行われた男子団体決勝でした。**日本が中国を撃破**。第5試合で松島輝空が温瑞博を3-1で下し、金メダルを決定づけました。",
            "日本男子のアジア大会団体金メダルは1966年バンコク大会以来60年ぶりで、中国の大会8連覇に終止符を打ちました。なお女子団体は中国が制覇しました。",
          ],
        },
        {
          heading: "中国は7種目中6種目で金メダルを獲得",
          blocks: [
            "中国が金メダルを逃したのは男子団体のみでした。個人種目の結果は以下の通りです：",
            {
              list: [
                "**男子シングルス：** 林詩棟が前回王者・王楚欽との同国対決を制し金メダル。",
                "**女子シングルス：** 王曼昱が孫穎莎を4-2で破り優勝。",
                "**混合ダブルス：** 林詩棟／蒯曼ペアが王楚欽／孫穎莎ペアに4-0（11-9, 13-11, 11-9, 11-9）で快勝。",
                "**女子ダブルス：** 蒯曼／王曼昱ペアが張本美和／早田ひなペアを4-0で下し優勝。",
              ],
            },
            "林詩棟はアジア大会デビュー戦で3冠を達成。蒯曼も3つの金メダルを手にしました。",
          ],
        },
        {
          heading: "今大会最大の波乱：アラミアンが張本智和を破る",
          image: harimotoImage,
          blocks: [
            "男子シングルス準々決勝では、世界ランキング344位のイランのノシャド・アラミアンが、世界4位の張本智和を4-3のフルゲームで破る大波乱が起きました。",
          ],
        },
        {
          heading: "女子シングルス：王曼昱が金メダル獲得",
          image: wangManyuImage,
          blocks: [
            "女子シングルスは終盤、中国勢同士の熱戦となりました。王曼昱が孫穎莎を4-2で破りシングルス優勝を果たし、蒯曼とのペアで女子ダブルスも制覇。日本勢では早田ひなと張本美和がシングルス準決勝進出、ダブルス準優勝と健闘しました。",
          ],
        },
        {
          heading: "10月の注目国際大会",
          blocks: [
            {
              list: [
                "**WTTチャンピオンズ・モンペリエ：** 10月27日〜11月1日",
                "**WTTフィーダー・チェンナイ：** 10月28日〜11月1日",
                "**WTTユースコンテンダー：** ヒューストン（10月18-21日）、リニャーノ／セネツ（10月21-27日）、チェンナイ（10月23-26日）、ソンバトヘイ（10月29日〜11月1日）",
              ],
            },
            "配信やドローはWTT公式サイトおよびITTFイベントカレンダーでご確認ください。",
          ],
        },
        {
          heading: "プロから学ぶ：今週の練習に活かせるポイント",
          blocks: [
            "アラミアンの金星は対戦相手の研究と準備の重要性を示しています。[卓球ノート](/)で日頃の練習や対戦相手の癖を記録し、自分の勝因・敗因を分析しましょう。",
            "新しい武器を身につけたい方は、[サーブ百科](/serves)や無料の[練習メニュー](/drills)をご活用ください。",
          ],
        },
      ],
      sources: [
        { label: "新華社：アジア大会卓球（9月26日）", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "チャイナ・デイリー：王曼昱が孫穎莎を破り女子単金メダル", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "チャイナ・デイリー：中国が卓球で6つの金メダル獲得", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP：日本男子が中国を破り団体金メダル", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "ITTF 2026年大会カレンダー", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  zh: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "乒乓球要闻：日本男团力克中国爆冷夺金，林诗栋2026亚运会独揽三冠",
      description:
        "2026爱知·名古屋亚运会乒乓球综述：日本男团终结中国连冠夺金，林诗栋与王曼昱分获男女单打冠军，附10月WTT赛程指南。",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "乒乓球新闻",
        "2026亚运会乒乓球",
        "爱知名古屋亚运会",
        "林诗栋",
        "王曼昱",
        "WTT蒙彼利埃冠军赛",
        "乒乓球资讯",
      ],
      hero,
      intro:
        "爱知·名古屋亚运会乒乓球项目圆满收官。日本男团在决赛中战胜中国队爆出近年来最大冷门，而国乒依然在单项中展现强大统治力。以下为您带来本届亚运会完整回顾与10月赛程前瞻。",
      takeaways: [
        "**日本男团终结中国八连冠夺金**，松岛辉空在决胜场锁定胜局。",
        "**中国队仍收获7金中的6金**，林诗栋亚运首秀独揽三冠。",
        "**王曼昱4比2战胜孙颖莎**，夺得女单冠军并搭档蒯曼收获女双金牌。",
        "**世界排名第344位诺沙德·阿拉米扬大爆冷门**，七局淘汰张本智和。",
        "**下一站赛事：** WTT蒙彼利埃冠军赛将于10月27日打响。",
      ],
      sections: [
        {
          heading: "日本男团战胜中国夺得团体金牌",
          blocks: [
            "本届赛事的最大冷门出现在9月24日丰田天空大厅的男团决赛：**日本队击败中国队**夺得男团冠军，松岛辉空在决胜场以3-1战胜温瑞博锁定胜局。",
            "这是日本男团自1966年曼谷亚运会以来首次夺得亚运团体冠军，打破了中国男团在这一项目上的八连冠伟业。在女团方面，中国队成功登顶卫冕。",
          ],
        },
        {
          heading: "国乒包揽其余六枚金牌",
          blocks: [
            "男团是中国队在本届亚运会错失的唯一一项冠军，其他单项赛果如下：",
            {
              list: [
                "**男单：** 林诗栋在国乒内战中战胜卫冕冠军王楚钦登顶。",
                "**女单：** 王曼昱以4-2力克孙颖莎夺金。",
                "**混双：** 林诗栋／蒯曼直落四局4-0（11-9, 13-11, 11-9, 11-9）战胜王楚钦／孙颖莎夺冠。",
                "**女双：** 蒯曼／王曼昱4-0战胜日本组合张本美和／早田希娜夺得金牌。",
              ],
            },
            "林诗栋在亚运会首秀中豪取三冠，蒯曼同样加冕三金。",
          ],
        },
        {
          heading: "单打爆冷焦点：阿拉米扬淘汰张本智和",
          image: harimotoImage,
          blocks: [
            "男单四分之一决赛中，世界排名第344位的伊朗选手**诺沙德·阿拉米扬**苦战七局，以4-3逆转击败世界排名第四的日本名将张本智和，上演惊天大冷门。",
          ],
        },
        {
          heading: "女单项目：王曼昱摘金",
          image: wangManyuImage,
          blocks: [
            "女子单打在最后阶段成为中国队内战。王曼昱以4比2力克孙颖莎夺得女单冠军，随后又搭档蒯曼摘得女双金牌。日本队的早田希娜和张本美和表现同样出色，分别闯入单打半决赛并夺得女双银牌。",
          ],
        },
        {
          heading: "10月乒坛观赛指南",
          blocks: [
            {
              list: [
                "**WTT蒙彼利埃冠军赛：** 10月27日至11月1日",
                "**WTT支线赛金奈站：** 10月28日至11月1日",
                "**WTT青少年球星挑战赛与常规挑战赛：** 休斯敦站（10月18-21日）、利尼亚诺与塞内茨站（10月21-27日）、金奈站（10月23-26日）、松博特海伊站（10月29日至11月1日）。",
              ],
            },
            "赛事直播与签表可在WTT世界乒联官网和ITTF国际乒联赛历查询。",
          ],
        },
        {
          heading: "专业球员带给业余爱好者的启示",
          blocks: [
            "阿拉米扬的胜利充分证明了战术准备与针对性研究的价值。使用[乒乓球笔记](/)记录您的日常训练与对手信息，助您清晰发现决定输赢的关键发球与旋转套路。",
            "想掌握新发球？欢迎查阅免费的[发球百科](/serves)或跟随[训练计划](/drills)提升球技。",
          ],
        },
      ],
      sources: [
        { label: "新华社：亚运会乒乓球赛事报道（9月26日）", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "中国日报：王曼昱力克孙颖莎夺女单金牌", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "中国日报：中国队亚运乒乓球夺得六金", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "南华早报：日本男团逆袭中国夺金", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "ITTF 2026国际乒比赛事日历", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  ko: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "탁구 뉴스: 일본 남자 대표팀 중국 꺾고 대이변, 린스둥 2026 아시안게임 3관왕 달성",
      description:
        "2026 아이치·나고야 아시안게임 탁구 총결산: 일본 남자팀의 중국 격파 금메달, 린스둥과 왕만위의 남녀 단식 우승, 그리고 10월 WTT 대회 일정 안내.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "탁구 뉴스",
        "아시안게임 2026 탁구",
        "아이치 나고야 아시안게임",
        "린스둥",
        "왕만위",
        "WTT 챔피언스 몽펠리에",
        "핑퐁 뉴스",
      ],
      hero,
      intro:
        "전 세계 탁구 팬들의 이목이 쏠렸던 아이치·나고야 아시안게임 탁구 경기가 막을 내렸습니다. 단체전에서 일본이 중국을 꺾는 대이변을 포함해 주요 경기 결과와 10월 경기 일정을 정리해 드립니다.",
      takeaways: [
        "**일본 남자 대표팀이 단체전 금메달을 획득**하며 중국의 8연패를 저지했습니다.",
        "**중국은 7개 종목 중 6개 금메달을 수확**했고, 린스둥이 3관왕에 올랐습니다.",
        "**왕만위가 쑨잉사를 4-2로 꺾고** 여자 단식 정상에 올랐습니다.",
        "**세계 344위 노샤드 알라미얀이 4위 하리모토 토모카즈를 제압**하는 대이변을 연출했습니다.",
        "**다음 일정:** WTT 챔피언스 몽펠리에가 10월 27일 개막합니다.",
      ],
      sections: [
        {
          heading: "일본 남자팀, 중국 꺾고 60년 만의 단체전 금메달",
          blocks: [
            "이번 대회 최고 이변은 9月 24일 토요타 스카이홀에서 열린 남자 단체전 결승에서 일어났습니다. **일본이 중국을 제압**하고 우승을 차지했습니다. 마지막 5매치에서 마츠시마 소라가 원루이보를 3-1로 꺾었습니다.",
            "일본 남자 탁구의 아시안게임 단체전 금메달은 1966년 방콕 대회 이후 처음이며, 중국의 8연속 우승 행진을 멈춰 세웠습니다. 한편 여자 단체전에서는 중국이 금메달을 목에 걸었습니다.",
          ],
        },
        {
          heading: "중국, 나머지 6개 종목 금메달 석권",
          blocks: [
            "남자 단체전을 제외한 개인 종목 결과는 다음과 같습니다:",
            {
              list: [
                "**남자 단식:** 린스둥이 디펜딩 챔피언 왕추친을 꺾고 금메달 획득.",
                "**여자 단식:** 왕만위가 쑨잉사를 4-2로 꺾고 정상 등극.",
                "**혼합 복식:** 린스둥-콰이만 조가 왕추친-쑨잉사 조를 4-0(11-9, 13-11, 11-9, 11-9)으로 완파.",
                "**여자 복식:** 콰이만-왕만위 조가 일본의 하리모토 미와-하야타 히나 조를 4-0으로 제압.",
              ],
            },
            "린스둥은 첫 아시안게임 출전에서 3관왕을 달성했고, 콰이만 역시 3관왕의 영예를 안았습니다.",
          ],
        },
        {
          heading: "단식 최대 이변: 알라미얀, 하리모토 격파",
          image: harimotoImage,
          blocks: [
            "남자 단식 8강전에서는 세계 랭킹 344위인 이란의 **노샤드 알라미얀**이 세계 4위 하리모토 토모카즈를 4-3 풀세트 접전 끝에 꺾는 초대형 이변을 일으켰습니다.",
          ],
        },
        {
          heading: "여자 단식: 왕만위 금메달 획득",
          image: wangManyuImage,
          blocks: [
            "여자 단식 후반부는 중국 선수들의 독무대였습니다. 왕만위는 쑨잉사를 4-2로 꺾고 단식 정상에 올랐으며, 콰이만과 호흡을 맞춘 여자 복식에서도 우승을 차지했습니다. 일본의 하야타 히나와 하리모토 미와는 단식 4강 및 복식 결승에 오르며 활약했습니다.",
          ],
        },
        {
          heading: "10월 주요 탁구 대회 안내",
          blocks: [
            {
              list: [
                "**WTT 챔피언스 몽펠리에:** 10월 27일 ~ 11월 1일",
                "**WTT 피더 첸나이:** 10월 28일 ~ 11월 1일",
                "**WTT 유스 컨텐더:** 휴스턴(10월 18-21일), 리냐노 및 세네츠(10월 21-27일), 첸나이(10월 23-26일), 솜버트헤이(10월 29일 ~ 11월 1일)",
              ],
            },
            "자세한 중계 및 대진표는 WTT 공식 웹사이트와 ITTF 이벤트 캘린더에서 확인하실 수 있습니다.",
          ],
        },
        {
          heading: "프로 선수에게 배우는 훈련 팁",
          blocks: [
            "알라미얀의 승리는 철저한 상대 분석의 힘을 보여줍니다. [탁구 훈련일지](/)에 훈련 내용과 상대의 스타일을 꾸준히 기록해 보세요.",
            "새로운 서브를 익히고 싶다면 [서브 백과](/serves)를 둘러보거나 무료 [훈련 플랜](/drills)을 시작해 보세요.",
          ],
        },
      ],
      sources: [
        { label: "신화통신: 아시안게임 탁구 소식 (9월 26일)", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "차이나데일리: 왕만위, 쑨잉사 꺾고 여자 단식 금메달", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "차이나데일리: 중국, 탁구에서 금메달 6개 획득", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: 일본 남자팀, 중국 제압하고 금메달 획득", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "ITTF 2026 대회 일정 캘린더", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
  uk: [
    {
      slug: "asian-games-2026-table-tennis-recap",
      topic: "results",
      title: "Новини настільного тенісу: Японія шокує Китай, Лінь Шидун виграє три золота на Азійських іграх 2026",
    seoTitle: "Азійські ігри 2026: Японія та три золота Лінь Шидуна",
      description:
        "Підсумки турніру з настільного тенісу на Азійських іграх 2026: чоловіча збірна Японії перериває переможну серію Китаю, Лінь Шидун і Ван Манью беруть золото в одиночці, а також анонс турнірів WTT у жовтні.",
      published: "2026-10-03",
      readMinutes: 5,
      keywords: [
        "новини настільного тенісу",
        "Азійські ігри 2026 настільний теніс",
        "Азійські ігри Айті-Нагоя",
        "Лінь Шидун",
        "Ван Манью",
        "WTT Champions Montpellier",
        "пінг понг новини",
      ],
      hero,
      intro:
        "Минулий тиждень у Нагої подарував одну з найбільших сенсацій у командних змаганнях за багато років. Ось повний огляд результатів, головні сенсації та турніри, на які варто звернути увагу у жовтні.",
      takeaways: [
        "**Чоловіча збірна Японії здобула золото в команді**, перервавши серію Китаю з 8 титулів поспіль.",
        "**Китай усе одно виграв 6 із 7 золотих медалей**, а Лінь Шидун завоював три золота на дебютних Азійських іграх.",
        "**Ван Манью перемогла Сунь Їнша з рахунком 4:2** у суто китайському жіночому одиночному фіналі.",
        "**344-та ракетка світу Ношад Аламіян сенсаційно обіграв 4-ту ракетку світу Томокадзу Харімото** у чвертьфіналі.",
        "**Наступна подія:** WTT Champions Montpellier стартує 27 жовтня.",
      ],
      sections: [
        {
          heading: "Японія обіграла Китай і взяла командне золото",
          blocks: [
            "Головна сенсація сталася 24 вересня на арені Sky Hall Toyota: **Японія перемогла Китай** у фіналі чоловічого командного турніру завдяки вирішальній перемозі Сори Мацусіми з рахунком 3:1 над Вень Жуйбо.",
            "Це перший командний титул Японії на Азійських іграх із 1966 року, який зупинив серію з восьми поспіль перемог Китаю. У жіночому командному розряді золото дісталося Китаю.",
          ],
        },
        {
          heading: "Китай забрав шість із семи золотих медалей",
          blocks: [
            "Чоловіча команда стала єдиною дисципліною, де Китай упустив золото. В інших розрядах перемогли китайські майстри:",
            {
              list: [
                "**Чоловічий одиночний розряд:** Лінь Шидун переміг чинного чемпіона Ван Чуціня.",
                "**Жіночий одиночний розряд:** Ван Манью здолала Сунь Їнша з рахунком 4:2.",
                "**Змішаний парний розряд:** Лінь Шидун і Куай Мань перемогли Ван Чуціня та Сунь Їнша з рахунком 4:0 (11-9, 13-11, 11-9, 11-9).",
                "**Жіночий парний розряд:** Куай Мань і Ван Манью обіграли японок Міву Харімото та Хіну Хаяту 4:0.",
              ],
            },
            "Лінь Шидун завоював три золоті медалі на своїх дебютних Азійських іграх, так само як і Куай Мань.",
          ],
        },
        {
          heading: "Головна сенсація турніру: Аламіян перемагає Харімото",
          image: harimotoImage,
          blocks: [
            "У чвертьфіналі чоловічого одиночного розряду іранець **Ношад Аламіян** (344-й номер світового рейтингу) у напруженій боротьбі з семи партій здолав 4-ту ракетку світу Томокадзу Харімото з рахунком 4:3.",
          ],
        },
        {
          heading: "Жіночий одиночний розряд: Ван Манью здобуває золото",
          image: wangManyuImage,
          blocks: [
            "Жіноча сітка на вирішальній стадії стала внутрішньою боротьбою Китаю. Ван Манью здолала Сунь Їнша з рахунком 4:2, а потім додала до цього золото у жіночому парному розряді разом із Куай Мань. Японки Хіна Хаята та Міва Харімото дійшли до півфіналу в одиночці та фіналу в парі.",
          ],
        },
        {
          heading: "Що дивитися у жовтні",
          blocks: [
            {
              list: [
                "**WTT Champions Montpellier:** 27 жовтня – 1 листопада.",
                "**WTT Feeder Chennai:** 28 жовтня – 1 листопада.",
                "**WTT Youth Contenders:** Х'юстон (18-21 жовтня), Ліньяно та Сенец (21-27 жовтня), Ченнаї (23-26 жовтня) і Сомбатгей (29 жовтня – 1 листопада).",
              ],
            },
            "Розклад трансляцій і сітки доступні на офіційному сайті World Table Tennis та в календарі ITTF.",
          ],
        },
        {
          heading: "Порада від профі для ваших тренувань",
          blocks: [
            "Перемога Аламіяна доводить значення тактичної підготовки: якщо знати звички суперника, можна нав'язати боротьбу навіть лідеру. Записуйте свої матчі та суперників у [Настільний теніс](/) і аналізуйте подачі, обертання та комбінації.",
            "Хочете покращити подачу? Завітайте до [енциклопедії подач](/serves) або спробуйте безкоштовні [плани тренувань](/drills).",
          ],
        },
      ],
      sources: [
        { label: "Сіньхуа: Настільний теніс на Азійських іграх, 26 вересня", url: "https://english.news.cn/20260926/c44f7930d47c45bc809248d1842525ae/c.html" },
        { label: "China Daily: Ван обіграла Сунь і здобула золото в одиночці", url: "https://www.chinadailyhk.com/hk/article/640211" },
        { label: "China Daily: Китай здобув шість золотих медалей у настільному тенісі", url: "https://www.chinadailyasia.com/hk/article/640271" },
        { label: "SCMP: Чоловіча збірна Японії сенсаційно обіграла Китай", url: "https://www.scmp.com/sport/other-sport/article/3368691/japan-men-stun-china-claim-asian-games-table-tennis-team-gold" },
        { label: "Календар подій ITTF 2026", url: "https://www.ittf.com/2026-events-calendar/" },
      ],
    },
  ],
};
