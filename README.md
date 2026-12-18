# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add input-otp -c apps/admin
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```

Get better auth key on
https://better-auth.com/docs/installation

# Steps to hosting your application for web

1. Go to your convex production and create deployement key: choose deployment: deploy
2. copy CONVEX_DEPLOY_KEY and add it to vercel
3. on envs add CONVEX_SITE_URL too
4. add all required envs in convex

# for admin

add "NEXT_PUBLIC_CONVEX_URL",
"NEXT_PUBLIC_CONVEX_SITE_URL",
"CONVEX_SITE_URL" only

Update url envs in convex dashboard
