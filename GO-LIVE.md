# Putting the shop online

All of this uses free plans. You need a GitHub account and a Cloudflare account; your wife needs neither.
Turn on two-factor sign-in for both, because they control the site.

Button names on these sites change now and then, so look for the closest match.

## 1. Put the files on GitHub

1. On github.com create a new repository. Choose **Private** and leave it empty (no README).
2. In `public/admin/config.yml`, replace `OWNER/REPO` with yours, e.g. `yourname/happiness`.
3. In this folder, run these one at a time (use your own address in the third):

```powershell
git add .
```
```powershell
git commit -m "Flower blog"
```
```powershell
git remote add origin https://github.com/duylqdev/tiem-hoa-cua-linh.git
```
```powershell
git push -u origin main
```

## 2. Put the site online (Cloudflare Pages)

1. In the Cloudflare dashboard: **Workers & Pages** > **Create** > **Pages** > connect GitHub, and allow only this repository.
2. Build command: `npm run build`. Output folder: `dist`.
3. Deploy. You get an address like `https://happiness.pages.dev`.
4. Put that address in place of `https://example.com` in **both** `astro.config.mjs` and `public/admin/config.yml`.

From now on every change on GitHub, including everything your wife saves, updates the site by itself in a few minutes.
Free plan: 500 updates a month, 25 MB per file.

## 3. Password sign-in for your wife

This is a small free sign-in service that runs in your own Cloudflare account.
Guide: https://sveltiacms.app/docs/additions/setup

1. Make a long random secret in your password manager (32 characters or more). Do not put it in any file here.
2. Press **Deploy to Cloudflare** in the guide and paste the secret when it asks for `ADMIN_SECRET`.
3. In Cloudflare open that new Worker > **Domains** and turn on the **Production** URL. Copy the URL.
4. In `public/admin/config.yml`, remove the `# ` before `auth_type` and `base_url`, and put the URL in `base_url`.
5. Send the changes to GitHub:

```powershell
git commit -am "Turn on sign-in"
```
```powershell
git push
```

6. When the site has updated, open `https://YOUR-SITE/admin/`, choose **Use Admin Secret** and follow the two steps:
   create your own admin account, then connect GitHub. Choose **Only select repositories** and pick only this one.
7. Sign in, open **Administration** > **Users** > **Add User**, and add your wife with the role **Editor**.
   It shows a temporary password once. She picks her own (12 characters or more) the first time she signs in.

## 4. On her phone

Open `https://YOUR-SITE/admin/`, sign in, and use the browser menu to add it to the home screen.

- **Add a flower:** Mẫu hoa > the blue pencil > fill in > Lưu. Photos are made smaller and their GPS location is removed.
- **Videos:** under 25 MB, about 10-20 seconds. Videos are NOT changed, so location data in a video stays in it:
  turn off location for the camera, or remove it before uploading.
  On iPhone choose Settings > Camera > Formats > **Most Compatible**, or the video may not play on some phones.
- **Shop texts, buttons, categories:** Cài đặt trang. A new category appears on the site once it has a flower.

## Later

- Before editing files on the computer, run `git pull` first, because her changes are on GitHub.
- The admin page is locked to Sveltia CMS 5.6.8. To update, change the version and `integrity` in `public/admin/index.html` together.
- Update Node.js to 22.23 or newer, then move to Astro 7, which fixes the security warnings `npm audit` lists.
