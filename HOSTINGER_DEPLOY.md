# ANSHUN Firefighting Technology — Hostinger Deployment Blueprint

Follow this step-by-step guide to deploy your newly redesigned, premium B2B manufacturing website onto your **Hostinger hosting plan** (Shared Web Hosting, Cloud Hosting, or VPS).

Since this is a high-performance **React client-side SPA** (Single Page Application) built with Vite and Tailwind CSS, the most optimal way to deploy it on Hostinger is as a highly scalable static site. This ensures near-zero resource consumption on your hosting account, unlimited custom scale, and lightning-fast loading speeds on Hostinger's LiteSpeed servers.

---

## 📂 The Build Package

When you trigger the build, Vite compiles all components, styles, animations, and typography into a folder called **`dist`** at the root of your project:
* **`dist/assets/`**: Contains compressed, production-ready JavaScript and CSS configurations.
* **`dist/index.html`**: The unified landing anchor for the single-page application.
* **`dist/.htaccess`**: **(CRITICAL FOR HOSTINGER)** The Apache configuration rule we prepared. It directs Hostinger's webserver to route sub-URLs (like `/products`, `/factory`, or `/quote`) to `index.html` preventing immediate 404 errors when visitors refresh pages.

---

## 🛠️ Step 1: Generate the Production Build

Before uploading, compile the application into its final optimized state:

```bash
# Install dependencies (only required once on your local system)
npm install

# Build the production files
npm run build
```

This will output the fully compiled static website into your local **/dist** folder.

---

## 🌐 Step 2: Upload Files to Hostinger hPanel

You can upload your files via **Hostinger's hPanel File Manager** or standard **FTP (like FileZilla)**.

### Method A: Hostinger File Manager (Recommended & Fastest)
1. Log in to your **Hostinger hPanel**.
2. Navigate to **Websites** and click **Manage** next to your domain (`anshunfire.com`).
3. Search for "File Manager" and click it to open the directory viewer.
4. Open the **`public_html`** folder of your target domain.
5. Delete any placeholder files (like default `default.php` or `hostinger_index.html` if they exist).
6. Locate the contents of the **`dist`** folder on your computer.
7. **Drag and drop** or upload all contents of the `dist` folder directly into the `public_html` directory. 
   *(Note: Upload the files INSIDE the `dist` folder, not the `dist` folder itself. Your `public_html` directory should directly contain `index.html`, `.htaccess`, and the `assets` folder).*

### Method B: FTP (FileZilla)
1. Locate your **FTP Credentials** on Hostinger hPanel under **Files -> FTP Accounts**.
2. Connect using FileZilla (Host, Username, Password, Port: 21).
3. On the right-hand panel (remote server), navigate to the **`public_html`** folder.
4. On the left-hand panel (your computer), select all files inside the **`dist`** folder.
5. Right-click and choose **Upload**.

---

## 📈 Step 3: Verify the Live Deployment

Once the transfer is complete:
1. Open your browser and navigate to your domain (e.g., `https://anshunfire.com`).
2. Test the **interactivity**: nav headers, dropdown mega menus, live factory telemetry diagnostics, and responsive sizing quote generators.
3. Refresh the page while visiting a direct URL (e.g. `https://anshunfire.com/products`). The included **`.htaccess`** will smoothly resolve the path with zero 404 errors.

---

## 🔒 Step 4: Activating SSL (Free Let's Encrypt)
To project a Fortune 500 corporate image, guarantee all transmissions are encrypted:
1. Go to your Hostinger hPanel.
2. Search for **SSL**.
3. Select your domain and click **Install SSL**. Hostinger will automatically provision and authorize a completely free Lifetime SSL certificate.
