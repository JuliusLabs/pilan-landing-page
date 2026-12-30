# Pilan landing page

Copy the entire folder to any static web host or into the public folder of a different project. The folder can be renamed. Serve index.html at a directory URL ending in a slash. Open index.html directly for a quick local preview. The page needs no installation, build command, API key or server code.

## Beta enrollment

All signup buttons link to the three steps at #beta. They work without JavaScript. The first two steps open Google Groups and the Play opt-in page in separate tabs. Google supplies the installation link after enrollment. Testers can leave private feedback on Google Play.

Step 1 links to the public About page because the default Conversations page is visible only to members. The fallback searches Google Groups for the group address. Visitors must sign in before joining.

Before sharing publicly, confirm that the Pilan Closed Test group allows self-joining and that pilan-testers@googlegroups.com is enabled on the published closed track. Compare the link in index.html (id="optin") with the web link from the Play Console Testers tab. It is currently based on the Android package com.pilan.app. If the track uses a different URL, replace the href. Test the steps with the same eligible non-owner Google account on the phone and in the browser.

## Files and publishing

- index.html contains the copy, enrollment links, privacy link and video dialog.
- style.css contains the responsive design. site.js handles the feature tour, mobile navigation and video playback.
- assets contains local app captures with fictional data, the brand mark, the floral illustration, a 48-second music-and-effects demo, and licensed fonts. Keep the font licenses with the files.
- For social previews, change the og:image value in index.html to the absolute HTTPS address of assets/share.jpg once the hosting URL is known.
- Before publishing, check the screenshots against the release, confirm the enrollment links and check access to the privacy policy on the live site.
