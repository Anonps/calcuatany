// Hand-curated relationships keep navigation useful and reinforce topical clusters.
// Pages not listed here fall back to calculators from the same category.
export const RELATED = {
  mortgage: ['house-affordability', 'amortization', 'pmi', 'closing-costs', 'biweekly-mortgage', 'refinance'],
  'house-affordability': ['mortgage', 'dti', 'pmi', 'closing-costs', 'rent-vs-buy', 'rent-to-income'],
  amortization: ['mortgage', 'payoff', 'biweekly-mortgage', 'refinance', 'loan', 'credit-card-payoff'],
  pmi: ['mortgage', 'house-affordability', 'closing-costs', 'amortization', 'refinance', 'dti'],
  refinance: ['mortgage', 'amortization', 'closing-costs', 'payoff', 'biweekly-mortgage', 'house-affordability'],
  'closing-costs': ['mortgage', 'house-affordability', 'pmi', 'refinance', 'rent-vs-buy', 'amortization'],
  'biweekly-mortgage': ['mortgage', 'amortization', 'payoff', 'refinance', 'pmi', 'closing-costs'],
  'rent-vs-buy': ['house-affordability', 'mortgage', 'rent-to-income', 'closing-costs', 'pmi', 'dti'],
  loan: ['payoff', 'apr', 'debt-consolidation', 'dti', 'credit-card-payoff', 'auto-loan'],
  'auto-loan': ['loan', 'apr', 'payoff', 'dti', 'debt-consolidation', 'savings-goal'],
  payoff: ['loan', 'amortization', 'credit-card-payoff', 'debt-snowball', 'debt-consolidation', 'dti'],
  'credit-card-payoff': ['debt-snowball', 'debt-consolidation', 'payoff', 'dti', 'apr', 'emergency-fund'],
  'debt-snowball': ['credit-card-payoff', 'debt-consolidation', 'payoff', 'dti', 'emergency-fund', 'net-worth'],
  'debt-consolidation': ['credit-card-payoff', 'debt-snowball', 'loan', 'apr', 'dti', 'payoff'],
  dti: ['house-affordability', 'mortgage', 'rent-to-income', 'loan', 'debt-consolidation', 'credit-card-payoff'],
  'compound-interest': ['high-yield-savings', 'savings-goal', 'retirement', 'rule-of-72', 'cd', 'compound-vs-simple'],
  retirement: ['compound-interest', 'roth-vs-traditional', 'savings-goal', 'inflation', 'rule-of-72', 'emergency-fund'],
  'roth-vs-traditional': ['retirement', 'compound-interest', 'inflation', 'savings-goal', 'rule-of-72', 'net-worth'],
  'savings-goal': ['compound-interest', 'high-yield-savings', 'emergency-fund', 'cd', 'rule-of-72', 'retirement'],
  'high-yield-savings': ['apy-vs-apr', 'compound-interest', 'savings-goal', 'cd', 'money-market-vs-cd', 'emergency-fund'],
  cd: ['money-market-vs-cd', 'apy-vs-apr', 'high-yield-savings', 'compound-interest', 'savings-goal', 'rule-of-72'],
  'money-market-vs-cd': ['cd', 'high-yield-savings', 'apy-vs-apr', 'compound-interest', 'savings-goal', 'emergency-fund'],
  'emergency-fund': ['savings-goal', 'high-yield-savings', 'compound-interest', 'net-worth', 'credit-card-payoff', 'retirement'],
  bmi: ['calorie', 'bmr', 'body-fat', 'ideal-weight', 'pace', 'due-date'],
  calorie: ['bmr', 'bmi', 'body-fat', 'ideal-weight', 'pace', 'due-date'],
  bmr: ['calorie', 'bmi', 'body-fat', 'ideal-weight', 'pace', 'due-date'],
  'body-fat': ['bmi', 'ideal-weight', 'calorie', 'bmr', 'pace', 'due-date'],
  percentage: ['percent-change', 'discount', 'sales-tax', 'fraction', 'statistics', 'scientific'],
  'percent-change': ['percentage', 'cagr', 'inflation', 'investment', 'discount', 'statistics'],
  statistics: ['standard-error', 'z-score', 't-calculator', 'percentage', 'scientific', 'random'],
  'standard-error': ['statistics', 'z-score', 't-calculator', 'percentage', 'scientific', 'random'],
  'z-score': ['statistics', 'standard-error', 't-calculator', 'percentage', 'scientific', 'random'],
  't-calculator': ['statistics', 'standard-error', 'z-score', 'percentage', 'scientific', 'random'],
  age: ['date-difference', 'add-days', 'due-date', 'hours', 'unit-converter', 'gpa-calculator'],
  'date-difference': ['age', 'add-days', 'hours', 'due-date', 'unit-converter', 'gpa-calculator'],
  'gpa-calculator': ['percentage', 'statistics', 'scientific', 'standard-error', 't-calculator', 'fraction'],
};

export function relatedCalculators(current, calculators, limit = 6) {
  const byId = new Map(calculators.map(calc => [calc.id, calc]));
  const selected = (RELATED[current.id] || []).map(id => byId.get(id)).filter(Boolean);
  const fallback = calculators.filter(calc => calc.id !== current.id && !selected.includes(calc))
    .sort((a, b) => Number(b.c === current.c) - Number(a.c === current.c));
  return [...selected, ...fallback].slice(0, limit);
}
