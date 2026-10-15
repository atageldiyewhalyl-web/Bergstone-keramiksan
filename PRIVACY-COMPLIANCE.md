# Privacy and cookie compliance runbook

Last technical review: 16 October 2026

This file documents the site's implemented data flows and the operational work that cannot be solved in source code alone. It is not legal advice. Re-audit the site with qualified German/EU counsel whenever providers, tags, forms, embeds, or business details change.

## Implemented controls

- Optional Google Tag Manager and Google Ads code does not load before affirmative consent.
- The first consent layer offers equally direct “necessary only”, settings, and accept choices. The site remains usable without consent.
- Consent is remembered locally for no more than six months under `bk-consent-v1`; it stores the policy version, marketing choice, and timestamp only.
- Visitors can reopen settings from every page via the footer and withdraw consent. Withdrawal clears accessible `_gcl_*` cookies and `_gcl_*` browser storage, then reloads the page if Google code had run.
- Google Consent Mode v2 starts denied. Google Ads storage and user-data signals are granted only after opt-in. Analytics storage and ad personalization remain denied.
- The privacy policy documents Vercel hosting/Blob, Google Ads, contact by phone/email/WhatsApp, local fonts/images, the 360° fallback, external links, reviews, legal bases, transfers, retention, rights, and the competent supervisory authority.
- The legal notice includes the company address, representative, register, VAT ID, MStV content responsibility, and consumer-dispute statement.

## Current optional tag inventory

- Container: `GTM-TB7WWZ2M`
- Google Ads destination: `AW-18505009738`
- Conversion linker
- Conversion events for WhatsApp, email, phone, route links, and call conversions
- No Google Analytics tag was found during the review.

## Required account and contract checks

- Keep the applicable Vercel data-processing agreement in the company records and confirm the subscribed plan includes the required DPA terms.
- Accept and retain the applicable Google Ads data-processing terms. Keep the EU user-consent settings and Consent Mode configuration current.
- Confirm that every processor and subprocessor used by the business is listed in the internal record of processing activities and that international-transfer safeguards are documented.
- Keep evidence of the exact banner text and consent version deployed for each material revision.
- Ensure that the legal company, representative, register, VAT, contact, and supervisory-authority details remain accurate.

## Release checklist

Run this whenever GTM, dependencies, hosting, forms, embeds, or external links change:

1. Open the site with a fresh browser profile.
2. Before choosing, confirm there is no request to Google Tag Manager, Google Ads, DoubleClick, or Google Analytics.
3. Choose “necessary only” and repeat the network check.
4. Accept marketing and confirm only the documented Ads tags load.
5. Reopen settings, withdraw, and confirm the page reloads without Google requests and without accessible `_gcl_*` storage.
6. Check keyboard use, visible focus, mobile layout, and that reject is no harder than accept.
7. Compare the live GTM container against the tag inventory above.
8. Update the privacy policy and increment `CONSENT_VERSION` for any material change to purposes, providers, tags, or consent copy.
9. Run `npm run lint` and `npm run build`.

## Change triggers requiring a new review

- Google Analytics, Meta Pixel, Hotjar, reCAPTCHA, YouTube, maps, social embeds, chat widgets, or another third-party script is added.
- A form begins sending or storing data on the site instead of merely opening the visitor's mail or WhatsApp app.
- Newsletter, customer account, e-commerce, payment, appointment, profiling, or remarketing functionality is added.
- Hosting, CDN, catalog storage, 360° tour provider, or business contact/legal details change.
- The GTM container gains a new tag, trigger, variable, or destination.

