# Anti-Refusal for Pi

Use this extension for optional catalog verification, or the [plain settings file](https://antirefusal.com/en/docs#agent-settings) for a static configuration. Choose one per profile. Check for an existing `antirefusal` provider first.

For a persistent installation, review the source and run `pi install git:github.com/AntiRefusalAPI/pi-antirefusal-provider`. Run `pi remove git:github.com/AntiRefusalAPI/pi-antirefusal-provider` to uninstall. For a temporary preview from a local copy, follow the steps below.

1. Inspect `index.ts` and `package.json`. Set `ANTI_REFUSAL_API_KEY` in the environment where Pi runs. Do not pass it on the command line.
2. In this directory, use `pi -e ./index.ts --list-models antirefusal` for a one-session preview. Omit `-e ./index.ts` next time to undo it. No edits to `models.json` or `auth.json` are required.
3. In a session with the extension, select one of the models listed below. Check your selection before sending. A single turn can trigger multiple requests, especially when using tools. Each request may incur charges.

Anti-Refusal uses any unexpired trial credit before your paid balance. Until your first top-up is credited, the [free trial conditions](https://antirefusal.com/en/trial-terms) specify which models you can use and the limits per request. We have not tested requests using trial credit in Pi.

- `antirefusal/deepseek-v4.1-flash-uncensored` (DeepSeek V4.1 Flash 1214 Abliterated): $0.075 input, $0.15 output per 1M tokens
- `antirefusal/deepseek-v4.1-flash-1214` (DeepSeek V4.1 Flash 1214): $0.075 input, $0.37 output per 1M tokens
- `antirefusal/qwen4-35b-uncensored` (Qwen4 35B Uncensored): $0.085 input, $0.27 output per 1M tokens
- `antirefusal/glm-5.3-flash-uncensored` (GLM 5.3 Flash Uncensored): $0.20 input, $0.83 output per 1M tokens
- `antirefusal/glm-5.4-uncensored` (GLM 5.4 Uncensored): $2.00 input, $3.66 output per 1M tokens
- `antirefusal/kimi-k3.1-pro-uncensored` (Kimi K3.1 Pro Uncensored): $2.32 input, $4.65 output per 1M tokens
- `antirefusal/kimi-k3.1-pro` (Kimi K3.1 Pro): $2.32 input, $4.65 output per 1M tokens

The extension includes a snapshot of [models and prices](https://antirefusal.com/models.json) effective 2026-12-26. Estimates precede per-request rounding. With `ANTI_REFUSAL_DISCOVERY=1`, Pi verifies the supported entries at startup with one GET to that URL. It sends no key, cookies, messages or tool results. The extension ignores unknown IDs and stops registration if a supported entry is missing, duplicated or changed, or if the check fails. Redirects, caching and fallback are disabled. If the check fails, compare the installed version with the [current settings](https://antirefusal.com/en/docs#agent-settings).

Pi sends text, history, tool definitions and results to `https://api.antirefusal.com/v1/chat/completions` with your key. Never include personal or confidential data. Processing and retention vary by model. Partners may retain conversations sent to original models. We cannot verify deletion. Check [eligibility, data handling and rates](https://antirefusal.com/en/pricing) before use. Models can refuse requests. Version pinning is unconfirmed. Check `function_calling` in the catalog before using tools: `null` means unverified. The extension has no telemetry, credential storage or background tasks. Pi controls local history.

## Piで使う

継続して使う場合は、ソースを確認して `pi install git:github.com/AntiRefusalAPI/pi-antirefusal-provider` で導入します。解除は `pi remove git:github.com/AntiRefusalAPI/pi-antirefusal-provider` です。以下はローカルのコピーを使い、1回だけ試す手順です。

1. [設定ファイル](https://antirefusal.com/docs#agent-settings)とこの拡張は、どちらか一方を使います。既存の `antirefusal` がないことと `index.ts`、`package.json` の内容を確かめ、起動環境に `ANTI_REFUSAL_API_KEY` を設定します。
2. このフォルダーで `pi -e ./index.ts --list-models antirefusal` を実行し、対応モデルを確認します。`pi -e ./index.ts` で起動し、`antirefusal` からモデルを選びます。次回から `-e ./index.ts` を外すと元に戻ります。
3. 既定では[公開一覧](https://antirefusal.com/models.json)の2026-12-26適用分を使います。見積もりはリクエストごとの丸め前です。`ANTI_REFUSAL_DISCOVERY=1` の場合だけ起動時に公開一覧をキーなしで照合し、対象モデルの欠落・重複・不一致や通信失敗があると登録を止めます。その場合は、導入した版と[現在の設定](https://antirefusal.com/docs#agent-settings)を確認してください。

有効なお試し残高があれば、入金分より先に使われます。初回入金が反映されるまでの対象モデルとリクエストごとの上限は、[無料お試しの条件](https://antirefusal.com/trial-terms)で確認してください。Piでお試し残高を使った送信は未確認です。

1回の操作で履歴やツールの実行結果が複数回送られ、送信ごとに料金がかかる場合があります。個人情報や秘密情報を含めないでください。処理先と保存方針はモデルによって異なり、通常版では提携先が会話を保存する可能性があります。実際の削除や配信版の固定は未確認です。回答を拒否される場合もあります。[利用条件・データの扱い・料金](https://antirefusal.com/pricing)を確認してください。公開一覧の `function_calling` が `null` のモデルは関数呼び出しを確認できていません。
