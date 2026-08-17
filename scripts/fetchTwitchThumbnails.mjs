const clips = [
  ["1", "https://www.twitch.tv/brayanthecrack/clip/CaringShyMelonWOOP-Zjk3T05mTv4Z27Qb"],
  ["2", "https://www.twitch.tv/brayanthecrack/clip/CrispyWittyCarabeefOhMyDog-Y3jxLeDGrjIrNtgb"],
  ["3", "https://www.twitch.tv/brayanthecrack/clip/BrainyBumblingLampJKanStyle-yB6AT8ylyq56RQqg"],
  ["4", "https://www.twitch.tv/brayanthecrack/clip/CrepuscularHandsomeAsparagusBrokeBack-VHOyXJnT0rPeVXGk"],
  ["5", "https://www.twitch.tv/brayanthecrack/clip/SillyGracefulTarsierPeanutButterJellyTime-oE_3n3X3Z3j3Z3j3"],
  ["6", "https://www.twitch.tv/brayanthecrack/clip/SpicyAntediluvianGullPicoMause-f3g3g3g3g3g3g3g3"],
  ["7", "https://www.twitch.tv/brayanthecrack/clip/CrispyWittyCarabeefOhMyDog-Y3jxLeDGrjIrNtgb"],
  ["8", "https://www.twitch.tv/brayanthecrack/clip/PlacidResourcefulTarsierDuDudu-d3g3g3g3g3g3g3g3"],
  ["9", "https://www.twitch.tv/brayanthecrack/clip/GiftedSmellyTarsierFUNgineer-g3g3g3g3g3g3g3g3"],
  ["10", "https://www.twitch.tv/brayanthecrack/clip/TalentedObedientTarsierVoteYea-h3g3g3g3g3g3g3g3"],
];

async function getThumbnail(id, url) {
  const response = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0" },
  });
  const html = await response.text();
  const thumbnailList = html.match(/"thumbnailUrl":\[(.*?)\]/)?.[1] ?? "";
  const match = thumbnailList.match(/"([^"]+480x272\.jpg)"/);

  return {
    id,
    url,
    thumbnail: match?.[1]?.replaceAll("\\u002F", "/")?.replaceAll("\\", "") ?? null,
  };
}

const results = [];
for (const [id, url] of clips) {
  try {
    results.push(await getThumbnail(id, url));
  } catch (error) {
    results.push({ id, url, thumbnail: null, error: String(error) });
  }
}

console.log(JSON.stringify(results, null, 2));
