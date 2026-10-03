export default {
  desc: "Date difference calculator: find the number of days, weeks and Monday-to-Friday work days between two dates, plus an approximate month count.",
  "intro": [
    "A date difference calculator returns the number of days between two dates, and adds three other views of the same interval: whole weeks with the leftover days, the number of Monday to Friday days inside it, and an approximate month count. The main figure is the absolute gap between the two dates, Days = |end − start|, computed in UTC so leap days and month lengths are included automatically and swapping the two dates does not change the result. Weeks are shown as complete seven-day blocks plus the remainder, work days exclude Saturdays and Sundays only, and Approx. months divides the total by 30.4375.",
    "This tool works directly with dates, so leap years and month lengths are automatically included in the day count. That is often more reliable than mental month-and-day borrowing. Instead of trying to express the interval as a custom mix of months and days, the calculator first finds the exact total number of days, then derives the supporting summaries from that one consistent measure."
  ],
  "steps": [
    "Enter the earlier or later date in Start date. You do not need to worry about order because the calculator uses the absolute difference between the two dates.",
    "Enter the other endpoint in End date. The tool compares the dates in UTC so that time zones and daylight-saving changes do not affect the result.",
    "Read the main Days result as the exact number of day boundaries between the two dates. This is the clearest measure when you need a precise elapsed span.",
    "Use the rows underneath to see Weeks as whole weeks plus leftover days, Work days (Mon–Fri) as weekdays only, and Approx. months as a rough monthly equivalent.",
    "Use Share to preserve the chosen dates in a link, Save to keep the result in local browser history, or Reset to return to the default date pair."
  ],
  "example": {
    "title": "Example: crossing February in a leap year",
    "text": [
      "Set Start date to 2024-02-27 and End date to 2024-03-15. With those exact inputs, the calculator returns 17 Days, 2 + 3 Weeks, 13 Work days, and 0.6 Approx. months.",
      "The key detail is that 2024 is a leap year, so February includes February 29. Rather than manually borrowing month lengths, the tool counts the actual elapsed days between the two UTC dates, which automatically includes the leap day. For workdays, it checks each day in the interval and counts Monday through Friday only. That means weekends are excluded, but public holidays are not, so the 13-workday result assumes an ordinary Monday-to-Friday schedule with no holiday calendar applied."
    ]
  },
  "interpret": [
    "Days is the exact measure to use when deadlines, grace periods, or waiting periods are defined in calendar days. Weeks is simply a readable breakdown of that same total into complete seven-day blocks plus the remainder.",
    "Work days counts Monday through Friday only. It is a practical planning shortcut, but it does not know anything about local holidays, company shutdowns, or half-days.",
    "Approx. months divides the day count by an average month length, so treat it as an estimate. If you need a contract-style month count, check the relevant rule because different contexts define month boundaries differently."
  ],
  "assumptions": [
    "The calculator counts the absolute difference between the two dates, so reversing Start date and End date gives the same result. It is designed to answer how far apart the dates are, not which one comes first.",
    "Work days means Monday through Friday only. No national holidays, religious holidays, school breaks, or company-specific nonworking days are removed.",
    "Leap years and varying month lengths are included automatically in the exact day count. The tool does not expose a separate borrowed-months-and-days output, because total days is the primary quantity it computes.",
    "Approx. months is based on an average month length and is not a precise count of billing months, rent months, or anniversary months."
  ],
  "faqs": [
    {
      "q": "Does the order of the dates matter?",
      "a": "No. The calculator swaps them internally if needed and reports the absolute gap. This is helpful when you simply want distance between dates rather than signed direction."
    },
    {
      "q": "Are both dates counted as full days?",
      "a": "The result is the elapsed difference between the two date points, not an inclusive count of named dates on a calendar. If you need inclusive counting for a policy or booking rule, add that rule separately."
    },
    {
      "q": "How are leap years handled?",
      "a": "They are built into the calendar math automatically. If your interval crosses February 29 in a leap year, that extra day is included in the total."
    },
    {
      "q": "Why are work days lower than I expected?",
      "a": "Work days excludes Saturdays and Sundays only. If your workplace counts some weekends, closes for holidays, or uses a different workweek, you will need to adjust the result manually."
    },
    {
      "q": "What does Approx. months really mean?",
      "a": "It converts total days into an average-month estimate so you can get a quick monthly sense of the interval. It is useful for rough planning, but it is not a legal or accounting definition of months."
    },
    {
      "q": "Can I use this for payroll or service-level agreements?",
      "a": "Often yes as a first check, especially for calendar-day counts. For payroll, contracts, or compliance work, confirm the exact counting rule because inclusive dates, holidays, and cut-off times can matter."
    }
  ],
  "sources": [
    {"name": "ISO", "url": "https://www.iso.org/"},
    {"name": "NIST", "url": "https://www.nist.gov/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
