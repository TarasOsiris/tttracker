/**
 * The players with a profile, best rank first: the whole top 10 of each division, then the players who left it.
 * Those keep their entry with the current rank, so that their pages keep working.
 */
export const rankingSnapshot = {
  date: "2026-12-14",
  week: 51,
  checked: "2026-12-25",
  officialUrl: "https://www.ittf.com/rankings/",
  sources: [
    { label: "TV Tokyo · men’s singles ranking, December 2026 (Japanese)", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044590.html" },
    { label: "TV Tokyo · women’s singles ranking, December 2026 (Japanese)", url: "https://www.tv-tokyo.co.jp/sports/articles/2026/12/044591.html" },
    { label: "Tabletennis Reference · men’s singles", url: "https://tabletennis-reference.com/player/world_ranking/men" },
    { label: "Tabletennis Reference · women’s singles", url: "https://tabletennis-reference.com/player/world_ranking/women" },
  ],
  men: [
    { id: "sora-matsushima", rank: 1, points: 7680 },
    { id: "wang-chuqin", rank: 2, points: 6738 },
    { id: "felix-lebrun", rank: 3, points: 6559 },
    { id: "tomokazu-harimoto", rank: 4, points: 5913 },
    { id: "hugo-calderano", rank: 5, points: 5910 },
    { id: "lin-yun-ju", rank: 6, points: 5780 },
    { id: "truls-moregardh", rank: 7, points: 5260 },
    { id: "jang-woojin", rank: 8, points: 4258 },
    { id: "shunsuke-togami", rank: 9, points: 4148 },
    { id: "alexis-lebrun", rank: 10, points: 3630 },
    { id: "lin-shidong", rank: 11, points: 3281 },
  ],
  women: [
    { id: "sun-yingsha", rank: 1, points: 9761 },
    { id: "wang-manyu", rank: 2, points: 7807 },
    { id: "miwa-harimoto", rank: 3, points: 6989 },
    { id: "wang-yidi", rank: 4, points: 5860 },
    { id: "kuai-man", rank: 5, points: 5660 },
    { id: "hina-hayata", rank: 6, points: 4840 },
    { id: "chen-xingtong", rank: 7, points: 4660 },
    { id: "chen-yi", rank: 8, points: 4260 },
    { id: "hitomi-sato", rank: 9, points: 4220 },
    { id: "satsuki-odo", rank: 10, points: 3710 },
  ],
};

/** Publication date of the individual doubles ranks in profiles.json. */
export const doublesRankingDate = "2026-11-23";

export const inTop10 = (p: { rank: number }) => p.rank <= 10;

export const profileIds = [...rankingSnapshot.men, ...rankingSnapshot.women].map((p) => p.id);
