# How to Deploy to Vercel

Vercel is the recommended platform for deploying Vite/React apps. It's free, fast, and easy.

## Option 1: Using the CLI (Recommended for you right now)

Since you are in a terminal environment:

1.  **Install Vercel CLI**:
    ```bash
    npm install -g vercel
    ```

2.  **Login**:
    ```bash
    vercel login
    ```
    *Follow the prompts (it will try to open a browser, if that fails, it might give you a token option).*

3.  **Deploy**:
    Run the following command in the project root (`bavarian_murder_weapons`):
    ```bash
    vercel
    ```
    *   Accept the default settings (hit Enter for all prompts).
    *   It will auto-detect Vite and set up the build settings.

4.  **Production Deploy**:
    Once you are happy with the preview:
    ```bash
    vercel --prod
    ```

---

## Option 2: Using the Dashboard (GitHub Integration)

1.  **Push your code to GitHub**.
2.  Go to [vercel.com](https://vercel.com) and sign up/login.
3.  Click **"Add New..."** -> **"Project"**.
4.  Import your GitHub repository.
5.  Vercel will detect `Vite` automatically.
6.  Click **Deploy**.

## Build Settings (Reference)

If you need to configure manually:
-   **Framework Preset**: Vite
-   **Build Command**: `npm run build`
-   **Output Directory**: `dist`
-   **Install Command**: `npm install`
