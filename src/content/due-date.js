export default {
  title: "Pregnancy Due Date Estimate from Last Period",
  desc: "Due date calculator: adds 280 days to the first day of your last period to give an estimated due date, plus weeks elapsed and the second trimester start.",
  intro: [
    "The pregnancy due date calculator returns an estimated due date by adding 280 days to the first day of your last period: due date = LMP + 280 days, where LMP is the date you enter. That single date drives every output on the page. Elapsed since entered LMP counts the whole days from that date to today and displays them as weeks and remaining days, and shows a dash instead if the date is still ahead of you. 13 weeks after entered LMP is set at LMP + 91 days. Enter one date and the calculator gives you all three.",
    "This estimate is helpful for planning appointments, understanding gestational age, and putting common milestones on a calendar. It is still only an estimate. Menstrual cycles vary, ovulation does not happen on the same day for everyone, conception may occur earlier or later than expected, and dating can change after an ultrasound. Only about 4 to 5 percent of babies are born on the estimated due date, so the output should be read as a planning marker rather than a promise. For personal guidance, a clinician is the right source."
  ],
  steps: [
    "Enter the First day of last period exactly as a calendar date. This tool uses that date as the starting point for every result it shows.",
    "The main line adds 280 days to the First day of last period to produce the LMP-based estimated due date. That is the entire due-date formula used here.",
    "Look at Elapsed since entered LMP if your entered date is in the past. The calculator counts whole days from the First day of last period to today, then expresses that as weeks and days.",
    "Check 13 weeks after entered LMP for a simple milestone date. In this implementation, that date is the First day of last period plus 91 days.",
    "Use the output for planning, not certainty. If your cycles are not close to 28 days, if you conceived with assisted reproduction, or if your clinician has already redated the pregnancy, their dating guidance matters more than a general calculator."
  ],
  example: {
    title: "Example: LMP on 2026-01-15",
    text: [
      "Suppose the First day of last period is 2026-01-15. With that input, the calculator shows an LMP-based estimated due date of 2026-10-22 and 13 weeks after entered LMP as 2026-04-16. Both calculated dates are fixed by the input, so they do not change from one visit to the next.",
      "The due-date math is straightforward: the calculator adds 280 days to 2026-01-15, which lands on 2026-10-22. For the milestone row, it adds 91 days to the same starting date to get 2026-04-16. Elapsed since entered LMP is the one row that is not fixed: it shows elapsed calendar time when the page is viewed. It can continue beyond a typical pregnancy and does not confirm that a pregnancy is ongoing."
    ]
  },
  interpret: [
    "Treat the LMP-based estimated due date as the center of a window, not a deadline. A pregnancy can progress normally even when birth happens before or after that date, and most babies do not arrive exactly on it.",
    "If Elapsed since entered LMP seems different from what you expected, remember that this tool is anchored only to the First day of last period. Ovulation timing, cycle length, early ultrasound dating, and provider adjustments can all change the clinically used gestational age.",
    "The output is most useful when it supports planning for prenatal visits, leave timing, and milestone awareness. For personal counseling, especially if your cycles are irregular or you have symptoms or concerns, a clinician can give more accurate and individualized guidance."
  ],
  assumptions: [
    "This calculator uses only the First day of last period and assumes a 280-day pregnancy counted from that date. That mirrors the simple rule implemented in the site logic.",
    "Naegele-style dating assumes a 28-day cycle and ovulation timing that may not fit every person. If your cycle is longer, shorter, or irregular, the estimate can be off.",
    "Elapsed since entered LMP depends on the date when the calculator is viewed, so that row changes over time even when the entered LMP stays the same.",
    "The 13-week reference is fixed here at LMP plus 91 days. It is an arithmetic milestone, not a clinical determination of trimester stage; clinicians and resources may use somewhat different trimester boundaries.",
    "Only a clinician can provide personal advice about pregnancy dating, symptoms, testing, or when to seek care."
  ],
  faqs: [
    {
      q: "How accurate is an online due date estimate?",
      a: "It is useful for orientation and planning, but it is still an estimate. Cycle length, ovulation timing, implantation timing, and ultrasound findings can all shift dating."
    },
    {
      q: "Why does the calculator count from the first day of my last period instead of conception?",
      a: "That date is usually easier to know and is the standard starting point for a quick gestational estimate. Conception is often harder to pinpoint exactly unless there was very precise cycle tracking or assisted reproduction."
    },
    {
      q: "Do most babies arrive on the estimated due date?",
      a: "No. Only about 4 to 5 percent of babies are born on that exact date. That is why the estimate should be treated as a reference point rather than a promise."
    },
    {
      q: "What if my periods are irregular?",
      a: "An LMP-based estimate becomes less reliable when cycles are irregular or when ovulation happened much earlier or later than average. In that situation, clinical dating, often supported by ultrasound, is more important."
    },
    {
      q: "Why might my clinician give me a different due date?",
      a: "Providers may adjust dating based on early ultrasound measurements, fertility treatment timing, or cycle details. Those methods can be more individualized than a basic 280-day calculation."
    },
    {
      q: "Can I use this calculator to know when labor will start?",
      a: "No calculator can predict the exact start of labor. It can only estimate a due date and related milestones. If you have urgent symptoms or questions, contact a qualified clinician."
    }
  ],
  sources: [
    { name: "American College of Obstetricians and Gynecologists: Due Date", url: "https://www.acog.org/womens-health/faqs/pregnancy-due-date" },
  
  ],
  reviewed: "2026-10-06",
  topic: "health",
};
