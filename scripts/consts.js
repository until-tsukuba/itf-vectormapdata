// 定義

// Overpass APIのエンドポイント。先頭から順に試行し、失敗したら次にフォールバックする。

export const PUBLIC_OVERPASS_URLS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
