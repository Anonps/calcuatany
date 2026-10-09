const EMAIL = 'contact@calcuatany.com';
const UPDATED = 'October 2, 2026';

export const legal = {
  about: {
    title: 'About CalcuAtAny',
    desc: 'CalcuAtAny offers free, fast and private online calculators for finance, health, math, dates and unit conversion, with plain-language explanations.',
    updated: UPDATED,
    sections: [
      { h: 'Our mission', p: [
        'CalcuAtAny is a free collection of online calculators built to be fast, easy to use on any device and honest about what the numbers mean. We believe a calculator should not only give you an answer but also show how that answer was reached, so every tool on this site comes with the formula, a worked example, the assumptions behind it and answers to common questions.',
        'The site covers everyday needs in five areas: personal finance (mortgages, loans, savings, tax and tips), health and fitness (BMI, calorie needs, body fat, pace), math (percentages, fractions, statistics, a scientific calculator), dates and time, and unit conversion.' ] },
      { h: 'Who runs CalcuAtAny', p: [
        'CalcuAtAny is designed, built and maintained by Khaled Alaseri. The calculators are written from first principles using standard, publicly documented formulas, and every page is reviewed against its sources before it is published.',
        'The site is an independent project: we are not affiliated with any bank, lender, insurer, government agency or medical organization, and no third party has input into how the tools work. If a correction is needed, we make it and we say so.' ] },
      { h: 'How the calculators work', p: [
        'All calculations run directly in your web browser. What you type is processed on your device and is not sent to a server. If you choose to save a result to your history, it is kept only in your own browser storage and you can clear it at any time. If you share a result, the values are placed in the share link so it can restore them, so read a shared link before you send it.',
        'Formulas follow standard, publicly documented methods. Where a calculator makes simplifying assumptions, for example ignoring insurance premiums, local taxes or rounding rules used by a specific lender, the page says so under the heading about assumptions and limitations.' ] },
      { h: 'How we test and correct', p: [
        'Before a calculator is published, we test it against known reference values and hand-checked examples. Pages are re-reviewed periodically, and each page shows the date it was last reviewed. Sources and further reading are listed on every tool page so you can verify the method yourself.',
        'If you find an error or a result that looks wrong, please write to ' + EMAIL + ' with the calculator name and the values you entered, and we will investigate and correct it.' ] },
      { h: 'Independence and funding', p: [
        'CalcuAtAny is an independent website. We show advertising through Google AdSense to cover hosting and development costs. Advertising never changes how a calculator computes its result, and we do not recommend lenders, insurers, medical products or any financial product. See our Editorial Policy for details.' ] },
      { h: 'Editorial standards in brief', p: [
        'Every tool page is written in plain language, shows the formula it uses, works through at least one example with real numbers, and states its assumptions and limitations. Content is informational only and is not financial, legal or medical advice. For decisions with material consequences — a mortgage, an investment, a tax filing, a medical question — confirm the numbers with a licensed professional.' ] },
      { h: 'Contact', p: [ 'Questions, corrections and suggestions are welcome at ' + EMAIL + '.' ] },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    desc: 'How CalcuAtAny handles your data: calculations stay in your browser, how cookies and Google advertising work, and your choices and rights.',
    updated: UPDATED,
    sections: [
      { h: 'Summary', p: [
        'The values you enter into our calculators are processed in your browser and are not sent to a server. If you save a result, it is kept in your own browser. We do not require accounts and we do not ask for personal information in order to use the calculators. This policy explains what limited information is collected when you visit the site, how advertising and cookies work, and the choices you have.' ] },
      { h: 'Information we collect', p: [
        'Calculator inputs and results: processed locally on your device only. If you press Save, the result and the time are stored in your browser local storage on your own device. You can remove them with the Clear button on the calculator page or by clearing your browser data. If you use Share, the values you entered are placed in the link itself so the link can restore them, so treat a shared link as you would treat the values in it.',
        'Preferences: your choice of light or dark theme is saved in local storage so the site looks the same next time you visit.',
        'Server and network logs: our hosting and content delivery provider, Cloudflare, processes technical data such as IP address, browser type, requested page and date and time in order to deliver the site, keep it secure and prevent abuse. We do not use this data to identify you.',
        'Analytics: Google Analytics 4 records which pages are viewed and where the visit came from. It runs with consent denied and sets no cookie, so it does not build a profile of you. See the Analytics section for details.',
        'Messages: if you email us, we receive your email address and the content of your message, and we use it only to reply to you.' ] },
      { h: 'Analytics', p: [
        'We use Google Analytics 4 to understand which calculators are useful and how visitors find the site. It is configured in Google Consent Mode with every storage category set to denied before the tag loads, so no analytics cookie is ever set and no consent banner is required. Analytics runs in its cookieless mode: it records page views, referrers and general device information such as browser and country, without building a profile of you or linking your visits across sites.',
        'The measurement data is processed by Google. When you use Share, the values you entered are placed in the link itself so the link can restore them, and the address bar then shows those values. Analytics is configured to report only the page path, never the query string, and a referrer from this site is stripped the same way. So the numbers you type into a calculator are never sent to Google, even though a shared link contains them. You can read how Google handles information collected through its services at https://policies.google.com/technologies/user-data.' ] },
      { h: 'Cookies and similar technologies', p: [
        'Cookies are small files placed on your device. Local storage is a similar browser feature. Our own site uses local storage for your theme and your optional calculator history. We do not set our own tracking cookies.',
        'Third parties that provide advertising or measurement on this site may set or read cookies and use similar technologies, as described below. You can control or delete cookies in your browser settings, and where required by law a consent message is shown before personalized advertising cookies are used. See also our Cookie Policy.' ] },
      { h: 'Advertising and Google AdSense', p: [
        'We use Google AdSense to display advertisements on this site. Google and its partners are third-party vendors that set cookies or use similar technologies to serve and measure ads, and in some cases to personalize them, based on your prior visits to this and other websites and on other information they hold.',
        'Google uses advertising cookies to enable it and its partners to serve ads to you based on your visit to our site and other sites on the internet. Where permitted, you can opt out of personalized advertising by visiting Google Ads Settings at https://adssettings.google.com. You can also opt out of some third-party vendors that use cookies for personalized advertising by visiting https://www.aboutads.info. To learn how Google uses information from sites that use its services, see https://policies.google.com/technologies/partner-sites.',
        'For visitors in the European Economic Area, the United Kingdom and Switzerland, a consent message is shown before personalized advertising cookies are used, and you can change or withdraw your consent at any time. If you do not consent, we may show non-personalized ads or no ads at all, depending on the settings in force.',
        'What you type into a calculator is processed in your browser and is not sent to a server, and results you explicitly save stay in your own browser. Advertising partners therefore never receive your calculator input or saved results.' ] },
      { h: 'Legal bases and your rights (GDPR and UK GDPR)', p: [
        'Where the GDPR applies, we rely on legitimate interests to operate and secure the site and on your consent for non-essential cookies and personalized advertising. You have the right to access, correct or delete personal data we hold about you, to object to or restrict processing, to data portability, to withdraw consent at any time, and to complain to your local data protection authority. Because we hold very little personal data, most requests concern emails you have sent us. Write to ' + EMAIL + ' to exercise these rights.' ] },
      { h: 'California and other US state privacy rights', p: [
        'Residents of California and certain other US states may have the right to know what personal information is collected, to request deletion and to opt out of the sale or sharing of personal information for cross-context behavioral advertising. We do not sell personal information in exchange for money. Advertising partners may collect identifiers through cookies as described above, and you can opt out through Google Ads Settings, through your browser privacy controls, or by contacting us at ' + EMAIL + '.' ] },
      { h: 'Children', p: [
        'The site is a general audience website and is not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.' ] },
      { h: 'Data retention and security', p: [
        'We keep emails only as long as needed to respond and to meet legal obligations. The site is served over HTTPS. No system is perfectly secure, but because calculations stay on your device the amount of data at risk is minimal.' ] },
      { h: 'Links to other sites', p: [
        'Some pages link to external reference sources such as government agencies. We are not responsible for the privacy practices or content of other websites.' ] },
      { h: 'Changes to this policy', p: [
        'We may update this policy from time to time. The date at the top of this page shows when it was last revised. Material changes will be reflected on this page.' ] },
      { h: 'Contact', p: [ 'Privacy questions and requests: ' + EMAIL + '.' ] },
    ],
  },

  terms: {
    title: 'Terms of Use',
    desc: 'The terms that apply when you use CalcuAtAny calculators and content, including disclaimers, acceptable use and limits of liability.',
    updated: UPDATED,
    sections: [
      { h: 'Acceptance of terms', p: [
        'By accessing or using calcuatany.com you agree to these Terms of Use. If you do not agree, please do not use the site.' ] },
      { h: 'Informational purposes only', p: [
        'The calculators and articles are provided for general information and education. They are not financial, tax, legal, investment, medical or other professional advice, and they do not create a professional relationship. Results are estimates based on the inputs you provide and on simplifying assumptions. Always confirm important figures with official documents, your lender, an accountant or a qualified health professional before making decisions.' ] },
      { h: 'No warranty', p: [
        'The site and all content are provided as is and as available, without warranties of any kind, express or implied, including accuracy, completeness, fitness for a particular purpose and non-infringement. We work to keep calculations correct but do not guarantee that results are error-free or suitable for your situation.' ] },
      { h: 'Limitation of liability', p: [
        'To the fullest extent permitted by law, CalcuAtAny and its owners will not be liable for any direct, indirect, incidental, consequential or special damages, or any loss of money, data or opportunity, arising from your use of or inability to use the site or from reliance on any result.' ] },
      { h: 'Acceptable use', p: [
        'You agree not to misuse the site. This includes attempting to disrupt or overload it, scraping it in a way that harms its performance, probing for security weaknesses without permission, or using it for unlawful purposes. You may not use automated means to generate ad impressions or clicks.' ] },
      { h: 'Intellectual property', p: [
        'The text, design, code and layout of the site are owned by CalcuAtAny or its licensors and are protected by copyright. You may use the calculators for personal and internal business purposes and may quote short excerpts with a link back to the source. You may not republish or resell substantial parts of the site without written permission.' ] },
      { h: 'Advertising and third-party content', p: [
        'The site may display advertisements and links provided by third parties. We do not control and are not responsible for third-party content, products or services, and displaying an ad is not an endorsement.' ] },
      { h: 'Changes and availability', p: [
        'We may modify the site, these terms or discontinue any feature at any time. Continued use after changes means you accept the updated terms. We do not guarantee uninterrupted availability.' ] },
      { h: 'Governing law', p: [
        'These terms are governed by the laws applicable in the jurisdiction in which the site owner resides, without regard to conflict of law rules, except where mandatory consumer protection laws in your country provide otherwise.' ] },
      { h: 'Contact', p: [ 'Questions about these terms: ' + EMAIL + '.' ] },
    ],
  },

  contact: {
    title: 'Contact Us',
    desc: 'Contact CalcuAtAny to report a calculation error, suggest a new calculator, ask a privacy question or request a correction.',
    updated: UPDATED,
    sections: [
      { h: 'Get in touch', p: [
        'We read every message. Email us at ' + EMAIL + ' for any of the following: a result that looks incorrect, a suggestion for a new calculator or feature, a privacy or data request, an accessibility problem, or a general question about the site.',
        'Please include the page address, the values you entered and what you expected to see. This helps us reproduce the issue quickly. We aim to reply within a few business days.' ] },
      { h: 'What we cannot help with', p: [
        'We cannot give personal financial, tax, legal or medical advice, and we cannot review individual loan offers or health results. For those, please consult a licensed professional.' ] },
    ],
  },

  'editorial-policy': {
    title: 'Editorial Policy',
    desc: 'How CalcuAtAny researches, writes, tests and updates its calculators and articles, and how advertising is kept separate from content.',
    updated: UPDATED,
    sections: [
      { h: 'Our standards', p: [
        'Every calculator page is written to help a visitor understand a number, not only to produce one. Each page explains what the calculator does, how to use it, the exact formula, a worked example with verified figures, how to interpret the result, and the assumptions and limits of the method.' ] },
      { h: 'Accuracy and testing', p: [
        'Formulas come from standard published methods. Before a calculator is published, its results are checked against hand calculations and reference values, and the figures used in worked examples are generated by running the actual calculator code so the page and the tool agree.' ] },
      { h: 'Sources', p: [
        'For finance, health and other topics where accuracy matters, we link to authoritative references such as government and standards organizations. We summarize in our own words and do not copy text from other websites.' ] },
      { h: 'Updates and corrections', p: [
        'Pages show a last reviewed date. We review content periodically and when rules, rates or guidance change. If you report an error we verify it, correct the page and update the review date. Send reports to ' + EMAIL + '.' ] },
      { h: 'Advertising independence', p: [
        'Advertisements are placed separately from the calculator and are labeled as advertising. Advertisers cannot influence calculations, article content or which calculators we publish. We do not publish sponsored articles that are presented as editorial content, and we do not recommend lenders, insurers or products.' ] },
      { h: 'Health and financial content', p: [
        'Pages about money and health carry a disclaimer because results are general estimates. They are intended to support learning and planning conversations with qualified professionals, never to replace them.' ] },
    ],
  },

  disclaimer: {
    title: 'Disclaimer',
    desc: 'Important notice: CalcuAtAny calculators provide estimates for information only and are not financial, tax, legal or medical advice.',
    updated: UPDATED,
    sections: [
      { h: 'Not professional advice', p: [
        'Everything on CalcuAtAny is provided for general informational purposes. Calculators and articles are not financial, investment, tax, legal, accounting or medical advice and must not be used as a substitute for advice from a qualified professional who knows your circumstances.' ] },
      { h: 'Estimates only', p: [
        'Results depend on the values you enter and on simplified assumptions. Real loans, taxes, investments and health outcomes involve factors that a general calculator cannot capture, such as fees, rate changes, local rules, individual biology and rounding conventions used by institutions.' ] },
      { h: 'Health information', p: [
        'Health calculators such as BMI, calorie needs, body fat, ideal weight and due date give population-based estimates. They are not a diagnosis. Talk to a doctor or registered dietitian before changing your diet, exercise or medical care, and seek urgent care for any medical emergency.' ] },
      { h: 'Use at your own risk', p: [
        'You are responsible for decisions you make using this site. See our Terms of Use for the full limitation of liability.' ] },
    ],
  },

  'cookie-policy': {
    title: 'Cookie Policy',
    desc: 'What cookies and local storage CalcuAtAny and its future advertising partners use, and how you can accept, refuse or control them in your browser.',
    updated: UPDATED,
    sections: [
      { h: 'What are cookies', p: [
        'Cookies are small text files stored on your device by a website. Local storage is a similar browser feature that keeps data on your device. They are used to remember preferences, keep sites secure, measure usage and deliver advertising.' ] },
      { h: 'What we use', p: [
        'Essential and preference storage: the site stores your light or dark theme choice and, only if you press Save, your calculator history, in your browser local storage. This data stays on your device.',
        'Advertising: Google AdSense and its partners may set cookies or use similar technologies to serve and measure ads and, where you consent, to personalize them.',
        'Analytics: Google Analytics 4 is loaded with consent denied, so it sets no cookie of its own. It reports page views and referrers in a cookieless form.',
        'Security and delivery: Cloudflare may set cookies or use similar techniques to protect the site from abuse and to deliver pages efficiently.' ] },
      { h: 'Your choices', p: [
        'Consent: for visitors in the European Economic Area, the United Kingdom and Switzerland, a consent message is shown before personalized advertising cookies are used, and you can change or withdraw your consent at any time.',
        'Browser controls: most browsers let you block or delete cookies and clear local storage. Blocking some cookies may reduce functionality such as remembering your theme.',
        'Advertising controls: manage personalized ads at https://adssettings.google.com and learn more at https://www.aboutads.info.' ] },
      { h: 'More information', p: [
        'See our Privacy Policy for how data is handled in general, or contact ' + EMAIL + '.' ] },
    ],
  },
};
