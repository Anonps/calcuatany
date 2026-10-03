export default {
  desc: "Age calculator: get your exact age in years, months and days on any date, with total days, total weeks and days to your next birthday.",
  "intro": [
    "An age calculator returns your exact age in years, months and days for any date, plus total days, total weeks and days to your next birthday. The age is a calendar subtraction: years = target year − birth year, months = target month − birth month, days = target day − birth day. When the day difference is negative, the calculator borrows the length of the month before the target month and drops the month count by one; if the month count is negative too, it takes a year off and adds 12 months. The target date must be on or after the birth date, and both are read in UTC.",
    "Calendar age is not just total days divided by a fixed average. Real months have different lengths, leap years add an extra day, and birthdays near the end of the month can force a borrow when the target day is earlier than the birth day. This calculator handles those calendar details directly so the main result reads the way people normally describe age."
  ],
  "steps": [
    "Enter the person's birth date in Date of birth. Use the actual calendar date rather than an approximate month or year, because the day of month affects the final borrow logic.",
    "Set Age at date to the date you want to measure against. This can be today for a current age or any fixed date for planning, records, or backdated verification.",
    "Read the main Age result first. It shows full years, remaining months, and remaining days after the calculator performs any necessary borrowing from the previous month.",
    "Check the supporting rows for Total days, Total weeks, and Next birthday in. These help when you need a pure elapsed-day measure in addition to the calendar-style age.",
    "Use Share to copy a link with the same dates, Save if you want the result stored in this browser's local history, or Reset to return to the default dates."
  ],
  "example": {
    "title": "Example: a leap-day birthday",
    "text": [
      "Suppose Date of birth is 2000-02-29 and Age at date is 2026-10-02. Using the calculator with those exact inputs produces an age of 26 years 7 months 3 days, along with 9,712 total days and 1,387 total weeks.",
      "Here is the calendar logic behind that result. From 2000 to 2026 gives 26 years, and from February to October gives 8 months. But the day comparison is 2 minus 29, which is negative, so the calculator borrows from the previous month of the target date. September 2026 has 30 days, so -27 days becomes 3 days after borrowing, and the month count drops from 8 to 7. Leap years are already built into the date arithmetic, so February 29 is handled using the actual calendar rather than an estimate."
    ]
  },
  "interpret": [
    "The main Age line is the best choice when a person needs a calendar age stated in the familiar years, months, and days format. Total days and Total weeks are useful when you need an elapsed-duration view instead of a birthday-based description.",
    "Next birthday in counts forward from the target date to the next occurrence of the same month and day. For people born on February 29, that countdown follows the underlying calendar logic used by the tool rather than a legal rule from any specific jurisdiction.",
    "If you only care about completed years, use the first number in the Age result. The months and days show the unfinished portion since the last birthday."
  ],
  "assumptions": [
    "The calculator requires the Age at date to be on or after the Date of birth. If the target date is earlier, it returns an error instead of inferring what you meant.",
    "It measures age using UTC-based calendar dates, which avoids daylight-saving shifts and time-of-day issues. That makes it dependable for date-only comparisons, but it does not compute age down to hours or minutes.",
    "Month and day borrowing follow calendar month lengths. That is why the same number of elapsed days can translate into different month and day combinations depending on where the interval falls in the calendar.",
    "Legal definitions of age can vary in edge cases, especially for leap-day birthdays in official contexts. Use the calculator for informational planning unless a rulebook or authority specifies a different convention."
  ],
  "faqs": [
    {
      "q": "Why not just divide total days by 365?",
      "a": "Because that gives an approximation, not a calendar age. Years vary because of leap days, and the month and day parts depend on the actual lengths of the months crossed."
    },
    {
      "q": "How does the calculator handle February 29 birthdays?",
      "a": "It uses real calendar dates and lets the date math account for leap years automatically. That means leap-day births are included accurately in elapsed-day terms, even in years that do not contain February 29."
    },
    {
      "q": "Why do the months and days sometimes seem unexpected?",
      "a": "Because the calculator borrows days from the previous month when the target day is smaller than the birth day. Since months have different lengths, the remaining month and day pieces are not interchangeable like fixed units."
    },
    {
      "q": "Can I calculate age on a future date?",
      "a": "Yes. Age at date can be any date on or after the birth date, so the calculator is useful for checking upcoming birthdays, school cutoffs, or eligibility dates."
    },
    {
      "q": "What is the difference between Total days and the main Age result?",
      "a": "Total days is a pure elapsed count from one date to the other. The main Age result translates that elapsed time into completed years plus the remaining calendar months and days."
    },
    {
      "q": "Should I use this for legal or medical decisions?",
      "a": "Use it as a quick calculation aid, not as a substitute for professional or official guidance. If a contract, statute, or medical protocol defines age in a special way, follow that rule instead."
    }
  ],
  "sources": [
    {"name": "NIST", "url": "https://www.nist.gov/"},
    {"name": "ISO", "url": "https://www.iso.org/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
