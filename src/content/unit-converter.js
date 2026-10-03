export default {
  desc: "Unit converter for length, weight, volume, speed, data size and temperature, using fixed base-unit factors or the Kelvin scale, shown to 8 decimal places.",
  "intro": [
    "The unit converter returns your value restated in another unit, across six categories: length, weight, volume, speed, data size and temperature. Five convert by one multiplication: result = value × (from factor ÷ to factor), where each factor is the size of that unit in the category's base — metres, kilograms, litres, metres per second and bytes respectively. Data units are decimal, so 1 KB is 1,000 B rather than 1,024. Temperature is the exception, routed through kelvin with 273.15 added for Celsius and the 32-degree offset applied for Fahrenheit. Results display to 8 decimal places.",
    "Most categories convert through a base-unit factor. In other words, the calculator maps the input unit to a standard base amount and then maps that amount into the target unit. Temperature is the main exception because Celsius, Fahrenheit, and Kelvin do not differ by multiplication alone. The converter handles those formulas separately while keeping the interface simple."
  ],
  "steps": [
    "Choose a measurement Category first. The available options are length, weight, volume, speed, data, and temperature, and changing the category updates the unit lists automatically.",
    "Enter the numeric amount in Value. The converter accepts positive or negative values where they make sense, such as temperatures below zero.",
    "Pick the starting unit in From and the destination unit in To. The exact unit lists depend on the category you selected.",
    "Read the main result line, which shows your original value with the From unit and the converted value with the To unit. Update any field to recalculate instantly.",
    "Use Share to copy a link with the same Category, Value, From, and To selections, Save to keep the result in local browser history, or Reset to return to the default conversion."
  ],
  "example": {
    "title": "Example: converting decimal data units",
    "text": [
      "Set Category to Data size, enter 3.2 in Value, choose GB in From, and choose MB in To. With those exact inputs, the converter returns 3.2 Gigabyte as the input and 3,200 Megabyte as the result.",
      "The data category on this page uses decimal prefixes, not binary ones. That means 1 KB equals 1,000 B, 1 MB equals 1,000,000 B, and 1 GB equals 1,000,000,000 B. So 3.2 GB multiplied by 1,000 gives 3,200 MB. If you were expecting 3,276.8 MB, that would come from a binary interpretation based on 1,024, which this calculator does not use for the data category."
    ]
  },
  "interpret": [
    "The converted value is mathematically tied to the unit definitions built into the selected category. For ordinary use, that means you can compare recipes, road speeds, package sizes, and storage labels with confidence as long as you stay aware of the chosen units.",
    "Volume units labeled US gallon, US cup, and US fl oz are United States customary measures, not imperial equivalents. That distinction matters because similarly named units can differ across systems.",
    "For temperature, the converter is not using a simple factor ratio. It first shifts the input through a Kelvin-based path so offsets such as the 32-degree gap between Fahrenheit and Celsius are handled correctly."
  ],
  "assumptions": [
    "Length, weight, volume, speed, and data conversions rely on fixed base-unit factors. This works well for standard unit definitions, but it does not account for context-specific approximations or rounded packaging claims.",
    "The data category uses decimal units only: 1 KB equals 1000 B, not 1024 B. If you need kibibytes, mebibytes, or other binary units, this calculator will not match those expectations.",
    "The volume category uses US gallon, US quart, US cup, and US fluid ounce. These should not be treated as identical to imperial or metric kitchen measures with similar names.",
    "Temperature conversion is exact within normal floating-point display limits, but the shown answer may be rounded to keep it readable."
  ],
  "faqs": [
    {
      "q": "What categories are supported?",
      "a": "The converter supports length, weight, volume, speed, data size, and temperature. When you change Category, the From and To lists refresh to show only valid units for that category."
    },
    {
      "q": "How does conversion through base-unit factors work?",
      "a": "The calculator first converts your input into a standard base amount, then converts that base amount into the target unit. For example, length conversions pass through meters, and weight conversions pass through kilograms."
    },
    {
      "q": "Why does 1 GB become 1000 MB here instead of 1024 MB?",
      "a": "Because this page uses decimal data units, which align with common storage-label conventions. Binary units such as GiB and MiB are different standards and are not included in this tool."
    },
    {
      "q": "Are the gallon and ounce units US or imperial?",
      "a": "They are US units in this calculator. That matters because US gallon, US cup, and US fluid ounce differ from imperial measures with similar names."
    },
    {
      "q": "Can I convert negative temperatures?",
      "a": "Yes. Negative temperatures are valid, and the temperature formulas account for both scaling and offsets. That is why the calculator can convert values like -10 C or 14 F correctly."
    },
    {
      "q": "Why are some answers rounded?",
      "a": "The converter formats results for readability, especially when a conversion produces a long decimal expansion. The displayed value is usually more than sufficient for everyday use, but specialized work may require carrying more digits separately."
    }
  ],
  "sources": [
    {"name": "NIST", "url": "https://www.nist.gov/"},
    {"name": "BIPM", "url": "https://www.bipm.org/"}
  ],
  "reviewed": "2026-10-02",
  "topic": "general"
};
