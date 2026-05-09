import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Match all paths except API, static files, and assets
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
