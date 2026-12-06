/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Public Telegram link, e.g. https://t.me/<username>. Optional. */
  readonly NEXT_PUBLIC_TELEGRAM_URL?: string;
  /** Production site URL. Optional. */
  readonly NEXT_PUBLIC_SITE_URL?: string;
  /** Server only. Never import in client scripts. */
  readonly TELEGRAM_BOT_TOKEN?: string;
  readonly TELEGRAM_CHAT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
