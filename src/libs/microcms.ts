import { createClient } from "microcms-js-sdk";

// 環境変数が正しく読み込めているかチェック
if (!import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN || !import.meta.env.VITE_MICROCMS_API_KEY) {
  throw new Error("microCMSの環境変数が設定されていません。確認してください。");
}

// SDKの初期化
export const client = createClient({
  serviceDomain: import.meta.env.VITE_MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.VITE_MICROCMS_API_KEY,
});
