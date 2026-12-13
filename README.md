# 🏁 Aeirryz Kai’s Photo Booth

Racing-theme photo booth: email → pili ng frame → 5s countdown + flash → auto-send sa email → reset para sa susunod.

## Paano i-publish (GitHub Pages)
1. Gumawa ng GitHub repo, i-upload ang **lahat ng files** dito (`index.html`, `config.js`, `assets/`).
2. Settings → Pages → Branch: `main` / root → Save.
3. Buksan ang `https://<username>.github.io/<repo>/` sa laptop (Chrome). Kailangan ang **https** para gumana ang camera.

## Camera
I-connect ang phone sa laptop gamit ang webcam app (Continuity Camera, DroidCam, Camo, Iriun, atbp.). Piliin ang phone sa dropdown sa camera screen. Live preview ang makikita sa laptop habang nagka-countdown.

## Auto-send sa email (libre, walang backend)
Naka-upload muna ang photo sa Cloudinary, tapos EmailJS ang nagpapadala ng email na may link at larawan.

**A. Cloudinary** (cloudinary.com)
1. Gumawa ng account → kopyahin ang **Cloud name**.
2. Settings → Upload → Add upload preset → Signing mode: **Unsigned** → Save → kopyahin ang preset name.

**B. EmailJS** (emailjs.com)
1. Email Services → Add service (Gmail) → kopyahin ang **Service ID**.
2. Email Templates → Create. Settings: **To Email** = `{{to_email}}`, Subject = `Your photo from {{event_name}} 🏁`. Content (HTML):
   ```html
   <h2>Thank you for celebrating with us!</h2>
   <p><a href="{{photo_url}}">Download your photo</a></p>
   <img src="{{photo_url}}" width="480">
   ```
   Kopyahin ang **Template ID**.
3. Account → **Public Key**. (Sa Security tab, i-limit sa domain mo.)

**C.** Ilagay lahat sa `config.js`. Kapag walang laman, hindi mag-sa-send; magse-save lang ng email at may Download button.

## Backup
- `AUTO_DOWNLOAD: true` sa `config.js` = auto-save ng bawat photo (JPEG) sa Downloads ng laptop.
- “Email list (CSV)” sa first screen (kanang baba) = lahat ng emails at status (sent / failed).

## Kapag gusto mag-edit
- Frames: `FRAMES` array sa `index.html`. Baby photos: `assets/`.
- Timer, reset time: `config.js`.
