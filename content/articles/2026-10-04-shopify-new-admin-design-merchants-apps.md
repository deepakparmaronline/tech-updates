---
title: Shopify’s New Admin Design and How to Find a Missing App
description: Find search, alerts and the store switcher in Shopify’s new admin. Check a missing app or order action without reinstalling anything or changing staff access.
category: Shopify
author: Deepak Parmar
date: 2026-10-04
readingTime: 4 min read
featuredImage: /images/shopify-new-admin-design-merchants-apps.svg
tags:
- Shopify
- Shopify admin
- Ecommerce
- Shopify apps
keyTakeaways:
- Look in the desktop sidebar for search, alerts and the store switcher. Their mobile browser locations differ.
- Compare the same store and order before deciding that an app action is missing.
- An embedded app can keep its earlier appearance even after the surrounding Shopify admin changes.
faqs: []
updated: '2026-12-30'
editorialContribution: A read only check holds the store, order and device type constant to distinguish lost shortcuts, staff access differences and missing app actions.
editorialFormat: flexible
---

“The returns app is gone” can mean three very different things during a busy shift. The shortcut disappeared, the app won't open, or the button you use on an order is missing. Start by expanding the Shopify admin sidebar, checking the store name and searching for the app. Leave the installation alone while you narrow it down.

Shopify [began rolling out its redesigned admin on September 15, 2026](https://changelog.shopify.com/posts/see-the-shopify-admin-s-new-look). The new frame moved some familiar controls and changed spacing, icons and type. It also made old training screenshots harder to follow.

## Where did the top bar controls go?

On desktop, expand the sidebar. Search, notifications and the store picker now live there. Click the current store name, then **View all** if you need to search a longer list. Two stores using the same account can have very similar names. Check which one you're in before looking up an order.

In a **mobile browser**, go to Home for the store switcher and alerts in the header. Search is at the bottom of the screen. If a colleague sends a screenshot from the installed Shopify app, ask which device and app they're using before comparing it to your browser. [Shopify's navigation guide](https://help.shopify.com/en/manual/shopify-admin/shopify-admin-overview) separates those instructions.

Sidekick also moved. Look for a floating chat at the bottom of the page where you previously expected a side panel.

## Find out which part of the returns workflow is missing

Imagine a staff member who can open an order but can't find the usual returns action. Keep the order open in one tab. Use a second tab in the same store for the checks below. Stop before creating a return, refunding a payment or reinstalling an app.

1. **Find the app by name.** Use admin search and clear any Orders filter with the X. Select Apps and search again. [Shopify allows one admin search filter at a time](https://help.shopify.com/en/manual/shopify-admin/admin-search). An empty order search tells you little about installed apps.
2. **Open the app from the result.** If its home page loads and the only missing piece was the sidebar shortcut, you can pin the app again for quick access. If you see a permission message, keep the wording for your store administrator.
3. **Compare the same order.** Ask a colleague who already has permission to view it to open that order in their own account on desktop. Confirm the store, the order and where each of you is looking. Comparing their fulfilled order with your unfulfilled order introduces another possible reason for the difference.
4. **Change one thing.** If neither of you sees the action, check a second order on which that action is normally available. Keep the store, account and browser the same for this comparison.

### How to read the result

| Observation | Best next check |
| --- | --- |
| App opens from search but has no shortcut | Check the pinned list. No installation change is needed to open it. |
| Only one person can open the same app | Ask the administrator to compare existing roles and app access. Avoid granting broad access as a test. |
| Both people can open the app but only one sees the order action | Give the administrator the exact action name. Opening an app and using a particular action are separate checks. |
| The action appears for both people on the second order only | Compare the app's eligibility rules with the first order's status and line items. |
| Nobody sees it on either order | Ask the app provider where that action should appear and whether its requirements changed. |

This is a diagnostic exercise based on Shopify's documentation. We didn't access a merchant account. A difference between staff accounts gives you a lead to investigate, not proof of a particular permission setting.

## Why the app itself might still look familiar

[Shopify's developer notice](https://shopify.dev/changelog/posts/prepare-your-app-for-the-shopify-admins-new-look) distinguishes Admin UI extensions and App Home UI extensions, which inherit the refreshed styles, from apps that draw their own embedded interface. Those apps can retain their earlier styling. A change of typeface at the edge of an app is weak evidence of a broken integration.

For a useful support ticket, write something like “Desktop browser, same store and order, two authorized staff accounts. Both can open the returns app from search. Only one sees Create return on the order page. Neither submitted a return.” Supply order identifiers only through an approved private support channel.

If your concern is what shoppers see, check the public storefront separately. Changing the admin sidebar doesn't require rebuilding a theme. [Shopify Canvas and store design](/articles/shopify-canvas-ai-store-design-workspace/) cover a different part of the work.
