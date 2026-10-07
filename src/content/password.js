export default {
  title: "Secure Password Generator",
  desc: "Generate an unbiased random password locally using the browser cryptography API, with an optional symbol character pool.",
  intro: [`Passwords are generated locally with Crypto.getRandomValues() and unbiased rejection sampling. Each position is selected independently from the displayed character pool.`, `The entropy figure is theoretical: length × log2(pool size). It assumes every generated password remains secret and every character is selected uniformly. Reuse, disclosure, predictable edits or insecure storage reduce real security.`],
  steps: [`Choose a length. Longer unique passwords generally resist guessing better.`, `Choose letters and numbers or add symbols to the pool.`, `Generate a new password and store it in a reputable password manager.`, `Check the destination site's requirements; this generator does not force at least one character from every category.`],
  example: {title:"Example: a 16-character local password",text:[`With symbols enabled, every one of the 16 positions is sampled from the full displayed pool. The exact output changes on every generation.`, `Because categories are not forced, a valid random result can occasionally omit a symbol or digit. Generate again if a site requires particular categories.`]},
  interpret: [`Theoretical entropy compares the size of the possible password space; it is not a promise about account security.`, `A unique password matters: reusing a strong password lets one breach affect multiple accounts.`, `Multi-factor authentication adds protection but does not make password reuse safe.`],
  assumptions: [`The browser provides a trustworthy implementation of Crypto.getRandomValues().`, `Characters are sampled independently and uniformly; rejection sampling avoids modulo bias.`, `Generated passwords are not automatically transmitted or stored by the calculator. Browser extensions, clipboard history and device malware are outside this model.`],
  faqs:[
    {q:"Is the password sent to a server?",a:"No. Generation occurs in the browser. Be mindful of clipboard tools, extensions and anything you use to save or share it."},
    {q:"Does enabling symbols guarantee a symbol?",a:"No. Symbols join the random pool, but no category is forced. Generate again if a service requires one."},
    {q:"What does theoretical entropy mean?",a:"It is the logarithm of the number of possible outputs under uniform independent selection. It does not account for disclosure or reuse."},
    {q:"Why use rejection sampling?",a:"It prevents some characters from becoming slightly more likely when random integers are mapped to a pool whose size does not divide 2^32 evenly."},
    {q:"Should I memorize every password?",a:"A reputable password manager can create and store unique passwords, leaving you to protect its master password and recovery methods."},
    {q:"Is a password enough?",a:"Use multi-factor authentication where available and follow the service's recovery and security guidance."}
  ],
  sources:[{name:"MDN: Crypto.getRandomValues()",url:"https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues"},{name:"NIST: Digital Identity Guidelines",url:"https://pages.nist.gov/800-63-4/sp800-63b.html"}],
  reviewed:"2026-10-07",topic:"other"
};
