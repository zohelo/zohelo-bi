// The Cloudflare side of the portal, as settings; the lab's program makes it so before every deploy
// (.github/workflows/deploy.yml, step "Cloudflare setup"): the Pages project with its runtime secrets, sign-in through
// Cloudflare Access (one-time PIN to the allowed emails) in front of every hostname, and bi.zohelo.com.
// What each name means: https://github.com/rutkala-lab/spec-engine-template/blob/main/cloudflare/README.md

export default {
  pages: {
    project: "zohelo-bi",
    compatibilityDate: "2026-10-01",
    vars: {
      PLATFORM_ACCOUNT_ID: { from: "account" },
      STORAGE_LAKEHOUSE_BUCKET_NAME: { env: "STORAGE_LAKEHOUSE_BUCKET_NAME" },
      STORAGE_ENDPOINT_URL: { env: "STORAGE_ENDPOINT_URL" },
      PUBLISHED_PREFIX: "06_published/v1",
    },
    secrets: {
      STORAGE_LAKEHOUSE_CATALOG_READ_TOKEN: { env: "STORAGE_LAKEHOUSE_CATALOG_READ_TOKEN" },
      // The read-only key pair for the published layer, read over the S3 API; no R2 binding.
      STORAGE_LAKEHOUSE_READ_ACCESS_KEY: { env: "STORAGE_LAKEHOUSE_READ_ACCESS_KEY" },
      STORAGE_LAKEHOUSE_READ_SECRET_KEY: { env: "STORAGE_LAKEHOUSE_READ_SECRET_KEY" },
    },
  },
  zone: "zohelo.com",
  domains: ["bi.zohelo.com"],
  access: {
    app: "zohelo-bi",
    people: { rule: "zohelo portal sign-in", emails: { env: "PORTAL_SIGNIN_ALLOWED_EMAILS" } },
    session: "24h",
    endSessions: false, // ACCESS-013 decides about it
  },
};
