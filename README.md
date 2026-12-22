# Anti-Refusal for Pi

Use this extension for optional catalog verification, or the [plain settings file](https://antirefusal.com/en/docs#agent-settings) for a static configuration. Choose one per profile. Check for an existing `antirefusal` provider first.

For a persistent installation, review the source and run `pi install git:github.com/AntiRefusalAPI/pi-antirefusal-provider`. Run `pi remove git:github.com/AntiRefusalAPI/pi-antirefusal-provider` to uninstall. For a temporary preview from a local copy, follow the steps below.

1. Inspect `index.ts` and `package.json`. Set `ANTI_REFUSAL_API_KEY` in the environment where Pi runs. Do not pass it on the command line.
2. In this directory, use `pi -e ./index.ts --list-models antirefusal` for a one-session preview. Omit `-e ./index.ts` next time to undo it. No edits to `models.json` or `auth.json` are required.
3. In a session with the extension, select `antirefusal/deepseek-v4.1-flash-uncensored` (Abliterated) or `antirefusal/deepseek-v4.1-flash-1214` (Original). Check your selection before sending. Agent turns and follow-up tool calls can incur multiple paid requests.

The default catalog is a snapshot of [models and prices](https://antirefusal.com/models.json) checked 2026-12-21. With `ANTI_REFUSAL_DISCOVERY=1`, Pi verifies the two supported entries at startup using one unauthenticated GET to that URL. It sends no key, cookies, messages or tool results in this request. No redirect, cache or fallback on failure. Unknown model IDs are ignored; missing, duplicate or changed supported rows disable registration. The API host is fixed in the extension.

Pi sends text, history, tool definitions and results to `https://api.antirefusal.com/v1/chat/completions` with your key. Never include personal or confidential data. The external provider requires zero retention for Abliterated, including during peak-time processing by partners. Deletion is unverified and refusals remain possible. A partner processes every Original request and may retain chats. Version pinning is unconfirmed. See [rates and eligibility](https://antirefusal.com/en/pricing) before use. The extension has no telemetry, credential storage or background tasks. Pi controls local history. Estimates precede per-request rounding. Offline tests use simulated responses.

## Piで使う

継続して使う場合は、ソースを確認して `pi install git:github.com/AntiRefusalAPI/pi-antirefusal-provider` で導入します。解除は `pi remove git:github.com/AntiRefusalAPI/pi-antirefusal-provider` です。以下はローカルのコピーを使い、1回だけ試す手順です。

1. [設定ファイル](https://antirefusal.com/docs#agent-settings)とこの拡張は、どちらか一方を使います。既存の `antirefusal` がないことと `index.ts`、`package.json` の内容を確かめ、起動環境に `ANTI_REFUSAL_API_KEY` を設定します。
2. このフォルダーで `pi -e ./index.ts --list-models antirefusal` を実行して両モデルを確認します。使うときは `pi -e ./index.ts` で起動し、`antirefusal` の下でモデルを選びます。次回から `-e ./index.ts` を外すと元に戻ります。
3. 既定では2026-12-21確認の設定を使います。`ANTI_REFUSAL_DISCOVERY=1` を指定した場合だけ起動時に公開一覧をキーなしで取得し、対象モデルの欠落・重複・不一致や通信失敗があると登録を止めます。

送信は有料で、履歴・ファイルやツールの結果が複数回外部に送られる場合があります。個人情報や秘密情報を含めないでください。無検閲版は混雑時の提携先も含め会話を保存しない方針で、実際の削除は未確認です。拒否される場合もあります。通常版は毎回提携先が処理し、保存される可能性があります。[料金と利用条件](https://antirefusal.com/pricing)を確認してください。配信版の固定は未確認で、試験には模擬応答を使っています。
