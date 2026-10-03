export default {
  desc: "Password generator: create a random password of 4 to 128 characters in your browser, with or without symbols, and see its entropy in bits.",
  "intro": [
    "A password generator returns a random password of the length you set, plus an entropy figure in bits. The password is built one character at a time from a fixed character set: 26 lowercase letters, 26 uppercase letters and 10 digits, giving 62 characters, or 81 when Symbols is set to Include, which adds 19 punctuation characters. Each character is chosen with the browser crypto random generator, so generation happens on your own device. Entropy is reported as length × log2(character set size), which is about 101 bits for a 16-character password with symbols and 95 bits without.",
    "A strong password is not just about mixed characters. What matters most is unpredictability, and one useful way to describe that is entropy. This calculator estimates entropy as length multiplied by log2 of the character set size. It also generates the password locally in the browser, which means the password is created on your device and is not sent anywhere by the page during generation."
  ],
  "steps": [
    "Choose the desired Length. Longer passwords usually improve security more reliably than merely adding a few special characters to a short password.",
    "Set Symbols to Include or Exclude depending on where the password will be used. Some older systems restrict symbols, while modern systems usually allow them.",
    "Click Generate again to create a new password with the current settings. The main Password output changes instantly, and the Entropy row updates to reflect the chosen length and character set size.",
    "Use the displayed password by copying it into the account you are creating or updating. For real accounts, a password manager is the safest place to store it rather than memorizing many random strings.",
    "Use the Copy button to put the password on your clipboard, then paste it straight into your password manager or the account you are creating. The site never writes a generated password to your browser history, and Share copies only the page address with no password in it."
  ],
  "example": {
    "title": "Example: estimating entropy without fixing the actual password",
    "text": [
      "Suppose you set Length to 20 and Symbols to Exclude. The actual password will differ every time you click Generate again, so there is no single fixed string to verify in advance, but the settings themselves are precise and verifiable.",
      "With symbols excluded, the character set contains 26 lowercase letters, 26 uppercase letters, and 10 digits, for a total of 62 characters. The entropy estimate shown by the page follows length times log2 of the character set size, so 20 times log2(62) is about 119 bits. That estimate describes the size of the search space if the password is generated uniformly from those 62 characters at each position."
    ]
  },
  "interpret": [
    "The Password line is the generated secret itself, while Entropy is an estimate of how many bits of uncertainty the generator settings provide. Higher entropy usually means a harder brute-force search, assuming the password is truly random and kept secret.",
    "In practice, length often helps more than complexity alone. A longer password from a password manager is usually a better choice than a short password that merely tries to look complicated.",
    "Unique per-site passwords matter just as much as strength. Even a strong password becomes a risk if you reuse it and one site is breached."
  ],
  "assumptions": [
    "The entropy estimate uses the formula length times log2 of the character set size. That is a useful idealized model, but it assumes every position is chosen independently and uniformly from the full available set.",
    "Generation happens locally in the browser using crypto-based randomness, and the page does not send the password anywhere as part of generation. The site never stores a generated password in your browser history and never writes it into a share link. The Copy button places it on your system clipboard, so anything that reads or syncs the clipboard, such as a clipboard manager, will also see it.",
    "Including symbols raises the character set size, but compatibility depends on the site or system where the password will be used. Some services restrict which symbols are allowed.",
    "This tool creates random passwords, not passphrases, account recovery plans, or multi-factor authentication. Strong account security also depends on safe storage, unique passwords, and two-factor authentication where available."
  ],
  "faqs": [
    {
      "q": "Are generated passwords sent to a server?",
      "a": "The password is generated locally in your browser, and the page does not need to send it anywhere in order to create it. That said, anything you personally copy, store, sync, or share afterward follows the security of those other tools."
    },
    {
      "q": "What does the entropy number mean?",
      "a": "It is an estimate of the search-space size expressed in bits. The calculator uses length times log2 of the character set size, which is a standard way to describe the strength of a uniformly random password generator."
    },
    {
      "q": "Is a longer password better than adding symbols?",
      "a": "Often yes. Extra length usually increases the search space very effectively, and it avoids compatibility issues on systems with odd symbol rules. Symbols still help, but length is usually the first lever to pull."
    },
    {
      "q": "Should I reuse a strong password on multiple sites?",
      "a": "No. Reuse turns one breach into many breaches. The safest habit is one unique password per site, stored in a reputable password manager."
    },
    {
      "q": "Do I still need two-factor authentication if the password is strong?",
      "a": "Yes, when the service offers it. Two-factor authentication adds another barrier if a password is stolen, guessed elsewhere, or captured by phishing."
    },
    {
      "q": "What does the Copy button do with my password?",
      "a": "It puts the password currently on screen onto your clipboard, and nothing else. The site does not record it, does not keep it in your browser history, and does not include it in a share link. Because it does reach your clipboard, be aware that a clipboard manager or cloud clipboard sync on your device will also see it, so paste it into your password manager and clear it if you want to be careful."
    }
  ],
  "sources": [
    {"name": "NIST", "url": "https://www.nist.gov/"},
    {"name": "MDN Web Docs", "url": "https://developer.mozilla.org/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
