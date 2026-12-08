# CheeseSMP: moving the store to Tebex

The store page keeps its own design. When a player clicks Checkout, the page sends their basket to Tebex, and Tebex takes the payment and delivers the items in-game. Tebex's checkout opens as a popup on desktop and in a new tab on phones.

## Status (December 7, 2026)

- Done: all 4 categories and 16 packages are created in Tebex, and `store.js` has the public token and every package ID. Checkout opens Tebex's payment window on the page. Tebex is still in **test payments** mode. The customer support email is cheesestoresupport@gmail.com (confirmed).
- Still to do:
  - **Create LuckPerms groups** named `basic`, `pro`, `ultra` and `og` on the server, because the rank packages run `lp user {username} parent add <group>`.
  - **Replace the placeholder commands.** Every cosmetic and crate key package only runs `say Thanks {username}…` for now, so buyers get nothing in-game until the real crate and cosmetics plugin commands go in (Tebex → Packages → Edit).
  - **Finish Tebex onboarding:** install the Tebex plugin and run `tebex secret`, link your wallet, then submit the store for review.
  - **Host the site off GitHub Pages** (step 4 below).
  - **Before the Plus trial ends** (about 89 days), make sure the store is on the free Starter plan.

## Setup checklist

1. **Create the Tebex store** at https://tebex.io (choose Minecraft), and install the Tebex plugin on the server.
2. **Add the packages** listed further down. Make **Support the Server** a $1.00 package: the store buys as many of it as the dollar amount the player picks.
3. **Connect the site:** in `store.js`, fill in:
   - `CONFIG.tebexToken`: your store's **public** token (Tebex panel → Integrations → API Keys). Never put the private or secret key in this file, because anyone can read it.
   - `TEBEX_PACKAGES`: the Tebex package ID next to each product.

   Products without an ID can't be checked out. The page uses the live prices from Tebex, so the prices always match.
4. **Move the hosting off GitHub Pages.** GitHub Pages doesn't allow sites that sell things, even when the payment happens on Tebex. A free option is **Cloudflare Pages**: create a project, choose *Direct Upload*, and drag in `index.html`, `store.js` and `style.css`. Read its terms when you sign up. If you own `cheesesmp.net`, you can point a subdomain such as `store.cheesesmp.net` at it.
5. **Make a test purchase** of something cheap, and check it arrives in-game.
6. **Then retire GitHub Pages:** repo Settings → Pages → turn it off.

## Products

This section lists every product from `store.js`, ready to re-create in the Tebex control panel. In Tebex, products are called **packages**.

**The delivery commands are examples.** They assume LuckPerms for ranks. Replace the crate, pet, trail and hat commands with the ones your own plugins use. Tebex swaps `{username}` for the buyer's name. In each package, set commands to run **when the player is online** if they give items, or **even if offline** for rank and permission commands.

## Categories

| Tebex category | Description |
| --- | --- |
| Ranks | Permanent ranks with cosmetic perks. Higher ranks include everything from the ones below. |
| Cosmetics | Stand out in the lobby and the world. Purely visual, no gameplay advantage. |
| Crate Keys | Open cosmetic crates at spawn for hats, trails, tags and more. |
| Support | Help cover hosting costs directly. Every bit keeps the server running. |

## Ranks (one-time purchases)

| Package | Price | Perks (package description) | Example command |
| --- | --- | --- | --- |
| CheeseSMP Basic | $4.99 | [Basic] chat prefix, yellow name colour, /hat command, Basic Discord role | `lp user {username} parent add basic` |
| CheeseSMP Pro | $9.99 | Everything in Basic, [Pro] chat prefix, coloured chat messages, /nick command, 1 particle trail | `lp user {username} parent add pro` |
| CheeseSMP Ultra | $19.99 | Everything in Pro, animated [Ultra] prefix, custom join message, all particle trails, cosmetic pet, reserved slot when full | `lp user {username} parent add ultra` |
| OG (limited time) | $2.99 | Exclusive [OG] prefix, OG name colour, OG Discord role, name in the server credits, stacks with any other rank | `lp user {username} parent add og` |

- Set a purchase limit of 1 per player on every rank.
- For upgrades, consider Tebex's upgrade feature, which lets Basic owners pay the difference for Pro.
- **OG:** add a global purchase limit or an expiry date so it really is limited.
- **Discord roles:** Tebex has a Discord integration that can give roles on purchase.

## Cosmetics

| Package | Price | Description | Example command |
| --- | --- | --- | --- |
| Trail Pack | $2.99 | 6 particle trails: flames, hearts, notes, sparkles, smoke and cheese crumbs | *(your cosmetics plugin's permission or command)* |
| Pet Mouse | $3.99 | A tiny cosmetic mouse that follows you around | *(your pets plugin)* |
| Custom Chat Tag | $4.49 | Your own tag, up to 10 characters, approved by staff | Manual: ask for the tag in a package variable, then staff set it |
| Hat Pack | $2.49 | 5 decorative hats, including the Cheese Wheel Crown | *(your cosmetics plugin)* |

## Crate keys

| Package | Price | Example command |
| --- | --- | --- |
| 1 Crate Key | $5.00 | `crate key give {username} cosmetic 1` |
| 3 Crate Keys | $13.50 (save 10%) | `crate key give {username} cosmetic 3` |
| 5 Crate Keys | $25.00 | `crate key give {username} cosmetic 5` |
| 10 Crate Keys | $40.00 (save 20%) | `crate key give {username} cosmetic 10` |

Paid crates are random rewards. Check that they meet Mojang's commercial usage guidelines and Tebex's rules before you list them. At minimum, keep the rewards cosmetic only and show the drop odds.

## Support

| Package | Price | Notes |
| --- | --- | --- |
| Support the Server | Pay what you want, $1–$500 | Use Tebex's "customer chooses price" option if your plan has it. Otherwise, make a few fixed tiers. |
| Cover a Hosting Day | $0.50 | Card fees take a large share of very small payments. Consider a $1 minimum. |
| Cover a Month | $15.00 | |
| Cover a Year | $180.00 | |

## Store text to copy over

- **Server IP:** cheesesmp.net
- **How do I get my purchase?** Enter your exact Minecraft username at checkout. Items are delivered automatically, usually within a few minutes.
- **Is anything pay-to-win?** No. Everything is cosmetic or a convenience that doesn't affect gameplay.
- **Refunds:** All purchases are final. Contact us on Discord if delivery goes wrong.
