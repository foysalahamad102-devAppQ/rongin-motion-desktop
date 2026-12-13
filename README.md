# রঙিন মোশন — ডেস্কটপ (Windows / Mac / Linux)

একটাই মেইন HTML থেকে তিনটা আলাদা ডেস্কটপ অ্যাপ। হালকা **Tauri v2** দিয়ে বানানো, তাই ফাইল ছোট আর দ্রুত খোলে।

## কীভাবে কাজ করে

- `src/index.html` — মেইন অ্যাপের HTML (v1.5.0)। এটাই একমাত্র সোর্স; মেইন আপডেট হলে এই ফাইলটা বদলালেই তিন প্ল্যাটফর্মে একই আপডেট যাবে।
- `src/update-check.js` — অ্যাপ খুললে মেইনের `version.json` দেখে; নতুন সংস্করণ থাকলে নিচে বার্তা দেখায়। তাই আপডেট সব প্ল্যাটফর্মে একসাথে পৌঁছায়।
- `src-tauri/` — Tauri-র Rust অংশ, আইকন আর কনফিগ।
- `.github/workflows/build-desktop.yml` — GitHub Actions-এ Windows, Mac (universal: Intel + Apple Silicon) আর Linux বিল্ড একসাথে হয়।

## বিল্ড করা

GitHub-এ এই রিপোতে **Actions → Build Desktop → Run workflow** চালালেই তিন প্ল্যাটফর্মের ইনস্টলার তৈরি হবে:

- Windows: `.exe` / `.msi`
- Mac: `.dmg`
- Linux: `.deb` / `.AppImage`

অথবা `desktop-v1.5.0` জাতীয় ট্যাগ পুশ করলেও বিল্ড শুরু হবে।

নিজের কম্পিউটারে: `npm install` তারপর `npm run build` (Rust লাগবে)।

## জানা সীমা

- Mac-এ Apple-এর সাইন (notarization) ছাড়া প্রথমবার "অজানা ডেভেলপার" সতর্কবার্তা আসতে পারে — ডান-ক্লিক → Open দিলে খুলবে। সাইন করতে Apple Developer অ্যাকাউন্ট (বছরে $99) লাগে।
- Windows-এও SmartScreen সতর্কবার্তা আসতে পারে — "More info → Run anyway"।
- লাইসেন্স ব্যবস্থা মেইন অ্যাপেরটাই; ডেস্কটপে আলাদা কিছু বদলানো হয়নি।
