import { HOUR, MINUTE, RateLimiter } from "@convex-dev/rate-limiter";
import { components } from "../_generated/api";

export const rateLimiter = new RateLimiter(components.rateLimiter, {
  visitorSubmitEmail: {
    kind: "fixed window",
    period: HOUR,
    rate: 3,
  },
  visitorSubmitGlobal: {
    kind: "fixed window",
    period: 10 * MINUTE,
    rate: 30,
  },
});
