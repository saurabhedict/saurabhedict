# Neon Relay private chat

Neon Relay uses Saurabh’s GitHub Copilot access to answer questions about his public GitHub profile, repositories, and contribution activity. The public GitHub Pages guide is served separately.

## Deploy on Render

1. Add this `neon-relay` folder to the root of the `saurabhedict/saurabhedict` GitHub repository.
2. In the [Render dashboard](https://dashboard.render.com/), create a **Web Service** from that repository. Select the `main` branch and the Node runtime.

   | Setting | Value |
   | --- | --- |
   | Root Directory | `neon-relay` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Health Check Path | `/healthz` |

3. Deploy once and copy the Render service’s `https://…onrender.com` URL. The initial deployment can start before GitHub sign-in is configured.
4. Open [GitHub OAuth apps](https://github.com/settings/developers) and register a new OAuth app. Set its name to `Neon Relay`. Use the Render service URL as the homepage and append `/auth/callback` for the authorization callback URL.
5. Open the service’s **Environment** tab in Render. Set `GITHUB_CLIENT_ID` to the OAuth Client ID and `GITHUB_CLIENT_SECRET` to the app’s client secret. Keep the secret in Render’s environment settings. Render provides `RENDER_EXTERNAL_URL` automatically.
6. Save and redeploy. Open the Render URL, choose **Sign in with GitHub**, authorize the app as `saurabhedict`, and ask a question such as **Which of my public repositories has the most stars?**. GitHub Copilot access on that account is required.

The sign-in session and recent chat history are held in memory. Deployments, restarts, and free-tier idle shutdowns require signing in again. Repository data can be up to two minutes old. Contribution totals reflect what GitHub exposes through the signed-in session and the time window in the response.

The local check used simulated GitHub and Copilot responses. A credentialed reply still needs verification after deployment.
