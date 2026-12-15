# অবদান রাখার নিয়ম

ধন্যবাদ! যেকোনো সাহায্য কাজে লাগে।

> **লাইসেন্স ও অবদান:** এই অ্যাপ PolyForm Noncommercial 1.0.0 লাইসেন্সে (© মো. মাহফুজুর রহমান, দেখো [`NOTICE.md`](NOTICE.md))। Pull Request পাঠালে তুমি সম্মতি দিচ্ছ যে তোমার অবদান এই লাইসেন্সে প্রকাশিত হবে, আর মালিক সেটা অন্য শর্তেও (প্লে স্টোরের অ্যাপসহ) প্রকাশ করতে পারবেন; তোমার নাম অবদানকারী হিসেবে থাকবে।
> *By sending a pull request you agree your contribution is published under this licence and that the owner may also publish it under other terms (including the store app); you will be credited.*

## সহজ কাজ (কোডিং লাগে না)
- **বাংলা অর্থ ঠিক করা:** `data/words.js`-এ লাইনটা খুঁজে ৬ নম্বর ঘর বদলাও। একাধিক অর্থ `;` দিয়ে আলাদা করো।
- **উদাহরণ বাক্য যোগ:** `data/sentences.js`। চীনা ও পিনইন খণ্ডের সংখ্যা মিলতে হবে; বাক্যে HSK লেভেলের শব্দ ব্যবহার করো।
- **উৎসাহবাণী/প্রবাদ যোগ:** `js/fx.js`-এর উপরের তালিকাগুলো।

GitHub-এর ওয়েবসাইটেই ফাইল খুলে ✏️ (Edit) চেপে বদলানো যায়, তারপর “Propose changes”।

## কোড পরিবর্তন
- কোনো build ধাপ নেই — সাধারণ HTML, CSS, JavaScript।
- পরিবর্তনের পর `index.html` ব্রাউজারে খুলে সব মোড একবার চালিয়ে দেখো; কনসোলে কোনো error যেন না থাকে।
- ডেটা ফাইলে কমা ও উদ্ধৃতিচিহ্ন ঠিক আছে কি না খেয়াল করো — একটা ভুলে পুরো তালিকা লোড হবে না।

## Pull Request
1. Fork করো → নতুন branch বানাও → পরিবর্তন commit করো।
2. কী বদলেছ আর কেন, ছোট করে লেখো।

---

# Contributing (English)

Thank you! Any help is useful.

**Easy (no coding):**
- **Fix a Bangla meaning:** in `data/words.js`, find the line and edit the 6th field. Separate several meanings with `;`.
- **Add example sentences:** edit `data/sentences.js`. The Chinese chunks and pinyin chunks must have the same count.
- **Add encouragement messages or proverbs:** edit the lists at the top of `js/fx.js`.

You can edit files directly on GitHub (✏️ Edit → *Propose changes*).

**Code:** there is no build step; the app is plain HTML, CSS and JS. After a change, open `index.html`, try every mode and check the browser console for errors. Be careful with commas and quotes in data files, because one mistake stops the whole list from loading.

**Pull requests:** fork, create a branch, commit, and briefly describe what you changed and why. Commit messages starting with `feat:` create a minor release; other commits create a patch release.
