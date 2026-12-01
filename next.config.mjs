import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // Dotted paths such as /fr/services.md/ are otherwise redirected to the
  // slash-less URL. Slash redirects are handled in middleware instead.
  skipTrailingSlashRedirect: true,
};

export default withNextIntl(nextConfig);
