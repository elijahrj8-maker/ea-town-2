// Made by studio/build_site.py from studio/number_cards.py. The right answer is listed first here; the drill shuffles the choices.
window.NUMBER_GROUPS = ["Business types", "Business due dates and penalties", "Partnership and corporation numbers", "Pay and payroll numbers", "Income, books and method numbers", "Write-off numbers", "Car, home and gift numbers", "Limits, credits and deadlines", "Trusts, charities, farms and rentals"];
window.NUMBERS = {
 "one-share-too-many": [
  {
   "q": "What is the most owners an S corporation can have?",
   "a": [
    "100",
    "50",
    "75",
    "500"
   ],
   "c": 0,
   "why": "A family can count as one owner.",
   "g": 0,
   "p": 0
  },
  {
   "q": "By what date must a calendar-year company send Form 2553 for S status all year?",
   "a": [
    "March 15",
    "January 31",
    "April 15",
    "December 31"
   ],
   "c": 0,
   "why": "It can also be sent any time in the year before.",
   "g": 0,
   "p": 1
  },
  {
   "q": "After S status ends, how many years does a company usually wait to choose it again?",
   "a": [
    "Five years",
    "Two years",
    "Three years",
    "Ten years"
   ],
   "c": 0,
   "why": "The IRS can agree to a shorter wait.",
   "g": 0,
   "p": 2
  },
  {
   "q": "How much of the stock must agree to end S status on purpose?",
   "a": [
    "More than half",
    "At least one third",
    "At least two thirds",
    "All of it"
   ],
   "c": 0,
   "why": "Nonvoting shares count, too.",
   "g": 0,
   "p": 3
  },
  {
   "q": "Above what share of gross receipts can passive income put S status at risk?",
   "a": [
    "25%",
    "10%",
    "50%",
    "75%"
   ],
   "c": 0,
   "why": "It takes three years in a row, plus old profits from years as a regular corporation.",
   "g": 0,
   "p": 4
  }
 ],
 "pick-your-business-type": [
  {
   "q": "After an LLC changes its tax type, how many months does it usually wait to change again?",
   "a": [
    "60 months",
    "12 months",
    "24 months",
    "36 months"
   ],
   "c": 0,
   "why": "A new company's very first choice doesn't start that wait.",
   "g": 0,
   "p": 5
  },
  {
   "q": "How many days before filing can a Form 8832 choice start?",
   "a": [
    "Up to 75 days",
    "Up to 30 days",
    "Up to 60 days",
    "Up to 90 days"
   ],
   "c": 0,
   "why": "It can also start up to 12 months later.",
   "g": 0,
   "p": 6
  }
 ],
 "hobby-or-business": [
  {
   "q": "How many profitable years make the law presume it's a business?",
   "a": [
    "3 of the last 5",
    "2 of the last 5",
    "3 of the last 7",
    "5 of the last 7"
   ],
   "c": 0,
   "why": "For horses, it's 2 of the last 7.",
   "g": 0,
   "p": 7
  }
 ],
 "the-new-business-calendar": [
  {
   "q": "When is a calendar-year partnership or S corporation return due?",
   "a": [
    "March 15",
    "January 31",
    "April 15",
    "May 15"
   ],
   "c": 0,
   "why": "That's the 15th day of the 3rd month.",
   "g": 1,
   "p": 8
  },
  {
   "q": "When is a calendar-year regular corporation's return due?",
   "a": [
    "April 15",
    "March 15",
    "May 15",
    "June 15"
   ],
   "c": 0,
   "why": "That's the 15th day of the 4th month.",
   "g": 1,
   "p": 9
  },
  {
   "q": "How much more time to file does Form 7004 give?",
   "a": [
    "Six months",
    "Three months",
    "Four months",
    "Nine months"
   ],
   "c": 0,
   "why": "It gives no more time to pay.",
   "g": 1,
   "p": 10
  },
  {
   "q": "For 2026 returns, what does a late partnership or S corporation pay for each owner, each month?",
   "a": [
    "$260",
    "$105",
    "$205",
    "$340"
   ],
   "c": 0,
   "why": "It can go on for up to 12 months, even if no tax is due.",
   "g": 1,
   "p": 11
  },
  {
   "q": "For 2026, at what amount does a business usually have to report pay to a contractor?",
   "a": [
    "$2,000",
    "$400",
    "$600",
    "$5,000"
   ],
   "c": 0,
   "why": "It goes on Form 1099-NEC.",
   "g": 1,
   "p": 12
  }
 ],
 "the-corporations-own-tax-bill": [
  {
   "q": "At how much expected tax does a corporation have to pay estimated tax?",
   "a": [
    "$500 or more",
    "$400 or more",
    "$1,000 or more",
    "$2,500 or more"
   ],
   "c": 0,
   "why": "Payments are due on April 15, June 15, September 15 and December 15 for a calendar year.",
   "g": 1,
   "p": 13
  },
  {
   "q": "What is the income tax rate for a regular corporation?",
   "a": [
    "21%",
    "15%",
    "25%",
    "35%"
   ],
   "c": 0,
   "why": "It's the same rate on every dollar of taxable income.",
   "g": 2,
   "p": 19
  },
  {
   "q": "If a corporation owns less than 20% of another, how much of a dividend can it deduct?",
   "a": [
    "50%",
    "20%",
    "65%",
    "100%"
   ],
   "c": 0,
   "why": "At 20% or more, it's 65%.",
   "g": 2,
   "p": 20
  },
  {
   "q": "Starting in 2026, how much of taxable income in gifts can't a corporation deduct?",
   "a": [
    "The first 1%",
    "The first 2%",
    "The first 5%",
    "The first 10%"
   ],
   "c": 0,
   "why": "The most it can deduct is 10% of taxable income.",
   "g": 2,
   "p": 21
  }
 ],
 "the-partnership-return": [
  {
   "q": "What is the most partners a partnership can have and still opt out of the audit rules?",
   "a": [
    "100",
    "10",
    "50",
    "500"
   ],
   "c": 0,
   "why": "None of them can be a trust or another partnership.",
   "g": 1,
   "p": 14
  }
 ],
 "a-partners-basis": [
  {
   "q": "What is the lowest a partner's basis can go?",
   "a": [
    "Zero",
    "$1,000 below zero",
    "Half of what was put in",
    "There's no limit"
   ],
   "c": 0,
   "why": "Losses beyond it wait for a later year.",
   "g": 2,
   "p": 15
  }
 ],
 "taxed-on-money-you-never-got": [
  {
   "q": "Above what share of ownership is a loss on a sale to your partnership not allowed?",
   "a": [
    "50%",
    "10%",
    "25%",
    "80%"
   ],
   "c": 0,
   "why": "Close family's shares count as yours.",
   "g": 2,
   "p": 16
  }
 ],
 "starting-a-partnership": [
  {
   "q": "Within how many years is getting cash back for property presumed to be a sale?",
   "a": [
    "2 years",
    "1 year",
    "5 years",
    "7 years"
   ],
   "c": 0,
   "why": "Facts can show that it wasn't really a sale.",
   "g": 2,
   "p": 17
  }
 ],
 "starting-a-corporation": [
  {
   "q": "How much must the people who put in property own for Section 351?",
   "a": [
    "At least 80%",
    "More than 50%",
    "At least 75%",
    "At least 90%"
   ],
   "c": 0,
   "why": "It's measured right after the trade.",
   "g": 2,
   "p": 18
  }
 ],
 "getting-money-out": [
  {
   "q": "How much profit can most corporations keep without showing a business reason?",
   "a": [
    "$250,000",
    "$100,000",
    "$150,000",
    "$500,000"
   ],
   "c": 0,
   "why": "For certain service businesses, it's $150,000.",
   "g": 2,
   "p": 22
  },
  {
   "q": "What is the rate of the accumulated earnings tax?",
   "a": [
    "20%",
    "10%",
    "15%",
    "21%"
   ],
   "c": 0,
   "why": "It's on top of the regular corporate tax.",
   "g": 2,
   "p": 23
  }
 ],
 "owning-an-s-corporation": [
  {
   "q": "Above what share of ownership is an S corporation worker's health insurance counted as wages?",
   "a": [
    "2%",
    "1%",
    "5%",
    "10%"
   ],
   "c": 0,
   "why": "It goes on the owner's Form W-2.",
   "g": 2,
   "p": 24
  }
 ],
 "paying-your-team": [
  {
   "q": "Under what age is pay from a parent's sole proprietorship free of Social Security tax?",
   "a": [
    "18",
    "16",
    "19",
    "21"
   ],
   "c": 0,
   "why": "It has to be a parent's own business, or a partnership of only the child's parents.",
   "g": 3,
   "p": 25
  },
  {
   "q": "Under what age is pay from a parent's sole proprietorship free of FUTA tax?",
   "a": [
    "21",
    "18",
    "24",
    "26"
   ],
   "c": 0,
   "why": "FUTA is federal unemployment tax.",
   "g": 3,
   "p": 26
  },
  {
   "q": "How much school help from an employer can be tax-free each year?",
   "a": [
    "$5,250",
    "$2,500",
    "$7,500",
    "$10,000"
   ],
   "c": 0,
   "why": "It needs a written plan that's open to regular workers.",
   "g": 3,
   "p": 27
  },
  {
   "q": "For 2026, how much child care help from an employer can be tax-free?",
   "a": [
    "$7,500",
    "$3,000",
    "$5,000",
    "$10,000"
   ],
   "c": 0,
   "why": "Anything above it is wages.",
   "g": 3,
   "p": 28
  }
 ],
 "employee-or-contractor": [
  {
   "q": "How much pay per worker does FUTA tax apply to each year?",
   "a": [
    "$7,000",
    "$5,000",
    "$10,000",
    "$184,500"
   ],
   "c": 0,
   "why": "The employer pays it, not the worker.",
   "g": 3,
   "p": 29
  },
  {
   "q": "At or below what lookback amount does a business deposit payroll tax monthly?",
   "a": [
    "$50,000",
    "$25,000",
    "$75,000",
    "$100,000"
   ],
   "c": 0,
   "why": "Above it, deposits are due within a few days of each payday.",
   "g": 3,
   "p": 30
  },
  {
   "q": "What share of unpaid trust fund tax can a responsible owner be charged?",
   "a": [
    "100%",
    "20%",
    "50%",
    "75%"
   ],
   "c": 0,
   "why": "It covers only the money taken from workers' pay.",
   "g": 3,
   "p": 31
  }
 ],
 "what-counts-as-business-income": [
  {
   "q": "Above how much cash does a business have to file Form 8300?",
   "a": [
    "$10,000",
    "$5,000",
    "$15,000",
    "$25,000"
   ],
   "c": 0,
   "why": "Related payments are added together.",
   "g": 4,
   "p": 32
  },
  {
   "q": "How many days does a business have to file Form 8300?",
   "a": [
    "15 days",
    "10 days",
    "30 days",
    "60 days"
   ],
   "c": 0,
   "why": "Count from the day the cash passes the limit.",
   "g": 4,
   "p": 33
  }
 ],
 "cash-or-accrual": [
  {
   "q": "For 2026, up to what average sales can a corporation use the cash method?",
   "a": [
    "$32 million",
    "$10 million",
    "$25 million",
    "$50 million"
   ],
   "c": 0,
   "why": "It looks at the average of the 3 years before.",
   "g": 4,
   "p": 34
  },
  {
   "q": "Over how many years is a method change that raises income usually spread?",
   "a": [
    "4 years",
    "1 year",
    "3 years",
    "10 years"
   ],
   "c": 0,
   "why": "A change that lowers income is taken in 1 year.",
   "g": 4,
   "p": 35
  }
 ],
 "reading-the-books": [
  {
   "q": "At what amount of assets does a corporation have to use Schedule M-3?",
   "a": [
    "$10 million",
    "$1 million",
    "$5 million",
    "$50 million"
   ],
   "c": 0,
   "why": "Smaller ones usually use Schedule M-1.",
   "g": 4,
   "p": 36
  },
  {
   "q": "Under what amount of both sales and assets can a corporation skip Schedule M-1?",
   "a": [
    "$250,000",
    "$50,000",
    "$100,000",
    "$500,000"
   ],
   "c": 0,
   "why": "Both numbers have to be under it.",
   "g": 4,
   "p": 37
  }
 ],
 "writing-off-big-purchases": [
  {
   "q": "What is the most Section 179 for 2026?",
   "a": [
    "$2,560,000",
    "$1,000,000",
    "$2,090,000",
    "$4,090,000"
   ],
   "c": 0,
   "why": "It also can't be more than business income.",
   "g": 5,
   "p": 38
  },
  {
   "q": "How many years does it take to depreciate a computer?",
   "a": [
    "5 years",
    "3 years",
    "7 years",
    "15 years"
   ],
   "c": 0,
   "why": "Cars are in the same group.",
   "g": 5,
   "p": 39
  },
  {
   "q": "How many years does it take to depreciate an office building?",
   "a": [
    "39 years",
    "15 years",
    "20 years",
    "27.5 years"
   ],
   "c": 0,
   "why": "The land under it is never depreciated.",
   "g": 5,
   "p": 40
  }
 ],
 "start-up-costs-and-repairs": [
  {
   "q": "How much of start-up costs can usually be deducted in the first year?",
   "a": [
    "$5,000",
    "$2,500",
    "$10,000",
    "$50,000"
   ],
   "c": 0,
   "why": "It shrinks once the total passes $50,000.",
   "g": 5,
   "p": 41
  },
  {
   "q": "Over how many months is the rest of start-up costs spread?",
   "a": [
    "180 months",
    "36 months",
    "60 months",
    "120 months"
   ],
   "c": 0,
   "why": "That's 15 years, from the month you open.",
   "g": 5,
   "p": 42
  },
  {
   "q": "Without audited statements, up to what cost per item can you use the small stuff rule?",
   "a": [
    "$2,500",
    "$500",
    "$1,000",
    "$5,000"
   ],
   "c": 0,
   "why": "You choose it each year on your return.",
   "g": 5,
   "p": 43
  }
 ],
 "cars-travel-meals-and-gifts": [
  {
   "q": "What was the business mileage rate for the first half of 2026?",
   "a": [
    "72.5 cents",
    "67 cents",
    "70 cents",
    "76 cents"
   ],
   "c": 0,
   "why": "It went up on July 1.",
   "g": 6,
   "p": 44
  },
  {
   "q": "What is the business mileage rate from July 1, 2026?",
   "a": [
    "76 cents",
    "70 cents",
    "72.5 cents",
    "78 cents"
   ],
   "c": 0,
   "why": "Use it for miles driven from July through December.",
   "g": 6,
   "p": 45
  },
  {
   "q": "What is the most you can deduct for business gifts to one person in a year?",
   "a": [
    "$25",
    "$50",
    "$75",
    "$100"
   ],
   "c": 0,
   "why": "Everything you give that person in the year is added up.",
   "g": 6,
   "p": 46
  },
  {
   "q": "How much of a business meal can you usually deduct?",
   "a": [
    "50%",
    "0%",
    "80%",
    "100%"
   ],
   "c": 0,
   "why": "Entertainment is zero.",
   "g": 6,
   "p": 47
  }
 ],
 "home-office-and-rent": [
  {
   "q": "What is the most you can deduct with the easy home office method?",
   "a": [
    "$1,500",
    "$750",
    "$1,000",
    "$3,000"
   ],
   "c": 0,
   "why": "That's 300 square feet at $5 each.",
   "g": 6,
   "p": 48
  }
 ],
 "the-qbi-deduction-for-businesses": [
  {
   "q": "For 2026, at what taxable income do QBI limits start for a single person?",
   "a": [
    "$201,750",
    "$184,500",
    "$256,000",
    "$276,750"
   ],
   "c": 0,
   "why": "Below it, the type of work and wages don't matter.",
   "g": 7,
   "p": 49
  },
  {
   "q": "For 2026, what is the smallest QBI deduction for an active business with enough income?",
   "a": [
    "$400",
    "$100",
    "$250",
    "$1,000"
   ],
   "c": 0,
   "why": "It needs at least $1,000 of QBI.",
   "g": 7,
   "p": 50
  }
 ],
 "business-credits-and-health-coverage": [
  {
   "q": "What is the largest disabled access credit?",
   "a": [
    "$5,000",
    "$2,500",
    "$10,000",
    "$10,250"
   ],
   "c": 0,
   "why": "It's half of the cost between $250 and $10,250.",
   "g": 7,
   "p": 51
  },
  {
   "q": "At how many full-time workers do the health coverage rules start?",
   "a": [
    "50",
    "25",
    "75",
    "100"
   ],
   "c": 0,
   "why": "Part-time hours are counted, too.",
   "g": 7,
   "p": 52
  }
 ],
 "when-a-business-loses-money": [
  {
   "q": "For 2026, how much business loss can a single person use against other income?",
   "a": [
    "$256,000",
    "$25,000",
    "$201,750",
    "$512,000"
   ],
   "c": 0,
   "why": "The rest becomes a net operating loss.",
   "g": 7,
   "p": 53
  },
  {
   "q": "How much of taxable income can a net operating loss wipe out?",
   "a": [
    "80%",
    "50%",
    "90%",
    "100%"
   ],
   "c": 0,
   "why": "What's left keeps carrying forward.",
   "g": 7,
   "p": 54
  }
 ],
 "selling-trading-or-losing-property": [
  {
   "q": "In a real estate swap, how many days do you have to name the new property?",
   "a": [
    "45 days",
    "30 days",
    "60 days",
    "180 days"
   ],
   "c": 0,
   "why": "You have to name it in writing.",
   "g": 7,
   "p": 55
  },
  {
   "q": "In a real estate swap, what is the most days you have to get the new property?",
   "a": [
    "180 days",
    "45 days",
    "90 days",
    "365 days"
   ],
   "c": 0,
   "why": "It's sooner if your return is due first.",
   "g": 7,
   "p": 56
  }
 ],
 "your-money-or-the-companys": [
  {
   "q": "At what share of foreign ownership does Form 5472 start to matter?",
   "a": [
    "25%",
    "10%",
    "50%",
    "80%"
   ],
   "c": 0,
   "why": "The penalty for missing it starts at $25,000.",
   "g": 7,
   "p": 57
  }
 ],
 "who-pays-the-trusts-tax": [
  {
   "q": "For 2026, at what taxable income does a trust reach the 37% rate?",
   "a": [
    "$16,000",
    "$11,700",
    "$250,000",
    "$640,600"
   ],
   "c": 0,
   "why": "A single person doesn't get there until $640,600.",
   "g": 8,
   "p": 58
  },
  {
   "q": "How much gross income makes a trust file Form 1041?",
   "a": [
    "$600",
    "$100",
    "$300",
    "$1,000"
   ],
   "c": 0,
   "why": "It also has to file if it has any taxable income.",
   "g": 8,
   "p": 59
  }
 ],
 "running-a-charity": [
  {
   "q": "What is the most a group usually takes in and still files the e-postcard?",
   "a": [
    "$50,000",
    "$5,000",
    "$25,000",
    "$200,000"
   ],
   "c": 0,
   "why": "The e-postcard is Form 990-N.",
   "g": 8,
   "p": 60
  },
  {
   "q": "How much gross income from an unrelated business means Form 990-T?",
   "a": [
    "$1,000",
    "$600",
    "$5,000",
    "$10,000"
   ],
   "c": 0,
   "why": "There's also a $1,000 deduction.",
   "g": 8,
   "p": 61
  },
  {
   "q": "After how many missed years in a row does a group lose its status?",
   "a": [
    "3 years",
    "1 year",
    "2 years",
    "5 years"
   ],
   "c": 0,
   "why": "It happens automatically.",
   "g": 8,
   "p": 62
  }
 ],
 "retirement-plans-at-work": [
  {
   "q": "For 2026, how much can a 40-year-old put into a 401(k) from pay?",
   "a": [
    "$24,500",
    "$17,000",
    "$32,500",
    "$72,000"
   ],
   "c": 0,
   "why": "Workers who are 50 or older can add more.",
   "g": 8,
   "p": 63
  },
  {
   "q": "For 2026, how much can a 40-year-old put into a SIMPLE IRA from pay?",
   "a": [
    "$17,000",
    "$7,500",
    "$21,000",
    "$24,500"
   ],
   "c": 0,
   "why": "It's lower than a 401(k).",
   "g": 8,
   "p": 64
  },
  {
   "q": "What is the largest number of workers an employer can have and start a SIMPLE IRA?",
   "a": [
    "100",
    "25",
    "50",
    "500"
   ],
   "c": 0,
   "why": "It counts workers who were paid $5,000 or more last year.",
   "g": 8,
   "p": 65
  },
  {
   "q": "What is the first tax on a prohibited transaction?",
   "a": [
    "15% a year",
    "10% once",
    "25% a year",
    "50% once"
   ],
   "c": 0,
   "why": "It goes to 100% if it isn't fixed.",
   "g": 8,
   "p": 66
  }
 ],
 "a-farmers-tax-bill": [
  {
   "q": "How much of gross income has to be from farming to get the easy estimated tax rules?",
   "a": [
    "Two-thirds",
    "One-half",
    "Three-fourths",
    "90%"
   ],
   "c": 0,
   "why": "This year or last year can count.",
   "g": 8,
   "p": 67
  },
  {
   "q": "By when can a farmer file and pay everything, and skip estimated tax?",
   "a": [
    "March 1",
    "January 15",
    "January 31",
    "April 15"
   ],
   "c": 0,
   "why": "The other choice is one payment by January 15.",
   "g": 8,
   "p": 68
  },
  {
   "q": "Over how many earlier years does Schedule J spread farm income?",
   "a": [
    "3 years",
    "2 years",
    "5 years",
    "10 years"
   ],
   "c": 0,
   "why": "One third goes to each year.",
   "g": 8,
   "p": 69
  }
 ],
 "landlords-and-stuck-losses": [
  {
   "q": "A real estate professional works more than how many hours a year in real estate?",
   "a": [
    "750 hours",
    "100 hours",
    "500 hours",
    "1,000 hours"
   ],
   "c": 0,
   "why": "It also has to be more than half of all their work.",
   "g": 8,
   "p": 70
  },
  {
   "q": "What is the most rental loss you can use against pay if you help run the rental?",
   "a": [
    "$25,000",
    "$3,000",
    "$12,500",
    "$50,000"
   ],
   "c": 0,
   "why": "It shrinks as income rises above $100,000.",
   "g": 8,
   "p": 71
  },
  {
   "q": "At what income is the rental loss allowance all gone?",
   "a": [
    "$150,000",
    "$100,000",
    "$125,000",
    "$200,000"
   ],
   "c": 0,
   "why": "It drops 50 cents for each dollar over $100,000.",
   "g": 8,
   "p": 72
  }
 ],
 "the-vacation-cabin": [
  {
   "q": "What is the most days you can rent out your home and still not report the rent?",
   "a": [
    "14 days",
    "7 days",
    "30 days",
    "90 days"
   ],
   "c": 0,
   "why": "It has to be fewer than 15 days in the year.",
   "g": 8,
   "p": 73
  }
 ]
};
