# Group 10 project website

[Open the Group 10 project website on GitHub Pages](https://sakanaeater.github.io/IDAT7212-Group-10-Project/)

Open `index.html` to preview the English project page locally. All required assets are in this folder. No build command is needed.

## Update the existing website

Copy the updated `index.html`, `styles.css` and `README.md` into the root of the existing repository. Merge the update's `assets` folder into the repository's existing `assets` folder so the new figures and photos are available. Keep your current `demo.js` and `demo.mp4` so your video settings carry over. In GitHub Desktop, commit the changes to the Pages publishing branch and select **Push origin**.

## Publish with GitHub Desktop on Windows

1. Sign in to GitHub Desktop. Choose **File → New repository**, name it `group10-demo`, select a **Local path**, and click **Create repository**.
2. Use **Repository → Show in Explorer** to open the newly created repository folder. Copy `index.html`, `styles.css`, `demo.js` and the entire `assets` folder into it. You can also copy this README. Keep `index.html` at the repository root.
3. In **Changes**, enter a summary such as `Add Group 10 demo website`. Click **Commit to main** and then **Publish repository**. Clear **Keep this code private** if using GitHub Free for a public Pages site, and confirm **Publish repository**. The site and its published files are intended for public viewing.
4. On GitHub.com, open that repository. Go to **Settings → Pages → Build and deployment → Source → Deploy from a branch**. Select `main` and `/(root)`, then click **Save**. After deployment, copy the address from the Pages settings. It usually looks like `https://YOUR-USERNAME.github.io/group10-demo/`.

## Add the compressed video later

1. Put the compressed video beside `index.html` and name it exactly `demo.mp4`. H.264 video with AAC audio in an MP4 is a practical choice for mobile playback.
2. In `demo.js`, change `const demoSource = "";` to `const demoSource = "./demo.mp4";`. Save the file.
3. In GitHub Desktop, commit both changes and click **Push origin**. After Pages redeploys, open its address on a phone in a private window and play the video.
4. Generate the poster QR code from that final Pages address. Keep the repository and page URL stable after printing the QR code.

GitHub Desktop pushes via Git. GitHub blocks ordinary Git files over 100 MiB and warns above 50 MiB. A smaller web copy helps visitors who use mobile data.

Official guides: [GitHub Desktop](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop) · [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github#file-size-limits)
