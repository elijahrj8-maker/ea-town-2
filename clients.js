// Made by studio/build_site.py from studio/clients.py. Mock clients for the Client desk, and the review questions behind them (right answer first).
window.CLIENTS = {
 "list": [
  {
   "id": "cafe",
   "who": "nora",
   "happy": "joy",
   "name": "Nora's cafe",
   "kind": "Three owners, first year",
   "start": "the-partnership-return",
   "says": "I started a cafe with Zoe and Kai. We never chose a tax type. In June, Kai sold his whole share to Remy. What do we file for 2026?",
   "facts": [
    "Each partner owned one third.",
    "When Kai sold, a $15,000 catering bill was still unpaid.",
    "The cafe uses the cash method and a calendar year."
   ],
   "form": "Form 1065",
   "url": "https://www.irs.gov/forms-pubs/about-form-1065",
   "total": "Profit to split",
   "sum": 90000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1065",
     "what": "Partnership return",
     "need": 1,
     "why": "Two or more owners who never chose a tax type are a partnership.",
     "key": "the-partnership-return:c0"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 1,
     "why": "Each partner needs one to do their own return.",
     "key": "the-partnership-return:c1"
    },
    {
     "name": "Form 8308",
     "what": "Sale of a partner's share",
     "need": 1,
     "why": "Kai sold his share while the cafe had an unpaid bill, which is a hot asset.",
     "key": "leaving-a-partnership:c0"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "The cafe has three owners, so Schedule C doesn't fit.",
     "key": "pick-your-business-type:c0"
    },
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 0,
     "why": "The cafe never asked to be taxed as a corporation.",
     "key": "the-partnership-return:c0"
    },
    {
     "name": "Form 7203",
     "what": "S corporation owner's basis",
     "need": 0,
     "why": "That's for people who own part of an S corporation.",
     "key": "owning-an-s-corporation:c1"
    }
   ],
   "lines": [
    {
     "label": "Sales",
     "sign": 1
    },
    {
     "label": "Cost of the food sold",
     "sign": -1
    },
    {
     "label": "Pay to workers",
     "sign": -1
    },
    {
     "label": "Guaranteed payments to partners",
     "sign": -1
    },
    {
     "label": "Rent",
     "sign": -1
    },
    {
     "label": "Listed on its own for the partners",
     "sign": 0
    }
   ],
   "papers": [
    {
     "text": "Card sales",
     "n": 160000,
     "line": 0,
     "why": "Money from customers is sales.",
     "key": null
    },
    {
     "text": "Cash sales",
     "n": 40000,
     "line": 0,
     "why": "Cash counts just like card sales.",
     "key": null
    },
    {
     "text": "Food for the meals sold",
     "n": 50000,
     "line": 1,
     "why": "It's the cost of what was sold.",
     "key": null
    },
    {
     "text": "Pay for two servers",
     "n": 20000,
     "line": 2,
     "why": "They're workers, not partners.",
     "key": null
    },
    {
     "text": "Yearly pay to Nora for running the cafe, set by the partners",
     "n": 20000,
     "line": 3,
     "why": "It's owed no matter what the profit is, so it's a guaranteed payment.",
     "key": "taxed-on-money-you-never-got:c0"
    },
    {
     "text": "Rent for the building",
     "n": 20000,
     "line": 4,
     "why": "Rent has its own line.",
     "key": null
    },
    {
     "text": "Cash Nora took out of the profit",
     "n": 10000,
     "line": 6,
     "why": "Taking out profit isn't a cost.",
     "key": "taxed-on-money-you-never-got:c1"
    },
    {
     "text": "Gift to the food bank",
     "n": 1000,
     "line": 5,
     "why": "Each partner takes a share of the gift on their own return.",
     "key": "taxed-on-money-you-never-got:c2"
    },
    {
     "text": "Catering bill, still not paid on December 31",
     "n": 15000,
     "line": 6,
     "why": "The cafe uses the cash method, so it counts when the money comes in.",
     "key": "leaving-a-partnership:c1"
    }
   ],
   "ask": "When do I have to send this? We use a calendar year, and we didn't ask for more time.",
   "draft": {
    "lines": [
     {
      "label": "Sales",
      "text": "$200,000",
      "file": "Card sales were $160,000 and cash sales were $40,000. A $15,000 catering bill wasn't paid by year-end.",
      "rule": "With the cash method, a sale counts when the money comes in."
     },
     {
      "label": "Guaranteed payment to Nora",
      "text": "$20,000",
      "file": "The partners set Nora's pay at $20,000 a year. She also took out $10,000 of profit.",
      "rule": "Set pay for a partner's work is deducted. Taking out profit isn't."
     },
     {
      "label": "Schedule K-1s",
      "text": "3, for Nora, Zoe and Remy",
      "file": "Nora, Zoe and Kai were partners when the year began. In June, Kai sold his whole share to Remy.",
      "rule": "Everybody who was a partner at any time in the year gets a K-1."
     },
     {
      "label": "Gift to the food bank",
      "text": "$1,000, on its own line",
      "file": "The cafe gave $1,000 to the food bank.",
      "rule": "Gifts stay out of the business profit, so each partner can take a share."
     },
     {
      "label": "Profit to split",
      "text": "$90,000",
      "file": "Sales were $200,000. Food was $50,000, servers $20,000, Nora's set pay $20,000, and rent $20,000.",
      "rule": "Sales, less the business costs, is the profit the partners split."
     }
    ],
    "repair": [
     "4, for Nora, Zoe, Kai and Remy",
     "3, for Nora, Zoe and Kai",
     "1, for the whole cafe"
    ],
    "bad": 2,
    "why": "Kai was a partner until June, and Remy was one after that. Both need a K-1, so there are four.",
    "key": "the-partnership-return:c1"
   },
   "due": "the-partnership-return:c2",
   "twist": null,
   "flow": {
    "carry": "Zoe's third of the profit",
    "n": 30000,
    "end": "The cafe paid no income tax. Zoe pays it, once, on her own return.",
    "first": "Form 1065",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The cafe made $90,000. Which form tells Zoe that $30,000 is hers?",
      "a": "Schedule K-1",
      "wrong": [
       "Form W-2",
       "Form 1099-DIV"
      ],
      "why": "The K-1 carries each partner's share out of the cafe's return.",
      "key": "taxed-on-money-you-never-got:c5",
      "n": 30000
     },
     {
      "q": "Zoe opens her K-1. Where does her $30,000 go on her own return?",
      "a": "Schedule E",
      "wrong": [
       "Schedule C",
       "Schedule B"
      ],
      "why": "Profit from a partnership or an S corporation goes on Schedule E.",
      "key": "taxed-on-money-you-never-got:c3",
      "n": 30000
     },
     {
      "q": "Zoe is a general partner, so she owes Social Security and Medicare tax on it, too. Which form figures that?",
      "a": "Schedule SE",
      "wrong": [
       "Form 941",
       "Form 7203"
      ],
      "why": "It figures her self-employment tax. Then both amounts land on her Form 1040.",
      "key": "taxed-on-money-you-never-got:c4",
      "n": 30000
     }
    ]
   }
  },
  {
   "id": "lawns",
   "who": "jax",
   "happy": "joy",
   "name": "Jax's lawn company",
   "kind": "One owner, an S corporation",
   "start": "owning-an-s-corporation",
   "says": "My lawn company is an S corporation, and the IRS already said yes to that. I have one worker. The company paid me $30,000 for my work, and I took out $50,000 of profit, too. What do I file?",
   "facts": [
    "Jax owns all of the company and works there every day. Fair pay for his job is $30,000.",
    "His stock basis was $5,000 when 2026 began.",
    "The company uses the cash method and a calendar year."
   ],
   "form": "Form 1120-S",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120-s",
   "total": "Profit for Jax's K-1",
   "sum": 40000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120-S",
     "what": "S corporation return",
     "need": 1,
     "why": "It's the return every S corporation files.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 1,
     "why": "The profit goes to Jax's own return, so he needs one.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Form 941",
     "what": "Payroll return",
     "need": 1,
     "why": "Jax and his worker get paychecks, so the company reports pay every three months.",
     "key": "the-new-business-calendar:c0"
    },
    {
     "name": "Form 7203",
     "what": "S corporation owner's basis",
     "need": 1,
     "why": "He took a payout, so this goes with his own return.",
     "key": "owning-an-s-corporation:c1"
    },
    {
     "name": "Form 2553",
     "what": "Choosing S status",
     "need": 0,
     "why": "The IRS already said yes. It doesn't get sent again.",
     "key": "one-share-too-many:c0"
    },
    {
     "name": "Form 1065",
     "what": "Partnership return",
     "need": 0,
     "why": "It has one owner, and it's a corporation.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 0,
     "why": "His share of an S corporation's profit isn't hit with this tax.",
     "key": "owning-an-s-corporation:c2"
    }
   ],
   "lines": [
    {
     "label": "Sales",
     "sign": 1
    },
    {
     "label": "Pay to owners who work there",
     "sign": -1
    },
    {
     "label": "Pay to workers",
     "sign": -1
    },
    {
     "label": "Gas and repairs",
     "sign": -1
    },
    {
     "label": "Insurance",
     "sign": -1
    },
    {
     "label": "Listed on its own for the owner",
     "sign": 0
    }
   ],
   "papers": [
    {
     "text": "Lawn jobs paid by card",
     "n": 120000,
     "line": 0,
     "why": "Money from customers is sales.",
     "key": null
    },
    {
     "text": "Lawn jobs paid by check",
     "n": 30000,
     "line": 0,
     "why": "Checks count, too.",
     "key": null
    },
    {
     "text": "Jax's paychecks for his own work",
     "n": 30000,
     "line": 1,
     "why": "An owner who works there gets fair pay, on its own line.",
     "key": "owning-an-s-corporation:c5"
    },
    {
     "text": "Pay for his worker",
     "n": 45000,
     "line": 2,
     "why": "The worker isn't an owner, so it goes with pay to workers.",
     "key": null
    },
    {
     "text": "Gas and mower repairs",
     "n": 25000,
     "line": 3,
     "why": "It's a normal cost of cutting lawns.",
     "key": null
    },
    {
     "text": "Business insurance",
     "n": 10000,
     "line": 4,
     "why": "Insurance for the business is a cost.",
     "key": null
    },
    {
     "text": "Payout of profit to Jax",
     "n": 50000,
     "line": 6,
     "why": "He took out profit. It wasn't a paycheck, so the company can't deduct it.",
     "key": "owning-an-s-corporation:c3"
    },
    {
     "text": "Loan from the bank",
     "n": 30000,
     "line": 6,
     "why": "Borrowed money isn't income.",
     "key": "owning-an-s-corporation:c6"
    },
    {
     "text": "Interest from the savings account",
     "n": 300,
     "line": 5,
     "why": "Investment income is kept apart from the lawn profit.",
     "key": "owning-an-s-corporation:c4"
    }
   ],
   "ask": "I sent Form 7004 on time, so I got more time. When is my return due now?",
   "draft": {
    "lines": [
     {
      "label": "Sales",
      "text": "$150,000",
      "file": "Customers paid $120,000 by card and $30,000 by check. The bank also lent the company $30,000.",
      "rule": "Money from customers is sales. Borrowed money isn't."
     },
     {
      "label": "Pay to Jax for his work",
      "text": "$0, all $80,000 is a payout",
      "file": "Jax works there every day and got $30,000 in paychecks. He also took out $50,000 of profit.",
      "rule": "An owner who works there gets fair pay first. Only what's taken out after that is a payout."
     },
     {
      "label": "Pay to his worker",
      "text": "$45,000",
      "file": "One worker was paid $45,000. The worker doesn't own any of the company.",
      "rule": "Pay to workers is a cost, on its own line."
     },
     {
      "label": "Savings account interest",
      "text": "$300, on its own line",
      "file": "The savings account earned $300.",
      "rule": "Investment income is kept apart from the business profit."
     },
     {
      "label": "Schedule K-1s",
      "text": "1, for Jax",
      "file": "Jax owned all of the company, all year.",
      "rule": "An S corporation sends one K-1 to each owner."
     }
    ],
    "repair": [
     "$30,000 of pay, $50,000 payout",
     "$80,000 of pay, no payout",
     "$0 of pay, $80,000 loan"
    ],
    "bad": 1,
    "why": "Fair pay for his job is $30,000, and that's what he was paid. If it's called a payout instead, the IRS can treat it as wages.",
    "key": "owning-an-s-corporation:c5"
   },
   "due": "the-new-business-calendar:c1",
   "twist": null,
   "flow": {
    "carry": "Jax's profit",
    "n": 40000,
    "end": "The company paid no income tax. Jax pays it on his own return, with no self-employment tax on his share.",
    "first": "Form 1120-S",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The company made $40,000. Which form carries it to Jax?",
      "a": "Schedule K-1",
      "wrong": [
       "Form 1099-DIV",
       "Schedule C"
      ],
      "why": "An S corporation sends K-1s, just like a partnership.",
      "key": "owning-an-s-corporation:c0",
      "n": 40000
     },
     {
      "q": "Where does the $40,000 go on Jax's own return?",
      "a": "Schedule E",
      "wrong": [
       "Schedule SE",
       "Schedule C"
      ],
      "why": "It's a share of an S corporation's profit, so it goes on Schedule E.",
      "key": "owning-an-s-corporation:c8",
      "n": 40000
     },
     {
      "q": "Jax also took out $50,000. Which form shows how much of that is tax-free?",
      "a": "Form 7203",
      "wrong": [
       "Form 941",
       "Form 2553"
      ],
      "why": "His basis is $5,000 plus $40,000 of profit. So $45,000 is tax-free.",
      "key": "owning-an-s-corporation:c1",
      "n": 40000
     },
     {
      "q": "The last $5,000 is more than his basis. Where does it go?",
      "a": "Schedule D",
      "wrong": [
       "Schedule B",
       "Form W-2"
      ],
      "why": "It's a gain, as if he'd sold some stock. Then it all lands on his Form 1040.",
      "key": "owning-an-s-corporation:c7",
      "n": 40000
     }
    ]
   }
  },
  {
   "id": "toys",
   "who": "mayor",
   "happy": "joy",
   "name": "The Mayor's toy company",
   "kind": "A regular corporation",
   "start": "the-corporations-own-tax-bill",
   "says": "My toy company is a regular corporation. It sold toys, gave to the hospital, and paid me a lovely dividend. Now do the paperwork!",
   "facts": [
    "It owns 5% of a candy company, and that company pays it dividends.",
    "It paid its workers all year.",
    "It uses a calendar year, and this is its 2026 return."
   ],
   "form": "Form 1120",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "total": "Income before the gift and dividend deductions",
   "sum": 200000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 1,
     "why": "A regular corporation pays its own tax, on this form.",
     "key": "the-corporations-own-tax-bill:c0"
    },
    {
     "name": "Form 1099-DIV",
     "what": "Dividends paid",
     "need": 1,
     "why": "The company paid the Mayor a dividend, so it has to report it.",
     "key": "getting-money-out:c1"
    },
    {
     "name": "Form W-2",
     "what": "A worker's yearly pay",
     "need": 1,
     "why": "Every worker gets one.",
     "key": "the-new-business-calendar:c2"
    },
    {
     "name": "Form 1120-S",
     "what": "S corporation return",
     "need": 0,
     "why": "It never chose to be an S corporation.",
     "key": "the-corporations-own-tax-bill:c0"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 0,
     "why": "The profit doesn't pass to the owners. The company pays the tax itself.",
     "key": "the-corporations-own-tax-bill:c6"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "A corporation doesn't go on its owner's Schedule C.",
     "key": "pick-your-business-type:c0"
    }
   ],
   "lines": [
    {
     "label": "Sales",
     "sign": 1
    },
    {
     "label": "Dividends it got",
     "sign": 1
    },
    {
     "label": "Cost of the toys sold",
     "sign": -1
    },
    {
     "label": "Pay to workers",
     "sign": -1
    },
    {
     "label": "Gifts to charity, before the limits",
     "sign": 0
    }
   ],
   "papers": [
    {
     "text": "Toys sold to stores",
     "n": 420000,
     "line": 0,
     "why": "Money from customers is sales.",
     "key": null
    },
    {
     "text": "Toys sold online",
     "n": 80000,
     "line": 0,
     "why": "Online sales count, too.",
     "key": null
    },
    {
     "text": "Plastic and paint for the toys sold",
     "n": 200000,
     "line": 2,
     "why": "It's the cost of what was sold.",
     "key": null
    },
    {
     "text": "Pay for the office workers",
     "n": 110000,
     "line": 3,
     "why": "Pay to workers is a business cost.",
     "key": null
    },
    {
     "text": "Dividend from the candy company",
     "n": 10000,
     "line": 1,
     "why": "It's income first. A special deduction takes half of it back off later.",
     "key": "the-corporations-own-tax-bill:c5"
    },
    {
     "text": "Dividend paid to the Mayor",
     "n": 30000,
     "line": 5,
     "why": "Paying a dividend isn't a business cost.",
     "key": "getting-money-out:c0"
    },
    {
     "text": "Gift to the children's hospital",
     "n": 15000,
     "line": 4,
     "why": "Gifts have their own line, because they have limits.",
     "key": "the-corporations-own-tax-bill:c2"
    },
    {
     "text": "Loss from selling stock, with no stock gains this year",
     "n": 8000,
     "line": 5,
     "why": "It had no capital gains, so this loss can't lower the regular profit.",
     "key": "the-corporations-own-tax-bill:c1"
    },
    {
     "text": "Income tax the company paid during the year",
     "n": 40000,
     "line": 5,
     "why": "It counts toward the tax bill. It isn't a deduction.",
     "key": "the-corporations-own-tax-bill:c4"
    }
   ],
   "ask": "When must I send this? We use a calendar year. And no, I didn't ask for more time!",
   "draft": {
    "lines": [
     {
      "label": "Tax rate",
      "text": "21%",
      "file": "The toy company is a regular corporation.",
      "rule": "Every regular corporation pays the same flat rate, 21%."
     },
     {
      "label": "Dividend from the candy company",
      "text": "$10,000, with half deducted",
      "file": "The toy company got $10,000. It owns 5% of the candy company.",
      "rule": "A company that owns less than 20% of another one can usually deduct half of the dividend."
     },
     {
      "label": "Dividend paid to the Mayor",
      "text": "$30,000, none deducted",
      "file": "The company paid the Mayor a $30,000 dividend out of its profit.",
      "rule": "Paying a dividend isn't a business cost."
     },
     {
      "label": "Gift to the hospital",
      "text": "$15,000, all deducted",
      "file": "The company gave $15,000. Its income before the gift was $200,000.",
      "rule": "The first 1% of income doesn't count. The rest does, up to 10% of income."
     },
     {
      "label": "Income tax paid during the year",
      "text": "$40,000, not deducted",
      "file": "The company sent the IRS $40,000 of income tax in four payments.",
      "rule": "Federal income tax isn't a business cost. The payments count toward the final bill."
     }
    ],
    "repair": [
     "$13,000 deducted",
     "$2,000 deducted",
     "Nothing deducted"
    ],
    "bad": 3,
    "why": "1% of $200,000 is $2,000, and that part doesn't count. $15,000 less $2,000 is $13,000, which is under the 10% limit.",
    "key": "the-corporations-own-tax-bill:c2"
   },
   "due": "the-corporations-own-tax-bill:c3",
   "twist": null,
   "flow": {
    "carry": "The dividend to the Mayor",
    "n": 30000,
    "end": "The company paid tax on its profit. Then the Mayor paid tax on the dividend. That's why people call it double tax.",
    "first": "Form 1120",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The company takes off $13,000 for the gift and $5,000 for the dividend. That leaves $182,000. Which form figures the tax?",
      "a": "Form 1120",
      "wrong": [
       "Schedule K-1",
       "Schedule C"
      ],
      "why": "It stays right here. A regular corporation pays its own tax, $38,220.",
      "key": "the-corporations-own-tax-bill:c0",
      "n": 30000
     },
     {
      "q": "The company paid the Mayor $30,000 of its profit. Which form reports that?",
      "a": "Form 1099-DIV",
      "wrong": [
       "Schedule K-1",
       "Form W-2"
      ],
      "why": "A regular corporation pays dividends, and this form reports them.",
      "key": "getting-money-out:c1",
      "n": 30000
     },
     {
      "q": "Where does the $30,000 go on the Mayor's own return?",
      "a": "Schedule B",
      "wrong": [
       "Schedule E",
       "Schedule SE"
      ],
      "why": "Schedule B lists his dividends. Then the total lands on his Form 1040.",
      "key": "getting-money-out:c2",
      "n": 30000
     }
    ]
   }
  },
  {
   "id": "guitars",
   "who": "milo",
   "happy": "joy",
   "name": "Milo's guitar shop",
   "kind": "Cash, canceled debt and inventory",
   "start": "what-counts-as-business-income",
   "says": "My shop is an S corporation. We got $12,000 in cash for one guitar, and a lender canceled part of our loan. We also switched to the cash method this year. What do we file?",
   "facts": [
    "Milo owns all of the shop.",
    "When the lender canceled $5,000, the shop owed $60,000 and owned things worth $57,000.",
    "The shop still counts the guitars on its shelves at year-end."
   ],
   "form": "Form 1125-A",
   "url": "https://www.irs.gov/forms-pubs/about-form-1125-a",
   "total": "Cost of goods sold",
   "sum": 120000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120-S",
     "what": "S corporation return",
     "need": 1,
     "why": "It's the return every S corporation files.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 1,
     "why": "The shop's profit goes to Milo's own return.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Form 1125-A",
     "what": "Cost of what was sold",
     "need": 1,
     "why": "The shop sells goods, so it shows how it figured their cost.",
     "key": "the-cost-of-what-you-sell:c0"
    },
    {
     "name": "Form 8300",
     "what": "Big cash payments",
     "need": 1,
     "why": "One customer paid more than $10,000 in cash.",
     "key": "what-counts-as-business-income:c0"
    },
    {
     "name": "Form 982",
     "what": "Canceled debt left out",
     "need": 1,
     "why": "Part of the canceled loan isn't taxed, and this form says why.",
     "key": "what-counts-as-business-income:c3"
    },
    {
     "name": "Form 3115",
     "what": "New accounting method",
     "need": 1,
     "why": "The shop switched to the cash method this year.",
     "key": "cash-or-accrual:c0"
    },
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 0,
     "why": "The shop is an S corporation, so it files Form 1120-S.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "Milo owns it alone, but it's a corporation.",
     "key": "pick-your-business-type:c0"
    }
   ],
   "lines": [
    {
     "label": "On the shelves when the year began",
     "sign": 1
    },
    {
     "label": "Bought to sell",
     "sign": 1
    },
    {
     "label": "Other costs of getting it in",
     "sign": 1
    },
    {
     "label": "Still on the shelves at year-end",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Guitars on the shelves on January 1, at cost",
     "n": 40000,
     "line": 0,
     "why": "Last year's unsold guitars start this year's count.",
     "key": null
    },
    {
     "text": "New guitars bought to sell",
     "n": 110000,
     "line": 1,
     "why": "Things bought to sell go here.",
     "key": null
    },
    {
     "text": "Strings and straps bought to sell",
     "n": 10000,
     "line": 1,
     "why": "The shop sells these, too.",
     "key": null
    },
    {
     "text": "Shipping to bring the guitars in",
     "n": 5000,
     "line": 2,
     "why": "Getting the guitars to the shop is part of what they cost.",
     "key": null
    },
    {
     "text": "Guitars still on the shelves on December 31, at cost",
     "n": 45000,
     "line": 3,
     "why": "They haven't sold yet, so their cost comes out.",
     "key": "the-cost-of-what-you-sell:c1"
    },
    {
     "text": "Rent for the shop",
     "n": 24000,
     "line": 4,
     "why": "It's a cost of running the shop, so it goes on Form 1120-S.",
     "key": "the-cost-of-what-you-sell:c2"
    },
    {
     "text": "Pay for the sales clerk",
     "n": 30000,
     "line": 4,
     "why": "Selling isn't part of what the guitars cost. It goes on Form 1120-S.",
     "key": "the-cost-of-what-you-sell:c2"
    },
    {
     "text": "Money from customers",
     "n": 200000,
     "line": 4,
     "why": "That's sales. This form is only about costs.",
     "key": null
    }
   ],
   "ask": "A customer paid me $12,000 in cash on March 3. How long do I have to send in the form?",
   "draft": {
    "lines": [
     {
      "label": "Sales",
      "text": "$200,000",
      "file": "Customers paid $200,000 this year. That includes the $12,000 in cash.",
      "rule": "Cash sales count just like card sales."
     },
     {
      "label": "Cost of goods sold",
      "text": "$120,000",
      "file": "Form 1125-A adds up to $120,000. The $45,000 of unsold guitars was already taken out.",
      "rule": "The cost is deducted when the item sells."
     },
     {
      "label": "Canceled loan",
      "text": "$0 of income",
      "file": "The lender canceled $5,000. Just before that, the shop owed $60,000 and owned things worth $57,000.",
      "rule": "Canceled debt is income, except up to the amount the shop owed beyond what it owned."
     },
     {
      "label": "The cash guitar",
      "text": "Form 8300, sent in 15 days",
      "file": "One customer paid $12,000 in cash for one guitar.",
      "rule": "More than $10,000 in cash gets reported within 15 days."
     },
     {
      "label": "Pay for the sales clerk",
      "text": "$30,000",
      "file": "The clerk was paid $30,000 and doesn't own any of the shop.",
      "rule": "Pay to workers is a business cost."
     }
    ],
    "repair": [
     "$2,000 of income",
     "$5,000 of income",
     "$3,000 of income"
    ],
    "bad": 2,
    "why": "It owed $3,000 more than it owned, so $3,000 stays out of income. The other $2,000 is taxed.",
    "key": "what-counts-as-business-income:c4"
   },
   "due": "what-counts-as-business-income:c2",
   "twist": {
    "title": "A text from a customer",
    "who": "red",
    "says": "I'll take the $12,000 gold guitar. Let's say $6,000 in cash today and $6,000 in cash next week. Then nobody needs any paperwork. Deal?",
    "q": "What should Milo do?",
    "picks": [
     "Take both parts and file Form 8300",
     "Take both parts and file nothing",
     "Write a price of $9,000 on the receipt"
    ],
    "why": "Payments for the same guitar are added together. Helping someone split cash to dodge the form breaks the law.",
    "key": "what-counts-as-business-income:c1"
   },
   "flow": {
    "carry": "The cost of the guitars that sold",
    "n": 120000,
    "end": "The guitars' cost lowered the shop's profit. Then the profit went to Milo, who pays the tax on his own return.",
    "first": "Form 1125-A",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The shop spent $120,000 on what it sold. Which form takes that number next?",
      "a": "Form 1120-S",
      "wrong": [
       "Form 8300",
       "Form 982"
      ],
      "why": "Form 1125-A backs up one line on the shop's return.",
      "key": "owning-an-s-corporation:c0",
      "n": 120000
     },
     {
      "q": "After all its costs, the shop made $28,000. Which form carries that to Milo?",
      "a": "Schedule K-1",
      "wrong": [
       "Form 1125-A",
       "Form W-2"
      ],
      "why": "An S corporation passes its profit to its owners on a K-1.",
      "key": "taxed-on-money-you-never-got:c5",
      "n": 28000
     },
     {
      "q": "Where does the $28,000 go on Milo's own return?",
      "a": "Schedule E",
      "wrong": [
       "Schedule C",
       "Schedule SE"
      ],
      "why": "A share of an S corporation's profit goes on Schedule E.",
      "key": "owning-an-s-corporation:c8",
      "n": 28000
     }
    ]
   }
  },
  {
   "id": "taxis",
   "who": "remy",
   "happy": "joy",
   "name": "Remy's taxi drivers",
   "kind": "Payroll, and who's an employee",
   "start": "employee-or-contractor",
   "says": "I own the taxi company alone. I set my two drivers' hours, cars and fares, but I called them contractors. My mechanic has lots of customers and won't tell me his tax number. Help!",
   "facts": [
    "Each driver earned $40,000 in 2026.",
    "The mechanic charged $3,000, and Remy held back 24% of it, which is $720.",
    "The IRS never told Remy to file payroll returns just once a year."
   ],
   "form": "Form 941",
   "url": "https://www.irs.gov/forms-pubs/about-form-941",
   "total": "Payroll tax for the quarter",
   "sum": 5060,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form W-2",
     "what": "A worker's yearly pay",
     "need": 1,
     "why": "Remy controls how the drivers work, so they're employees.",
     "key": "the-new-business-calendar:c2"
    },
    {
     "name": "Form 941",
     "what": "Quarterly payroll return",
     "need": 1,
     "why": "He has employees, so he reports pay every three months.",
     "key": "the-new-business-calendar:c0"
    },
    {
     "name": "Form 940",
     "what": "Unemployment tax",
     "need": 1,
     "why": "Employers pay this tax once a year.",
     "key": "employee-or-contractor:c4"
    },
    {
     "name": "Form 1099-NEC",
     "what": "A contractor's pay",
     "need": 1,
     "why": "The mechanic runs his own business and was paid $2,000 or more.",
     "key": "employee-or-contractor:c0"
    },
    {
     "name": "Form 945",
     "what": "Tax held back from others",
     "need": 1,
     "why": "Remy held back tax from the mechanic, who isn't an employee.",
     "key": "employee-or-contractor:c1"
    },
    {
     "name": "Form 944",
     "what": "Yearly payroll return",
     "need": 0,
     "why": "It's for tiny payrolls, and the IRS has to tell you to use it.",
     "key": "employee-or-contractor:c5"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 0,
     "why": "Remy owns the business alone, so there's no share to report.",
     "key": "taxed-on-money-you-never-got:c5"
    }
   ],
   "lines": [
    {
     "label": "Wages paid, for information",
     "sign": 0
    },
    {
     "label": "Income tax held back from pay",
     "sign": 1
    },
    {
     "label": "Social Security, both halves",
     "sign": 1
    },
    {
     "label": "Medicare, both halves",
     "sign": 1
    },
    {
     "label": "Deposits already sent",
     "sign": 0
    }
   ],
   "papers": [
    {
     "text": "First driver's pay, January to March",
     "n": 10000,
     "line": 0,
     "why": "Wages are listed first. The tax is figured from them.",
     "key": null
    },
    {
     "text": "Second driver's pay, January to March",
     "n": 10000,
     "line": 0,
     "why": "Both drivers are employees.",
     "key": null
    },
    {
     "text": "Income tax held back from the drivers' pay",
     "n": 2000,
     "line": 1,
     "why": "It's the drivers' money. Remy just passes it on.",
     "key": null
    },
    {
     "text": "Social Security the drivers paid, 6.2%",
     "n": 1240,
     "line": 2,
     "why": "The drivers' half comes out of their pay.",
     "key": null
    },
    {
     "text": "Social Security Remy paid to match it, 6.2%",
     "n": 1240,
     "line": 2,
     "why": "The employer pays the same amount again.",
     "key": null
    },
    {
     "text": "Medicare for the drivers and Remy, 1.45% each",
     "n": 580,
     "line": 3,
     "why": "Both halves go on this line.",
     "key": null
    },
    {
     "text": "Payroll tax Remy already sent the IRS",
     "n": 5060,
     "line": 4,
     "why": "It was paid during the quarter, so nothing more is owed.",
     "key": null
    },
    {
     "text": "The mechanic's bill",
     "n": 3000,
     "line": 5,
     "why": "He's a contractor, so his pay doesn't go on a payroll return.",
     "key": "employee-or-contractor:c0"
    },
    {
     "text": "Cash Remy took for himself",
     "n": 6000,
     "line": 5,
     "why": "A person who owns a business alone isn't its employee.",
     "key": "paying-your-team:c0"
    }
   ],
   "ask": "I have to send in Form 941 for January, February and March. What's the last day?",
   "draft": {
    "lines": [
     {
      "label": "The drivers' forms",
      "text": "2 W-2s",
      "file": "Remy sets both drivers' hours, cars and fares.",
      "rule": "Workers are employees when the business controls how they do the work."
     },
     {
      "label": "The mechanic's form",
      "text": "1099-NEC for $3,000",
      "file": "The mechanic has lots of customers and sets his own hours. He charged $3,000.",
      "rule": "A contractor paid $2,000 or more in 2026 gets this form. It shows the full pay."
     },
     {
      "label": "Tax held back from the mechanic",
      "text": "$720, on Form 945",
      "file": "Remy held back $720 because the mechanic won't share his tax number.",
      "rule": "Tax held back from someone who isn't an employee goes on Form 945."
     },
     {
      "label": "Federal unemployment tax",
      "text": "$480, on $80,000 of pay",
      "file": "There are two drivers, and each earned $40,000. Remy paid his state's unemployment tax on time.",
      "rule": "The tax is 0.6% of the first $7,000 of each worker's pay when state tax is paid on time."
     },
     {
      "label": "Gift to a hotel manager",
      "text": "$25 deducted",
      "file": "Remy gave the hotel's manager a $200 watch.",
      "rule": "A business can deduct up to $25 of gifts for each person in a year."
     }
    ],
    "repair": [
     "$84, on $14,000 of pay",
     "$42, on $7,000 of pay",
     "$240, on $40,000 of pay"
    ],
    "bad": 3,
    "why": "Only $7,000 counts for each driver. That's $14,000, and 0.6% of it is $84.",
    "key": "employee-or-contractor:c3"
   },
   "due": "employee-or-contractor:c6",
   "twist": {
    "title": "A driver at the door",
    "who": "kai",
    "says": "I heard you're not sure if I'm an employee. I'd like the IRS to look at how we work and decide. Is there a form for that?",
    "q": "Which form should Kai send in?",
    "picks": [
     "Form SS-8",
     "Form SS-4",
     "Form W-4"
    ],
    "why": "Form SS-8 asks the IRS to decide. Form SS-4 gets a business its number, and Form W-4 sets how much tax to hold back.",
    "key": "employee-or-contractor:c2",
    "form": "Form SS-8"
   },
   "flow": {
    "carry": "The drivers' pay",
    "n": 20000,
    "end": "The same pay shows up on the payroll returns, the W-2s and Remy's Schedule C. The IRS can check that they match.",
    "first": "Form 941",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Four quarters of $20,000 make $80,000. Which form tells the drivers their share of it?",
      "a": "Form W-2",
      "wrong": [
       "Form 1099-NEC",
       "Schedule K-1"
      ],
      "why": "The four 941s should add up to the W-2s.",
      "key": "the-new-business-calendar:c2",
      "n": 80000
     },
     {
      "q": "The $80,000 is also a cost for Remy's business. Where does he deduct it?",
      "a": "Schedule C",
      "wrong": [
       "Schedule E",
       "Schedule B"
      ],
      "why": "He owns the business alone, so its costs go on Schedule C.",
      "key": "pick-your-business-type:c0",
      "n": 80000
     },
     {
      "q": "Remy has $45,000 of profit left. Which schedule figures his own Social Security and Medicare tax?",
      "a": "Schedule SE",
      "wrong": [
       "Form 941",
       "Form 940"
      ],
      "why": "Remy isn't an employee, so he pays it on Schedule SE.",
      "key": "taxed-on-money-you-never-got:c4",
      "n": 45000
     }
    ]
   }
  },
  {
   "id": "garage",
   "who": "remy",
   "happy": "joy",
   "name": "Remy's lost garage",
   "kind": "Selling, swapping and losing property",
   "start": "selling-trading-or-losing-property",
   "says": "What a year! The city took my garage and paid me for it. A storm crushed a taxi. I traded another taxi for a van, and I swapped one empty lot for another. Where does it all go?",
   "facts": [
    "He used all of it in his taxi business for more than a year.",
    "The two empty lots were worth the same, and no cash changed hands.",
    "The taxis were old, and most of their cost was already written off."
   ],
   "form": "Form 4797",
   "url": "https://www.irs.gov/forms-pubs/about-form-4797",
   "total": "Gain that counts this year",
   "sum": 94500,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 4797",
     "what": "Business property sold",
     "need": 1,
     "why": "The garage and the traded taxi were business property.",
     "key": "selling-trading-or-losing-property:c0"
    },
    {
     "name": "Form 4684",
     "what": "Storms, fires and thefts",
     "need": 1,
     "why": "The storm loss is figured here first.",
     "key": "selling-trading-or-losing-property:c1"
    },
    {
     "name": "Form 8824",
     "what": "Swapped real estate",
     "need": 1,
     "why": "He swapped one business lot for another.",
     "key": "selling-trading-or-losing-property:c2"
    },
    {
     "name": "Form 8594",
     "what": "A whole business sold",
     "need": 0,
     "why": "He lost some property. He didn't sell the whole business.",
     "key": "start-up-costs-and-repairs:c2"
    },
    {
     "name": "Schedule B",
     "what": "Interest and dividends",
     "need": 0,
     "why": "None of this is interest or a dividend.",
     "key": "getting-money-out:c2"
    },
    {
     "name": "Form 8829",
     "what": "Home office",
     "need": 0,
     "why": "The garage wasn't part of his home.",
     "key": "home-office-and-rent:c0"
    }
   ],
   "lines": [
    {
     "label": "Long-term gain on real estate",
     "sign": 1
    },
    {
     "label": "Regular gain, from past write-offs",
     "sign": 1
    },
    {
     "label": "Storm loss, from Form 4684",
     "sign": -1
    },
    {
     "label": "Swapped lot, tax put off",
     "sign": 0
    }
   ],
   "papers": [
    {
     "text": "Gain on the garage (city paid $150,000, basis $60,000)",
     "n": 90000,
     "line": 0,
     "why": "The city's payment counts like a sale.",
     "key": "selling-trading-or-losing-property:c0"
    },
    {
     "text": "Gain on the taxi traded for a van",
     "n": 7000,
     "line": 1,
     "why": "Past write-offs made this gain, so it's taxed like regular income.",
     "key": "selling-trading-or-losing-property:c3"
    },
    {
     "text": "Gain on an old office computer he sold",
     "n": 500,
     "line": 1,
     "why": "Its whole cost was already written off, so the gain is regular income.",
     "key": null
    },
    {
     "text": "Loss on the taxi the storm crushed, after insurance",
     "n": 3000,
     "line": 2,
     "why": "Form 4684 figures it, and then it comes here.",
     "key": "selling-trading-or-losing-property:c1"
    },
    {
     "text": "Gain built up in the lot he swapped",
     "n": 20000,
     "line": 3,
     "why": "It's a swap of business real estate, so the tax waits.",
     "key": "selling-trading-or-losing-property:c2"
    },
    {
     "text": "Loss on selling his family's own car",
     "n": 2000,
     "line": 4,
     "why": "A loss on something personal doesn't count.",
     "key": "selling-trading-or-losing-property:c5"
    },
    {
     "text": "Taxi fares",
     "n": 90000,
     "line": 4,
     "why": "Fares are his regular sales. They go on Schedule C.",
     "key": null
    }
   ],
   "ask": "I'm swapping another lot next year. I give mine up on June 1. By when must I name the new one?",
   "draft": {
    "lines": [
     {
      "label": "Garage the city took",
      "text": "$90,000 gain",
      "file": "The city paid $150,000. His basis was $60,000. He hasn't replaced it.",
      "rule": "The gain is what he got, less his basis."
     },
     {
      "label": "Taxi the storm crushed",
      "text": "$3,000 loss",
      "file": "The taxi's basis was $8,000, and it was destroyed. Insurance paid $5,000.",
      "rule": "When business property is destroyed, the loss is the basis less the insurance."
     },
     {
      "label": "Empty lot he swapped",
      "text": "No gain yet",
      "file": "He traded one business lot for another worth the same. He got no cash.",
      "rule": "Business real estate can be swapped tax-free, and the gain waits."
     },
     {
      "label": "Taxi he traded for a van",
      "text": "No gain yet",
      "file": "The taxi's basis was $3,000. The van he got is worth $10,000.",
      "rule": "Only real estate can be swapped tax-free."
     },
     {
      "label": "His family's own car",
      "text": "Loss not deducted",
      "file": "He sold it for $2,000 less than he paid. It was never used for business.",
      "rule": "A loss on something personal doesn't count."
     }
    ],
    "repair": [
     "$7,000 gain",
     "$10,000 gain",
     "$3,000 loss"
    ],
    "bad": 3,
    "why": "A taxi isn't real estate, so the gain counts now. The van's $10,000 less his $3,000 basis is $7,000.",
    "key": "selling-trading-or-losing-property:c3"
   },
   "due": "selling-trading-or-losing-property:c6",
   "twist": {
    "title": "A call from Remy",
    "who": "remy",
    "says": "I found a new garage for $170,000, more than the city paid me. If I buy it to replace the old one, do I still have to pay tax on that $90,000 now?",
    "q": "What do you tell him?",
    "picks": [
     "No, if he buys it in time and chooses to wait",
     "Yes, a city's payment is always taxed right away",
     "No, money from a city is never taxed"
    ],
    "why": "He can put off the tax if he replaces the garage within 3 years after the year ends. The gain then lowers the new garage's basis.",
    "key": "selling-trading-or-losing-property:c4"
   },
   "flow": {
    "carry": "The storm loss",
    "n": 3000,
    "end": "One bad year used four forms. Each one had a small job, and the results met on Remy's Form 1040.",
    "first": "Form 4684",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 4684 figured a $3,000 loss on business property. Which form takes it next?",
      "a": "Form 4797",
      "wrong": [
       "Schedule B",
       "Form 8594"
      ],
      "why": "Business losses from a storm join his other property sales.",
      "key": "selling-trading-or-losing-property:c1",
      "n": 3000
     },
     {
      "q": "Form 4797 also has the garage's $90,000 long-term gain. Where does that go?",
      "a": "Schedule D",
      "wrong": [
       "Schedule C",
       "Schedule SE"
      ],
      "why": "It's treated like a long-term capital gain.",
      "key": "selling-trading-or-losing-property:c7",
      "n": 90000
     },
     {
      "q": "One gain didn't get taxed this year. Which form shows the $20,000 he put off?",
      "a": "Form 8824",
      "wrong": [
       "Form 4684",
       "Schedule D"
      ],
      "why": "Form 8824 also figures the basis of his new lot.",
      "key": "selling-trading-or-losing-property:c2",
      "n": 20000
     }
    ]
   }
  },
  {
   "id": "school",
   "who": "zoe",
   "happy": "joy",
   "name": "Zoe's cooking school",
   "kind": "Write-offs and credits",
   "start": "writing-off-big-purchases",
   "says": "I opened my own cooking school on July 1! I bought ovens and a building, made a sink easier to reach, and I help pay for my workers' health insurance. What can I claim?",
   "facts": [
    "Zoe owns the school alone. It has 6 workers.",
    "The school made $90,000 before the write-offs on Form 4562.",
    "She spent $23,000 on start-up costs before opening day."
   ],
   "form": "Form 4562",
   "url": "https://www.irs.gov/forms-pubs/about-form-4562",
   "total": "Write-offs on this form",
   "sum": 64600,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 1,
     "why": "Zoe owns the school alone.",
     "key": "pick-your-business-type:c0"
    },
    {
     "name": "Form 4562",
     "what": "Write-offs over time",
     "need": 1,
     "why": "She bought ovens and a building, and she's spreading start-up costs.",
     "key": "writing-off-big-purchases:c0"
    },
    {
     "name": "Form 8826",
     "what": "Disabled access credit",
     "need": 1,
     "why": "She changed a sink so people in wheelchairs can use it.",
     "key": "business-credits-and-health-coverage:c1"
    },
    {
     "name": "Form 8941",
     "what": "Health insurance credit",
     "need": 1,
     "why": "She's a small employer that helps pay for coverage.",
     "key": "business-credits-and-health-coverage:c2"
    },
    {
     "name": "Form 3800",
     "what": "All business credits",
     "need": 1,
     "why": "She has two credits, and this form brings them together.",
     "key": "business-credits-and-health-coverage:c0"
    },
    {
     "name": "Form 1095-C",
     "what": "Large employer coverage",
     "need": 0,
     "why": "That's for a business with 50 or more full-time workers.",
     "key": "business-credits-and-health-coverage:c3"
    },
    {
     "name": "Form 8829",
     "what": "Home office",
     "need": 0,
     "why": "The school has its own building. It isn't in her home.",
     "key": "home-office-and-rent:c0"
    }
   ],
   "lines": [
    {
     "label": "Section 179, chosen by the owner",
     "sign": 1
    },
    {
     "label": "Bonus depreciation",
     "sign": 1
    },
    {
     "label": "Regular yearly depreciation",
     "sign": 1
    },
    {
     "label": "Costs spread out by the month",
     "sign": 1
    }
   ],
   "papers": [
    {
     "text": "New ovens, which Zoe chose to write off under Section 179",
     "n": 40000,
     "line": 0,
     "why": "Section 179 is a choice, and she made it.",
     "key": null
    },
    {
     "text": "New tables and chairs, using the 100% bonus",
     "n": 20000,
     "line": 1,
     "why": "The bonus lets her write off all of it this year.",
     "key": null
    },
    {
     "text": "This year's part of the building",
     "n": 4000,
     "line": 2,
     "why": "A building is written off a bit each year, over 39 years.",
     "key": null
    },
    {
     "text": "July to December of start-up costs, at $100 a month",
     "n": 600,
     "line": 3,
     "why": "After the first $5,000, the other $18,000 is spread over 180 months.",
     "key": "start-up-costs-and-repairs:c1"
    },
    {
     "text": "The first $5,000 of start-up costs",
     "n": 5000,
     "line": 4,
     "why": "It's deducted right away on Schedule C, not on this form.",
     "key": "start-up-costs-and-repairs:c1"
    },
    {
     "text": "Fixing a leaking pipe",
     "n": 900,
     "line": 4,
     "why": "A repair is deducted right away on Schedule C.",
     "key": "start-up-costs-and-repairs:c0"
    },
    {
     "text": "The land under the building",
     "n": 30000,
     "line": 4,
     "why": "Land doesn't wear out, so it's never written off.",
     "key": "writing-off-big-purchases:c2"
    }
   ],
   "ask": "The school's numbers go in with my own 2026 return. I didn't ask for more time. When is it due?",
   "draft": {
    "lines": [
     {
      "label": "New ovens",
      "text": "$40,000, all this year",
      "file": "The ovens cost $40,000 and were in use on opening day. Zoe chose Section 179.",
      "rule": "Equipment can be written off all at once if it's in use, up to $2,560,000 in 2026."
     },
     {
      "label": "Start-up costs",
      "text": "$5,600 this year",
      "file": "She spent $23,000 before opening on July 1.",
      "rule": "Up to $5,000 counts now. The rest is spread over 180 months, from opening month."
     },
     {
      "label": "Leaking pipe",
      "text": "$900, deducted now",
      "file": "A plumber fixed the pipe. Nothing was made bigger or better.",
      "rule": "A repair is deducted now. An improvement is written off over time."
     },
     {
      "label": "Credit for the easy-to-reach sink",
      "text": "$4,250",
      "file": "The sink work cost $4,250. It lets people in wheelchairs use the kitchen.",
      "rule": "The credit is half of the cost between $250 and $10,250."
     },
     {
      "label": "Health coverage forms",
      "text": "No Forms 1095-C",
      "file": "The school has 6 workers.",
      "rule": "Only a business with 50 or more full-time workers sends that form."
     }
    ],
    "repair": [
     "$2,000",
     "$2,125",
     "$4,000"
    ],
    "bad": 3,
    "why": "Take off the first $250, which leaves $4,000. Half of that is $2,000.",
    "key": "business-credits-and-health-coverage:c1"
   },
   "due": "the-new-business-calendar:c3",
   "twist": {
    "title": "A call from the store",
    "who": "red",
    "says": "Your $6,000 mixer is still on the truck and won't get there until January. No problem! I'll put December 30 on the paperwork so you can write it off this year.",
    "q": "What should Zoe do?",
    "picks": [
     "Say no, and write it off next year",
     "Say yes, since she already paid",
     "Say yes, but only write off half"
    ],
    "why": "It counts when it's there and ready to use. A false date is fraud, and it can cost far more than waiting a year.",
    "key": "writing-off-big-purchases:c1"
   },
   "flow": {
    "carry": "Zoe's write-offs",
    "n": 64600,
    "end": "A write-off lowers the profit. A credit lowers the tax itself, so $1 of credit saves a whole $1.",
    "first": "Form 4562",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 4562 adds up to $64,600. Where does Zoe deduct it?",
      "a": "Schedule C",
      "wrong": [
       "Schedule E",
       "Schedule D"
      ],
      "why": "The school is her own business, so it goes on Schedule C.",
      "key": "pick-your-business-type:c0",
      "n": 64600
     },
     {
      "q": "$90,000 less $64,600 leaves $25,400 of profit. Which schedule figures her Social Security and Medicare tax?",
      "a": "Schedule SE",
      "wrong": [
       "Form 941",
       "Form 8941"
      ],
      "why": "She works for herself, so she uses Schedule SE.",
      "key": "taxed-on-money-you-never-got:c4",
      "n": 25400
     },
     {
      "q": "She also has $2,000 for the sink and $3,000 for health insurance. Which form adds up her credits?",
      "a": "Form 3800",
      "wrong": [
       "Form 4562",
       "Form 1095-C"
      ],
      "why": "Business credits meet on Form 3800. Then they come off her tax.",
      "key": "business-credits-and-health-coverage:c0",
      "n": 5000
     }
    ]
   }
  },
  {
   "id": "delivery",
   "who": "kai",
   "happy": "joy",
   "name": "Kai's delivery business",
   "kind": "Home office and the QBI deduction",
   "start": "home-office-and-rent",
   "says": "I run a delivery business from a spare room, and I rent my home. I do all the scheduling and the books in that room. What can I deduct, and which forms do I need?",
   "facts": [
    "Kai owns the business alone.",
    "The office is 150 of the home's 1,500 square feet, so it's 10%.",
    "His business made $33,000 before the home office."
   ],
   "form": "Form 8829",
   "url": "https://www.irs.gov/forms-pubs/about-form-8829",
   "total": "Home office deduction",
   "sum": 2280,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 1,
     "why": "Kai owns the business alone.",
     "key": "pick-your-business-type:c0"
    },
    {
     "name": "Form 8829",
     "what": "Home office",
     "need": 1,
     "why": "He uses one room only for the business, and he's using his real costs.",
     "key": "home-office-and-rent:c0"
    },
    {
     "name": "Schedule SE",
     "what": "Self-employment tax",
     "need": 1,
     "why": "He works for himself and made a profit.",
     "key": "taxed-on-money-you-never-got:c4"
    },
    {
     "name": "Form 8995",
     "what": "QBI deduction, short form",
     "need": 1,
     "why": "His income is low enough for the short form.",
     "key": "the-qbi-deduction-for-businesses:c0"
    },
    {
     "name": "Form 8995-A",
     "what": "QBI deduction, long form",
     "need": 0,
     "why": "In 2026, that's for a single person with taxable income over $201,750.",
     "key": "the-qbi-deduction-for-businesses:c1"
    },
    {
     "name": "Form 8582",
     "what": "Passive losses",
     "need": 0,
     "why": "He runs the business himself, and it made money.",
     "key": "when-a-business-loses-money:c1"
    }
   ],
   "lines": [
    {
     "label": "Costs for the office alone",
     "sign": 1
    },
    {
     "label": "Rent, the office's 10%",
     "sign": 1
    },
    {
     "label": "Insurance, the office's 10%",
     "sign": 1
    },
    {
     "label": "Utilities, the office's 10%",
     "sign": 1
    }
   ],
   "papers": [
    {
     "text": "Paint for the office",
     "n": 200,
     "line": 0,
     "why": "Only the office got painted, so all of it counts.",
     "key": "home-office-and-rent:c1"
    },
    {
     "text": "A tenth of the year's rent, which was $18,000",
     "n": 1800,
     "line": 1,
     "why": "The office's share of the rent counts.",
     "key": null
    },
    {
     "text": "A tenth of the renter's insurance, which was $400",
     "n": 40,
     "line": 2,
     "why": "The office's share of the insurance counts.",
     "key": null
    },
    {
     "text": "A tenth of the electric bills, which were $1,500",
     "n": 150,
     "line": 3,
     "why": "Electricity is a utility.",
     "key": null
    },
    {
     "text": "A tenth of the heating bills, which were $900",
     "n": 90,
     "line": 3,
     "why": "Heat is a utility, too.",
     "key": null
    },
    {
     "text": "Paint for his bedroom",
     "n": 300,
     "line": 4,
     "why": "The bedroom isn't part of the office, so it doesn't count.",
     "key": "home-office-and-rent:c1"
    },
    {
     "text": "Repairs to his delivery bike",
     "n": 400,
     "line": 4,
     "why": "It's a business cost, but not a home cost. It goes on Schedule C.",
     "key": null
    }
   ],
   "ask": "Nobody holds tax back from my pay. When is my first tax payment for 2027 due?",
   "draft": {
    "lines": [
     {
      "label": "Office's share of the home",
      "text": "10%",
      "file": "The office is 150 square feet. The home is 1,500 square feet.",
      "rule": "Divide the office's space by the whole home's space."
     },
     {
      "label": "Rent",
      "text": "$1,800",
      "file": "He paid $18,000 of rent for the year.",
      "rule": "A cost for the whole home is split. Only the office's share counts."
     },
     {
      "label": "Paint for his bedroom",
      "text": "Not deducted",
      "file": "He paid $300 to paint his bedroom.",
      "rule": "Costs for other rooms don't count."
     },
     {
      "label": "QBI deduction",
      "text": "$5,710",
      "file": "His business income for this deduction is $28,550. His taxable income before it is $25,000, with no capital gains.",
      "rule": "It's 20% of the business income, but never more than 20% of the taxable income."
     },
     {
      "label": "Which QBI form",
      "text": "Form 8995",
      "file": "Kai is single, and his taxable income is $25,000.",
      "rule": "In 2026, a single person uses the short form up to $201,750 of taxable income."
     }
    ],
    "repair": [
     "$5,000",
     "$10,710",
     "$0"
    ],
    "bad": 3,
    "why": "20% of $28,550 is $5,710. But 20% of his $25,000 of taxable income is $5,000, and the smaller one wins.",
    "key": "the-qbi-deduction-for-businesses:c2"
   },
   "due": "the-new-business-calendar:c4",
   "twist": {
    "title": "A visit to the spare room",
    "who": "kai",
    "says": "My cousin Luca wants to sleep in the office on weekends. I only work in there on weekdays, so that's fine for my deduction, right?",
    "q": "What do you tell him?",
    "picks": [
     "No, the room has to be only for business",
     "Yes, because he works there five days a week",
     "Yes, as long as Luca pays him"
    ],
    "why": "A room that's also a guest room doesn't count at all. Luca can have the couch.",
    "key": "home-office-and-rent:c2"
   },
   "flow": {
    "carry": "The home office deduction",
    "n": 2280,
    "end": "One small room touched five forms. It lowered his income tax and his self-employment tax.",
    "first": "Form 8829",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 8829 comes to $2,280. Where does Kai deduct it?",
      "a": "Schedule C",
      "wrong": [
       "Schedule E",
       "Schedule B"
      ],
      "why": "It's a cost of his one-owner business.",
      "key": "pick-your-business-type:c0",
      "n": 2280
     },
     {
      "q": "$33,000 less $2,280 leaves $30,720 of profit. Which schedule figures his Social Security and Medicare tax?",
      "a": "Schedule SE",
      "wrong": [
       "Form 940",
       "Form 8829"
      ],
      "why": "He works for himself, so he uses Schedule SE.",
      "key": "taxed-on-money-you-never-got:c4",
      "n": 30720
     },
     {
      "q": "Half of that tax comes off, which leaves $28,550. Which form figures his 20% deduction?",
      "a": "Form 8995",
      "wrong": [
       "Form 8995-A",
       "Form 4562"
      ],
      "why": "His income is low enough for the short form.",
      "key": "the-qbi-deduction-for-businesses:c0",
      "n": 28550
     }
    ]
   }
  },
  {
   "id": "buyout",
   "who": "jax",
   "happy": "joy",
   "name": "Jax's big purchase",
   "kind": "Buying a whole business",
   "start": "start-up-costs-and-repairs",
   "says": "My S corporation bought Red's whole lawn business on July 1 for $200,000. We got his mowers, his customers, even his good name! My own taxable income is over $300,000 now. What do we file?",
   "facts": [
    "Jax is single and owns all of his company.",
    "Both sides signed an agreement that splits up the price.",
    "The company borrowed part of the money from a bank."
   ],
   "form": "Form 8594",
   "url": "https://www.irs.gov/forms-pubs/about-form-8594",
   "total": "Price paid",
   "sum": 200000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120-S",
     "what": "S corporation return",
     "need": 1,
     "why": "The S corporation bought the business, so it goes with this return.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Form 8594",
     "what": "Splitting up the price",
     "need": 1,
     "why": "The company bought a whole business for one price.",
     "key": "start-up-costs-and-repairs:c2"
    },
    {
     "name": "Form 4562",
     "what": "Write-offs over time",
     "need": 1,
     "why": "The mowers and the good name are written off here.",
     "key": "writing-off-big-purchases:c0"
    },
    {
     "name": "Form 8995-A",
     "what": "QBI deduction, long form",
     "need": 1,
     "why": "Jax's own income is too high for the short form.",
     "key": "the-qbi-deduction-for-businesses:c1"
    },
    {
     "name": "Form 8995",
     "what": "QBI deduction, short form",
     "need": 0,
     "why": "It stops at $201,750 of taxable income for a single person in 2026.",
     "key": "the-qbi-deduction-for-businesses:c1"
    },
    {
     "name": "Form 8824",
     "what": "Swapped real estate",
     "need": 0,
     "why": "Nobody swapped anything. He paid with money.",
     "key": "selling-trading-or-losing-property:c2"
    },
    {
     "name": "Form 1065",
     "what": "Partnership return",
     "need": 0,
     "why": "Red sold his business and left. They aren't partners.",
     "key": "the-partnership-return:c0"
    }
   ],
   "lines": [
    {
     "label": "Class I: cash",
     "sign": 1
    },
    {
     "label": "Class III: bills customers still owe",
     "sign": 1
    },
    {
     "label": "Class IV: things to sell",
     "sign": 1
    },
    {
     "label": "Class V: equipment",
     "sign": 1
    },
    {
     "label": "Classes VI and VII: lists and good name",
     "sign": 1
    }
   ],
   "papers": [
    {
     "text": "Cash in Red's register",
     "n": 5000,
     "line": 0,
     "why": "Cash always goes first.",
     "key": null
    },
    {
     "text": "Bills Red's customers still have to pay",
     "n": 15000,
     "line": 1,
     "why": "Now they'll pay Jax's company.",
     "key": null
    },
    {
     "text": "Bags of fertilizer to sell",
     "n": 10000,
     "line": 2,
     "why": "Things to sell are inventory.",
     "key": null
    },
    {
     "text": "Two mowers",
     "n": 42000,
     "line": 3,
     "why": "Equipment goes in Class V.",
     "key": null
    },
    {
     "text": "A trailer",
     "n": 20000,
     "line": 3,
     "why": "A trailer is equipment, too.",
     "key": null
    },
    {
     "text": "Red's customer list",
     "n": 28000,
     "line": 4,
     "why": "You can't touch a list's value, but you can buy it.",
     "key": "start-up-costs-and-repairs:c4"
    },
    {
     "text": "The rest of the price, for Red's good name",
     "n": 80000,
     "line": 4,
     "why": "Goodwill gets whatever is left of the price.",
     "key": "start-up-costs-and-repairs:c4"
    },
    {
     "text": "The bank loan Jax's company took out",
     "n": 100000,
     "line": 5,
     "why": "It's how they paid. It isn't something they bought.",
     "key": "start-up-costs-and-repairs:c6"
    },
    {
     "text": "The mower Jax's company already owned",
     "n": 6000,
     "line": 5,
     "why": "It didn't come from Red.",
     "key": "start-up-costs-and-repairs:c6"
    }
   ],
   "ask": "So when does Form 8594 go in? The deal was on July 1, 2026.",
   "draft": {
    "lines": [
     {
      "label": "Two mowers and a trailer",
      "text": "$62,000, all this year",
      "file": "They cost $42,000 and $20,000, and the crew used them in July. The company chose Section 179.",
      "rule": "Used equipment can be written off all at once if it's new to the buyer and in use."
     },
     {
      "label": "Bags of fertilizer",
      "text": "Deducted as they sell",
      "file": "Jax's company got $10,000 of fertilizer to sell.",
      "rule": "The cost of things to sell is deducted when they sell."
     },
     {
      "label": "Good name and customer list",
      "text": "$108,000, over 5 years",
      "file": "The company paid $80,000 for the good name and $28,000 for the list.",
      "rule": "Goodwill and customer lists bought with a business are spread over 15 years."
     },
     {
      "label": "Bank loan",
      "text": "Not income",
      "file": "The company borrowed $100,000 to help pay for the business.",
      "rule": "Borrowed money has to be paid back, so it isn't income."
     },
     {
      "label": "Who sends Form 8594",
      "text": "Jax's company and Red",
      "file": "Jax's company bought the business, and Red sold it.",
      "rule": "The buyer and the seller both send it."
     }
    ],
    "repair": [
     "$108,000, over 15 years",
     "$108,000, all this year",
     "$108,000, never deducted"
    ],
    "bad": 2,
    "why": "Over 15 years, that's $600 a month. From July to December, the company deducts $3,600.",
    "key": "start-up-costs-and-repairs:c4"
   },
   "due": "start-up-costs-and-repairs:c5",
   "twist": {
    "title": "Two forms that don't match",
    "who": "red",
    "says": "On my copy of the form, I moved $40,000 from the mowers to my good name. It saves me tax! Just leave yours the way we signed it. Nobody compares them.",
    "q": "What should happen?",
    "picks": [
     "Both forms use the split they signed",
     "Each side uses the split it likes",
     "Only Red has to send the form"
    ],
    "why": "They signed the split, so it binds them both. The IRS gets both forms, and a mismatch stands out.",
    "key": "start-up-costs-and-repairs:c3"
   },
   "flow": {
    "carry": "The good name and customer list",
    "n": 108000,
    "end": "Red's good name turned into a small deduction every month, and it reached all the way to Jax's own return.",
    "first": "Form 8594",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The company paid $108,000 for them. Which form figures this year's part, $3,600?",
      "a": "Form 4562",
      "wrong": [
       "Form 4797",
       "Form 8995"
      ],
      "why": "Costs spread out by the month go at the bottom of Form 4562.",
      "key": "writing-off-big-purchases:c0",
      "n": 3600
     },
     {
      "q": "Where does the company deduct that $3,600?",
      "a": "Form 1120-S",
      "wrong": [
       "Schedule C",
       "Form 1120"
      ],
      "why": "The S corporation owns them now, so it's on the company's return.",
      "key": "owning-an-s-corporation:c0",
      "n": 3600
     },
     {
      "q": "After every cost, the company made $120,000. Which form carries that to Jax?",
      "a": "Schedule K-1",
      "wrong": [
       "Form W-2",
       "Form 8594"
      ],
      "why": "The K-1 passes the profit to Jax.",
      "key": "taxed-on-money-you-never-got:c5",
      "n": 120000
     },
     {
      "q": "The K-1 also lists the company's wages and property. Which form uses those for Jax's 20% deduction?",
      "a": "Form 8995-A",
      "wrong": [
       "Form 8995",
       "Form 6198"
      ],
      "why": "At his income, wages and property can limit the deduction.",
      "key": "the-qbi-deduction-for-businesses:c1",
      "n": 120000
     }
    ]
   }
  },
  {
   "id": "badyear",
   "who": "milo",
   "happy": "joy",
   "name": "Milo's bad year",
   "kind": "A big loss and four gates",
   "start": "when-a-business-loses-money",
   "says": "My shop lost $400,000 this year. But I won $500,000 on a game show, so I'll just subtract the loss and pay almost nothing. Easy, right?",
   "facts": [
    "The shop is an S corporation. Milo owns all of it and works there every day.",
    "His basis is $380,000. Milo is single and has no other business income.",
    "He also owns part of a parking lot he doesn't help run. It lost $5,000."
   ],
   "form": "Form 6198",
   "url": "https://www.irs.gov/forms-pubs/about-form-6198",
   "total": "Amount at risk",
   "sum": 350000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 7203",
     "what": "Basis in an S corporation",
     "need": 1,
     "why": "It's the first gate. A loss can't be more than his basis.",
     "key": "owning-an-s-corporation:c1"
    },
    {
     "name": "Form 6198",
     "what": "At-risk limit",
     "need": 1,
     "why": "It's the second gate. Some of his money isn't really at risk.",
     "key": "when-a-business-loses-money:c0"
    },
    {
     "name": "Form 8582",
     "what": "Passive losses",
     "need": 1,
     "why": "He doesn't help run the parking lot, so its loss is passive.",
     "key": "when-a-business-loses-money:c1"
    },
    {
     "name": "Form 461",
     "what": "Limit on big losses",
     "need": 1,
     "why": "It's the last gate, for very large business losses.",
     "key": "when-a-business-loses-money:c2"
    },
    {
     "name": "Form 3800",
     "what": "All business credits",
     "need": 0,
     "why": "He has a loss, not a credit.",
     "key": "business-credits-and-health-coverage:c0"
    },
    {
     "name": "Form 4684",
     "what": "Storms, fires and thefts",
     "need": 0,
     "why": "The shop lost money by selling too little. Nothing was destroyed.",
     "key": "selling-trading-or-losing-property:c1"
    }
   ],
   "lines": [
    {
     "label": "Money and things he put in",
     "sign": 1
    },
    {
     "label": "Loans he must repay himself",
     "sign": 1
    },
    {
     "label": "Money he took out",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Cash he put in when it opened",
     "n": 200000,
     "line": 0,
     "why": "He could lose that cash, so it's at risk.",
     "key": null
    },
    {
     "text": "More cash he put in this year",
     "n": 50000,
     "line": 0,
     "why": "It's his own money, too.",
     "key": null
    },
    {
     "text": "His own guitars, which he gave to the shop, at basis",
     "n": 40000,
     "line": 0,
     "why": "Things he put in count at their basis.",
     "key": null
    },
    {
     "text": "Bank loan he must repay himself, lent on to the shop",
     "n": 80000,
     "line": 1,
     "why": "If the shop fails, he still has to pay the bank.",
     "key": null
    },
    {
     "text": "Cash he took out",
     "n": 20000,
     "line": 2,
     "why": "He got that money back, so it isn't at risk now.",
     "key": null
    },
    {
     "text": "Another loan he lent on, which nobody can make him repay",
     "n": 30000,
     "line": 3,
     "why": "It counts for basis, but he can't lose it, so it isn't at risk.",
     "key": "when-a-business-loses-money:c3"
    },
    {
     "text": "His game show prize",
     "n": 500000,
     "line": 3,
     "why": "He never put it into the shop.",
     "key": null
    }
   ],
   "ask": "I need more time, so I'll send Form 4868 by April 15. When is my 2026 return due then?",
   "draft": {
    "lines": [
     {
      "label": "Through the basis gate",
      "text": "$380,000",
      "file": "The shop lost $400,000. Milo's basis is $380,000.",
      "rule": "An owner's loss can't be more than their basis. The rest waits."
     },
     {
      "label": "Through the at-risk gate",
      "text": "$350,000",
      "file": "$380,000 got through the first gate. Form 6198 shows $350,000 at risk.",
      "rule": "The loss can't be more than what he could really lose."
     },
     {
      "label": "Through the passive gate",
      "text": "$350,000",
      "file": "Milo works in the shop every day, all year.",
      "rule": "A loss from a business you really work in isn't passive."
     },
     {
      "label": "The parking lot's loss",
      "text": "$0 now, saved for later",
      "file": "Milo owns part of the lot and doesn't help run it. He has no passive income.",
      "rule": "A passive loss can only cancel out passive income."
     },
     {
      "label": "The shop's loss used this year",
      "text": "$350,000",
      "file": "$350,000 got through the other gates. Milo is single, and his prize isn't business income.",
      "rule": "In 2026, a single person can use up to $256,000 of business loss against other income."
     }
    ],
    "repair": [
     "$256,000 now, $94,000 later",
     "$94,000 now, $256,000 later",
     "$0 now, $350,000 later"
    ],
    "bad": 4,
    "why": "He can use $256,000 against his prize. The other $94,000 carries to next year.",
    "key": "when-a-business-loses-money:c5"
   },
   "due": "the-new-business-calendar:c5",
   "twist": {
    "title": "The gatekeeper",
    "who": "mia",
    "says": "A loss has to get through four gates before it can lower your other income. If one gate stops part of it, the next gate never sees that part. The order matters.",
    "q": "Which order is right?",
    "picks": [
     "Basis, at risk, passive, big-loss limit",
     "At risk, passive, big-loss limit, basis",
     "Big-loss limit, basis, passive, at risk"
    ],
    "why": "Basis comes first and the big-loss limit comes last. Each gate only sees what got through the one before.",
    "key": "when-a-business-loses-money:c4"
   },
   "flow": {
    "carry": "Milo's loss",
    "n": 400000,
    "end": "The loss started at $400,000, and $256,000 made it to his Form 1040. He still pays tax on much of his prize.",
    "first": "Schedule K-1",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The K-1 shows a $400,000 loss. Which form checks it against his basis?",
      "a": "Form 7203",
      "wrong": [
       "Form 461",
       "Form 8582"
      ],
      "why": "Basis is the first gate, and $20,000 has to wait.",
      "key": "owning-an-s-corporation:c1",
      "n": 380000
     },
     {
      "q": "$380,000 got through. Which form checks what he could really lose?",
      "a": "Form 6198",
      "wrong": [
       "Form 3800",
       "Form 4684"
      ],
      "why": "The at-risk gate stops another $30,000.",
      "key": "when-a-business-loses-money:c0",
      "n": 350000
     },
     {
      "q": "The shop isn't passive, so $350,000 walks through that gate. Which form is last?",
      "a": "Form 461",
      "wrong": [
       "Form 7203",
       "Form 982"
      ],
      "why": "Form 461 lets $256,000 through. The other $94,000 carries to next year.",
      "key": "when-a-business-loses-money:c2",
      "n": 256000
     }
    ]
   }
  },
  {
   "id": "books",
   "who": "mayor",
   "happy": "joy",
   "name": "The Mayor's missing money",
   "kind": "When the books don't match",
   "start": "reading-the-books",
   "says": "My toy company's books say we made $240,000. The tax return says $300,000. That's $60,000 missing! Somebody is stealing from me, and I want a name!",
   "facts": [
    "It's a regular corporation with 50 full-time workers and $3 million of assets.",
    "A woman in Italy owns 30% of it and sold it $40,000 of wood this year.",
    "It had $500,000 of kept profit when the year began."
   ],
   "form": "Schedule M-1",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "total": "Income on the tax return",
   "sum": 300000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 1,
     "why": "A regular corporation files this every year.",
     "key": "the-corporations-own-tax-bill:c0"
    },
    {
     "name": "Schedule L",
     "what": "What it owns and owes",
     "need": 1,
     "why": "It's the company's balance sheet, part of its return.",
     "key": "reading-the-books:c2"
    },
    {
     "name": "Schedule M-1",
     "what": "Books compared to the return",
     "need": 1,
     "why": "This is where the missing $60,000 gets explained.",
     "key": "reading-the-books:c0"
    },
    {
     "name": "Schedule M-2",
     "what": "Profit it has kept",
     "need": 1,
     "why": "It tracks the profit kept in the company.",
     "key": "reading-the-books:c1"
    },
    {
     "name": "Form 5472",
     "what": "Deals with foreign owners",
     "need": 1,
     "why": "A foreign person owns at least 25% and sold it wood.",
     "key": "your-money-or-the-companys:c0"
    },
    {
     "name": "Form 1095-C",
     "what": "Large employer coverage",
     "need": 1,
     "why": "It has 50 full-time workers, so each one gets this form.",
     "key": "business-credits-and-health-coverage:c3"
    },
    {
     "name": "Schedule M-3",
     "what": "The long version of M-1",
     "need": 0,
     "why": "It's for companies with $10 million or more of assets.",
     "key": "reading-the-books:c3"
    },
    {
     "name": "Schedule K-1",
     "what": "An owner's share",
     "need": 0,
     "why": "A regular corporation doesn't send K-1s to its owners.",
     "key": "the-corporations-own-tax-bill:c6"
    }
   ],
   "lines": [
    {
     "label": "Profit on the books",
     "sign": 1
    },
    {
     "label": "Federal income tax on the books",
     "sign": 1
    },
    {
     "label": "Other book costs you can't deduct",
     "sign": 1
    },
    {
     "label": "Book income that isn't taxed",
     "sign": -1
    },
    {
     "label": "Deductions that aren't on the books",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Profit at the bottom of the company's books",
     "n": 240000,
     "line": 0,
     "why": "The schedule starts with the book profit.",
     "key": null
    },
    {
     "text": "Federal income tax the books subtracted",
     "n": 63000,
     "line": 1,
     "why": "It isn't deductible, so it's added back.",
     "key": "reading-the-books:c4"
    },
    {
     "text": "The half of business meals that can't be deducted",
     "n": 4000,
     "line": 2,
     "why": "The books subtracted all of the meals. The return allows half.",
     "key": null
    },
    {
     "text": "A fine for dumping paint",
     "n": 3000,
     "line": 2,
     "why": "Fines aren't deductible, so it's added back.",
     "key": null
    },
    {
     "text": "Interest from a city bond",
     "n": 2000,
     "line": 3,
     "why": "It's on the books, but it isn't taxed.",
     "key": "reading-the-books:c5"
    },
    {
     "text": "Extra depreciation taken only on the tax return",
     "n": 8000,
     "line": 4,
     "why": "The return writes off machines faster than the books do.",
     "key": null
    },
    {
     "text": "Dividend paid to the owners",
     "n": 25000,
     "line": 5,
     "why": "It never lowered the book profit, so there's nothing to fix.",
     "key": "reading-the-books:c6"
    },
    {
     "text": "Toys sold all year",
     "n": 2000000,
     "line": 5,
     "why": "Sales are already inside the book profit.",
     "key": null
    }
   ],
   "ask": "I'll send the health coverage forms to the IRS online. What's the last day for the 2026 ones?",
   "draft": {
    "lines": [
     {
      "label": "Federal income tax",
      "text": "$63,000, added back",
      "file": "The books subtracted $63,000 of federal income tax.",
      "rule": "Federal income tax isn't deductible."
     },
     {
      "label": "City bond interest",
      "text": "$2,000, taken out",
      "file": "The books include $2,000 of interest from a city bond.",
      "rule": "Interest from a city bond isn't taxed."
     },
     {
      "label": "The Mayor's boat",
      "text": "A $60,000 loan to him",
      "file": "He bought it with company money. There's no note, no interest and no plan to pay it back.",
      "rule": "A real loan has a written note, fair interest and a plan to pay it back."
     },
     {
      "label": "Business meals",
      "text": "Half deducted",
      "file": "The company spent $8,000 on meals with customers.",
      "rule": "Half of a business meal can usually be deducted."
     },
     {
      "label": "Wood from the owner in Italy",
      "text": "Listed on Form 5472",
      "file": "She owns 30% of the company and sold it $40,000 of wood.",
      "rule": "Deals with a foreign owner of 25% or more get reported."
     }
    ],
    "repair": [
     "A $60,000 dividend to him",
     "A $60,000 business cost",
     "A $60,000 gift to charity"
    ],
    "bad": 2,
    "why": "Nothing about it looks like a real loan, so it's likely a dividend. He pays tax on it, and the company can't deduct it.",
    "key": "your-money-or-the-companys:c1"
   },
   "due": "business-credits-and-health-coverage:c4",
   "twist": {
    "title": "The Mayor has big plans",
    "who": "mayor",
    "says": "So nobody stole anything? Hmph! Well, I'm buying a second factory. Next year the company will own $11 million of things. Same paperwork, right?",
    "q": "What will change?",
    "picks": [
     "Schedule M-3 takes the place of M-1",
     "Nothing, it's still Schedule M-1",
     "It switches to Form 1065"
    ],
    "why": "At $10 million of assets, the longer Schedule M-3 explains the gap instead.",
    "key": "reading-the-books:c3"
   },
   "flow": {
    "carry": "The book profit",
    "n": 240000,
    "end": "Nobody stole a thing. The books and the return follow different rules, and these schedules show how they connect.",
    "first": "Schedule M-1",
    "last": "",
    "hops": [
     {
      "q": "Schedule M-1 turns the $240,000 into $300,000 of income on the return. Which form figures the 21% tax?",
      "a": "Form 1120",
      "wrong": [
       "Form 5472",
       "Schedule K-1"
      ],
      "why": "21% of $300,000 is $63,000, the same tax that's on the books.",
      "key": "the-corporations-own-tax-bill:c0",
      "n": 300000
     },
     {
      "q": "The company paid out $85,000, boat included. That leaves $155,000 of book profit. Which schedule adds it to kept profit?",
      "a": "Schedule M-2",
      "wrong": [
       "Schedule M-3",
       "Schedule E"
      ],
      "why": "$500,000 plus $155,000 makes $655,000 of kept profit.",
      "key": "reading-the-books:c1",
      "n": 155000
     },
     {
      "q": "The $655,000 of kept profit has to match one more schedule. Which one?",
      "a": "Schedule L",
      "wrong": [
       "Schedule B",
       "Schedule D"
      ],
      "why": "The balance sheet shows the same kept profit. Everything ties together.",
      "key": "reading-the-books:c2",
      "n": 655000
     }
    ]
   }
  },
  {
   "id": "trusts",
   "who": "mayor",
   "happy": "joy",
   "name": "June's two trusts",
   "kind": "Who pays a trust's tax",
   "start": "who-pays-the-trusts-tax",
   "says": "I just took over a trust for my sister June's kids. It can keep its money or pay it out, and this year it did both. June has another trust, too. She can cancel that one. What do we file?",
   "facts": [
    "Nobody can cancel the kids' trust. The Mayor doesn't have to pay anything out.",
    "In 2026, it paid the two grown kids $12,000 each.",
    "June also got a $150,000 gift from her uncle, a Canadian who lives in Canada."
   ],
   "form": "Form 1041",
   "url": "https://www.irs.gov/forms-pubs/about-form-1041",
   "total": "Income after costs",
   "sum": 40000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1041",
     "what": "A trust's return",
     "need": 1,
     "why": "The kids' trust pays tax on the money it keeps.",
     "key": "who-pays-the-trusts-tax:c0"
    },
    {
     "name": "Form 1041 K-1",
     "what": "Each kid's share",
     "need": 1,
     "why": "The two kids pay tax on what they were paid, so each one needs a K-1.",
     "key": "who-pays-the-trusts-tax:c1"
    },
    {
     "name": "Form 56",
     "what": "Who acts for the trust",
     "need": 1,
     "why": "The Mayor just took over, and the IRS needs to know.",
     "key": "kinds-of-trusts:c0"
    },
    {
     "name": "Form 3520",
     "what": "Big gifts from abroad",
     "need": 1,
     "why": "June got more than $100,000 from a foreign person.",
     "key": "kinds-of-trusts:c1"
    },
    {
     "name": "Form 1065",
     "what": "Partnership return",
     "need": 0,
     "why": "A trust isn't a partnership.",
     "key": "who-pays-the-trusts-tax:c0"
    },
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 0,
     "why": "A trust isn't a corporation. It has its own return.",
     "key": "who-pays-the-trusts-tax:c0"
    }
   ],
   "lines": [
    {
     "label": "Interest income",
     "sign": 1
    },
    {
     "label": "Dividends",
     "sign": 1
    },
    {
     "label": "Pay to the trustee",
     "sign": -1
    },
    {
     "label": "Pay to the tax preparer",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Interest from the kids' trust's bank account",
     "n": 10000,
     "line": 0,
     "why": "The bank paid it to the trust.",
     "key": null
    },
    {
     "text": "Interest from bonds in the kids' trust",
     "n": 12000,
     "line": 0,
     "why": "Bond interest is interest, too.",
     "key": null
    },
    {
     "text": "Dividends from stock in the kids' trust",
     "n": 20000,
     "line": 1,
     "why": "Payouts from stock go here.",
     "key": null
    },
    {
     "text": "The Mayor's fee for running the kids' trust",
     "n": 1500,
     "line": 2,
     "why": "The Mayor is the trustee, and this is his pay.",
     "key": null
    },
    {
     "text": "Fee for the trust's tax return",
     "n": 500,
     "line": 3,
     "why": "A trust can deduct what its own return costs.",
     "key": null
    },
    {
     "text": "Interest from the trust June can cancel",
     "n": 6000,
     "line": 4,
     "why": "June can take that trust back, so it goes on her own return.",
     "key": "kinds-of-trusts:c2"
    },
    {
     "text": "Stock June put into the kids' trust this year",
     "n": 100000,
     "line": 4,
     "why": "Property put into a trust isn't income to it.",
     "key": null
    }
   ],
   "ask": "I need more time, so I'll send Form 7004 by April 15. When is the trust's return due then?",
   "draft": {
    "lines": [
     {
      "label": "Income after costs",
      "text": "$40,000",
      "file": "The trust got $42,000 of interest and dividends. It paid $2,000 in fees.",
      "rule": "Fees for running a trust and for its tax return are deductible."
     },
     {
      "label": "Taken off for payouts",
      "text": "$24,000",
      "file": "The trust paid the two kids $12,000 each.",
      "rule": "A trust deducts what it pays out, up to its income for the year."
     },
     {
      "label": "Exemption",
      "text": "$300",
      "file": "The Mayor can choose to keep the money in the trust or pay it out.",
      "rule": "It's $300 if a trust must pay out all of its income, $100 for other trusts, and $600 for an estate."
     },
     {
      "label": "The trust June can cancel",
      "text": "On June's own return",
      "file": "It earned $6,000. June can take everything back whenever she likes.",
      "rule": "If you can cancel a trust, you pay the tax on its income."
     },
     {
      "label": "June's gift from her uncle",
      "text": "Form 3520, but not income",
      "file": "Her uncle gave her $150,000. He's a Canadian who lives in Canada.",
      "rule": "A gift isn't income, but a foreign gift over $100,000 has to be reported."
     }
    ],
    "repair": [
     "$100",
     "$600",
     "$0"
    ],
    "bad": 2,
    "why": "This trust can keep its income, so it gets $100. That leaves $15,900 for the trust to pay tax on.",
    "key": "who-pays-the-trusts-tax:c2"
   },
   "due": "who-pays-the-trusts-tax:c3",
   "twist": {
    "title": "Red has an offer",
    "who": "red",
    "says": "Mayor! Put your paycheck and your house in my special trust. Then deduct your groceries, and your tax disappears. It's only $5,000 to join!",
    "q": "What should the Mayor do?",
    "picks": [
     "Say no, because he'd still owe the tax",
     "Join, if the trust can't be canceled",
     "Join, and send in Form 1041"
    ],
    "why": "You can't hand the tax on your own pay to a trust, and groceries aren't a trust's cost. The IRS calls plans like this abusive.",
    "key": "kinds-of-trusts:c3"
   },
   "flow": {
    "carry": "The money the kids got",
    "n": 24000,
    "end": "The trust paid out $24,000, so the kids pay the tax on it. The trust pays the tax on what it kept.",
    "first": "Form 1041",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The trust paid out $24,000. Which form tells each kid their share?",
      "a": "Form 1041 K-1",
      "wrong": [
       "Form 56",
       "Form W-2"
      ],
      "why": "Each of the two kids gets a K-1 for $12,000.",
      "key": "who-pays-the-trusts-tax:c1",
      "n": 12000
     },
     {
      "q": "One kid's K-1 shows interest and dividends. Which schedule lists those?",
      "a": "Schedule B",
      "wrong": [
       "Schedule C",
       "Schedule SE"
      ],
      "why": "Income keeps its type. It's more than $1,500, so it goes on Schedule B.",
      "key": "who-pays-the-trusts-tax:c4",
      "n": 12000
     }
    ]
   }
  },
  {
   "id": "charity",
   "who": "teacher",
   "happy": "joy",
   "name": "The teacher's charity",
   "kind": "A nonprofit with a coffee shop",
   "start": "running-a-charity",
   "says": "My tutoring charity got its tax-free status back! This year we opened a coffee shop to raise money. It's open every day, with paid workers. I'll need more time, too. What do we file?",
   "facts": [
    "The charity took in $120,000 this year and owns $60,000 of things.",
    "It's a 501(c)(3) set up as a corporation. The IRS has already approved it.",
    "The shop sold $30,000 of coffee to the public. Tutoring is the charity's mission."
   ],
   "form": "Form 990-EZ",
   "url": "https://www.irs.gov/forms-pubs/about-form-990-ez",
   "total": "Left over for the year",
   "sum": 45000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 990-EZ",
     "what": "A charity's yearly report",
     "need": 1,
     "why": "It took in under $200,000 and owns less than $500,000 of things.",
     "key": "running-a-charity:c0"
    },
    {
     "name": "Form 990-T",
     "what": "Tax on a side business",
     "need": 1,
     "why": "The coffee shop has nothing to do with tutoring, so its profit is taxed.",
     "key": "running-a-charity:c1"
    },
    {
     "name": "Form 8868",
     "what": "More time for a charity",
     "need": 1,
     "why": "The teacher needs more time to file.",
     "key": "running-a-charity:c2"
    },
    {
     "name": "Form 941",
     "what": "Payroll, every 3 months",
     "need": 1,
     "why": "The charity has paid workers.",
     "key": "the-new-business-calendar:c0"
    },
    {
     "name": "Form 940",
     "what": "Unemployment tax",
     "need": 0,
     "why": "A 501(c)(3) charity doesn't pay federal unemployment tax.",
     "key": "running-a-charity:c4"
    },
    {
     "name": "Form 1023-EZ",
     "what": "Asking to be tax-exempt",
     "need": 0,
     "why": "The IRS has already approved this charity.",
     "key": "running-a-charity:c3"
    },
    {
     "name": "Form 990",
     "what": "The long yearly report",
     "need": 0,
     "why": "That's for bigger charities. This one can use the short form.",
     "key": "running-a-charity:c0"
    }
   ],
   "lines": [
    {
     "label": "Gifts and grants",
     "sign": 1
    },
    {
     "label": "Fees for tutoring",
     "sign": 1
    },
    {
     "label": "Shop sales",
     "sign": 1
    },
    {
     "label": "Cost of the goods sold",
     "sign": -1
    },
    {
     "label": "Pay to workers",
     "sign": -1
    },
    {
     "label": "Rent",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Gifts from families",
     "n": 50000,
     "line": 0,
     "why": "People gave it to help the charity.",
     "key": null
    },
    {
     "text": "A grant from the city library",
     "n": 30000,
     "line": 0,
     "why": "A grant goes with the gifts.",
     "key": null
    },
    {
     "text": "Fees some students paid for tutoring",
     "n": 10000,
     "line": 1,
     "why": "Tutoring is the charity's own work, so it has its own line.",
     "key": null
    },
    {
     "text": "Coffee sold to the public",
     "n": 30000,
     "line": 2,
     "why": "These are the shop's sales.",
     "key": null
    },
    {
     "text": "Coffee beans, milk and cups for the shop",
     "n": 8000,
     "line": 3,
     "why": "It's the cost of what the shop sold.",
     "key": null
    },
    {
     "text": "Pay for the paid tutors",
     "n": 45000,
     "line": 4,
     "why": "Their pay goes here.",
     "key": null
    },
    {
     "text": "Pay for the shop's workers",
     "n": 10000,
     "line": 4,
     "why": "They're workers, too.",
     "key": null
    },
    {
     "text": "Rent for the building",
     "n": 12000,
     "line": 5,
     "why": "Rent has its own line.",
     "key": null
    },
    {
     "text": "Free hours from volunteer tutors, worth $15,000",
     "n": 15000,
     "line": 6,
     "why": "Donated time is a big help, but it isn't counted on the form.",
     "key": null
    },
    {
     "text": "Money moved from savings to checking",
     "n": 5000,
     "line": 6,
     "why": "It was already the charity's money.",
     "key": null
    }
   ],
   "ask": "Our year ends December 31, and May 15 is a Saturday. If I don't ask for more time, when is the form due?",
   "draft": {
    "lines": [
     {
      "label": "Yearly report",
      "text": "Form 990-EZ",
      "file": "It took in $120,000 and owns $60,000 of things.",
      "rule": "The short form works under $200,000 a year, with under $500,000 of assets."
     },
     {
      "label": "Volunteers' time",
      "text": "$0",
      "file": "Volunteers gave free hours worth $15,000.",
      "rule": "Donated time isn't counted as a gift on this form."
     },
     {
      "label": "The shop's profit",
      "text": "$9,000",
      "file": "Sales were $30,000. Coffee cost $8,000, its workers $10,000, and its share of the rent $3,000.",
      "rule": "A side business can deduct its own costs."
     },
     {
      "label": "Shop profit that's taxed",
      "text": "$0",
      "file": "All of the shop's $9,000 of profit went to pay for tutoring.",
      "rule": "What counts is the work, not where the profit goes. $1,000 comes off before the tax."
     },
     {
      "label": "Unemployment tax",
      "text": "$0",
      "file": "The charity is a 501(c)(3) with paid workers.",
      "rule": "These charities don't pay federal unemployment tax."
     }
    ],
    "repair": [
     "$8,000",
     "$30,000",
     "$1,000"
    ],
    "bad": 3,
    "why": "Selling coffee isn't tutoring, even if the money helps. $9,000 minus $1,000 leaves $8,000 to tax on Form 990-T.",
    "key": "running-a-charity:c5"
   },
   "due": "running-a-charity:c7",
   "twist": {
    "title": "The Mayor stops by",
    "who": "mayor",
    "says": "I'm running for mayor again! Hang my campaign sign in your coffee shop window, and I'll give the charity $10,000.",
    "q": "What should the teacher say?",
    "picks": [
     "No, a charity can't help a candidate",
     "Yes, if it goes on Form 990-T",
     "Yes, because it's only one sign"
    ],
    "why": "A 501(c)(3) can't take part in a campaign at all. Even one sign could cost it the status it just got back.",
    "key": "running-a-charity:c6"
   },
   "flow": {
    "carry": "The workers' pay",
    "n": 55000,
    "end": "Charities get a break on their own income, but their workers pay tax on wages like everyone else.",
    "first": "Form 990-EZ",
    "last": "Form 1040",
    "hops": [
     {
      "q": "Form 990-EZ shows $55,000 of pay. Which form reports that pay every three months?",
      "a": "Form 941",
      "wrong": [
       "Form 940",
       "Form 990-T"
      ],
      "why": "A charity holds back tax from pay, like any other employer.",
      "key": "the-new-business-calendar:c0",
      "n": 55000
     },
     {
      "q": "The year is over. Which form tells each worker what they earned?",
      "a": "Form W-2",
      "wrong": [
       "Form 8868",
       "Schedule K-1"
      ],
      "why": "Each worker gets a W-2 by January 31. Together they add up to $55,000.",
      "key": "the-new-business-calendar:c2",
      "n": 55000
     }
    ]
   }
  },
  {
   "id": "plan",
   "who": "jax",
   "happy": "joy",
   "name": "Jax's retirement plan",
   "kind": "A SEP, done fairly",
   "start": "retirement-plans-at-work",
   "says": "My lawn company is an S corporation, and I set up a retirement plan called a SEP for 2026. We put in 10% of my pay. I also put $8,500 in my own IRA. What do we need?",
   "facts": [
    "Jax was paid $60,000. His two workers were paid $40,000 each.",
    "Both workers are 30 and have been there for four years.",
    "At Jax's age, the IRA limit is $7,500. He's leaving the extra money in.",
    "Nobody borrowed from the plan. It covers workers, not just Jax."
   ],
   "form": "Form 1120-S",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120-s",
   "total": "Profit for the year",
   "sum": 86000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Form 1120-S",
     "what": "S corporation return",
     "need": 1,
     "why": "The company deducts what it put in the plan.",
     "key": "owning-an-s-corporation:c0"
    },
    {
     "name": "Form 5305-SEP",
     "what": "Sets up a simple SEP",
     "need": 1,
     "why": "Jax fills it out and keeps it. It doesn't go to the IRS.",
     "key": "retirement-plans-at-work:c0"
    },
    {
     "name": "Form 5329",
     "what": "Extra tax on an IRA",
     "need": 1,
     "why": "Jax left too much money in his own IRA.",
     "key": "retirement-plans-at-work:c1"
    },
    {
     "name": "Form 5330",
     "what": "Extra taxes on work plans",
     "need": 0,
     "why": "Nobody borrowed from the plan or broke its rules.",
     "key": "retirement-plans-at-work:c2"
    },
    {
     "name": "Form 5500-EZ",
     "what": "Report for a one-owner plan",
     "need": 0,
     "why": "This plan covers workers, and a SEP usually has no yearly report.",
     "key": "retirement-plans-at-work:c3"
    },
    {
     "name": "Form 1120",
     "what": "Regular corporation return",
     "need": 0,
     "why": "Jax's company is an S corporation.",
     "key": "owning-an-s-corporation:c0"
    }
   ],
   "lines": [
    {
     "label": "Sales",
     "sign": 1
    },
    {
     "label": "Pay to Jax",
     "sign": -1
    },
    {
     "label": "Pay to workers",
     "sign": -1
    },
    {
     "label": "Retirement plan",
     "sign": -1
    },
    {
     "label": "Other costs",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Money from lawn customers",
     "n": 260000,
     "line": 0,
     "why": "Money from customers is sales.",
     "key": null
    },
    {
     "text": "Jax's own paychecks",
     "n": 60000,
     "line": 1,
     "why": "He works there, so he's paid like a worker. Owners have their own line.",
     "key": null
    },
    {
     "text": "Paychecks for the two workers",
     "n": 80000,
     "line": 2,
     "why": "That's $40,000 each.",
     "key": null
    },
    {
     "text": "SEP money for Jax, 10% of his pay",
     "n": 6000,
     "line": 3,
     "why": "The company put it in, so the company deducts it.",
     "key": null
    },
    {
     "text": "SEP money for the two workers, 10% of their pay",
     "n": 8000,
     "line": 3,
     "why": "It's the same percent as Jax, so the plan is fair.",
     "key": "retirement-plans-at-work:c4"
    },
    {
     "text": "Gas, repairs and payroll taxes",
     "n": 20000,
     "line": 4,
     "why": "These are the company's other costs.",
     "key": null
    },
    {
     "text": "Jax's own IRA money",
     "n": 8500,
     "line": 5,
     "why": "He paid it himself, so it isn't the company's cost.",
     "key": null
    },
    {
     "text": "A new bank loan",
     "n": 15000,
     "line": 5,
     "why": "Borrowed money isn't income.",
     "key": null
    }
   ],
   "ask": "We'll file the company's return on time, with no extra time. What's the last day to put in SEP money for 2026?",
   "draft": {
    "lines": [
     {
      "label": "Each worker's share",
      "text": "$4,000",
      "file": "Each worker was paid $40,000. Jax's share was 10% of his pay.",
      "rule": "A SEP uses the same percent for everyone who qualifies."
     },
     {
      "label": "The company's deduction",
      "text": "$14,000",
      "file": "It put in $6,000 for Jax and $4,000 for each of two workers.",
      "rule": "The company deducts what it puts in for its workers."
     },
     {
      "label": "The form that set up the plan",
      "text": "Kept with Jax's papers",
      "file": "Jax filled out Form 5305-SEP and gave the workers copies.",
      "rule": "This form doesn't go to the IRS."
     },
     {
      "label": "Tax on the extra IRA money",
      "text": "$510",
      "file": "Jax put in $8,500. His limit was $7,500, and he left the extra in.",
      "rule": "The tax is 6% of only the part over the limit, each year it stays in."
     }
    ],
    "repair": [
     "$60",
     "$100",
     "$450"
    ],
    "bad": 3,
    "why": "Only $1,000 was over the limit, and 6% of $1,000 is $60. He'll owe it again next year if he leaves it in.",
    "key": "retirement-plans-at-work:c5"
   },
   "due": "retirement-plans-at-work:c7",
   "twist": {
    "title": "The new worker asks",
    "who": "kai",
    "says": "I started mowing for Jax last month. I heard everyone gets 10% in the plan. Do I get it this year, too?",
    "q": "Jax's plan uses the usual SEP limits. What's the answer?",
    "picks": [
     "Not yet, because Kai is too new",
     "Yes, everyone gets it from day one",
     "Yes, but Kai gets only 3%"
    ],
    "why": "The usual limits are age 21, work in 3 of the last 5 years, and $800 of pay in 2026. A SEP can be kinder than that, but it doesn't have to be.",
    "key": "retirement-plans-at-work:c6"
   },
   "flow": {
    "carry": "The plan money and the profit",
    "n": 14000,
    "end": "The plan lowered the company's profit by $14,000. Jax pays tax on the rest, on his own return.",
    "first": "Form 5305-SEP",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The plan put in $14,000. Which form deducts it?",
      "a": "Form 1120-S",
      "wrong": [
       "Form 5329",
       "Form 5500-EZ"
      ],
      "why": "The company paid it, so it goes on the company's return.",
      "key": "owning-an-s-corporation:c0",
      "n": 14000
     },
     {
      "q": "After every cost, the company made $86,000. Which form carries that to Jax?",
      "a": "Schedule K-1",
      "wrong": [
       "Form 5305-SEP",
       "Form W-2"
      ],
      "why": "An S corporation's profit goes to its owners on a K-1.",
      "key": "taxed-on-money-you-never-got:c5",
      "n": 86000
     },
     {
      "q": "Where does the $86,000 go on Jax's own return?",
      "a": "Schedule E",
      "wrong": [
       "Schedule SE",
       "Schedule C"
      ],
      "why": "A share of an S corporation's profit goes on Schedule E.",
      "key": "owning-an-s-corporation:c8",
      "n": 86000
     }
    ]
   }
  },
  {
   "id": "farm",
   "who": "dad",
   "happy": "joy",
   "name": "Dad's farm",
   "kind": "Cows, corn and a drought",
   "start": "a-farmers-income",
   "says": "I grow corn and raise calves, with two farm hands. A drought made me sell extra calves, and hail hit the corn. A neighbor farms my back field and pays me in corn. What do I file?",
   "facts": [
    "Dad farms alone as the owner, and uses the cash method. It's his main business.",
    "He usually sells 20 calves a year. This year he sold 50, for $1,000 each.",
    "It's an official disaster area. Dad chose to wait on the extra calves.",
    "He sells all of his corn in the year he picks it. The last three years were poor."
   ],
   "form": "Schedule F",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-f-form-1040",
   "total": "Farm profit",
   "sum": 52000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule F",
     "what": "A farm's income and costs",
     "need": 1,
     "why": "Dad runs the farm himself, and this is its main form.",
     "key": "a-farmers-income:c0"
    },
    {
     "name": "Form 943",
     "what": "Payroll for farm workers",
     "need": 1,
     "why": "Dad has two farm hands.",
     "key": "a-farmers-tax-bill:c0"
    },
    {
     "name": "Form 4835",
     "what": "Rent paid in crops",
     "need": 1,
     "why": "The neighbor pays in corn, and Dad doesn't help on that field.",
     "key": "a-farmers-tax-bill:c1"
    },
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 1,
     "why": "Dad also sold an old milk cow. She was kept for milk, not raised to sell.",
     "key": "a-farmers-income:c1"
    },
    {
     "name": "Schedule J",
     "what": "Spreads a good farm year",
     "need": 1,
     "why": "This year was good and the last three were poor, so it can lower his tax.",
     "key": "a-farmers-tax-bill:c2"
    },
    {
     "name": "Form 941",
     "what": "Payroll, every 3 months",
     "need": 0,
     "why": "Farm workers go on Form 943, once a year.",
     "key": "a-farmers-tax-bill:c0"
    },
    {
     "name": "Form 1062",
     "what": "Farmland sold to a farmer",
     "need": 0,
     "why": "Dad didn't sell any land.",
     "key": "a-farmers-tax-bill:c3"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "Farms have their own schedule.",
     "key": "a-farmers-income:c0"
    }
   ],
   "lines": [
    {
     "label": "Animals and crops he raised",
     "sign": 1
    },
    {
     "label": "Farm payments from the government",
     "sign": 1
    },
    {
     "label": "Crop insurance",
     "sign": 1
    },
    {
     "label": "Feed",
     "sign": -1
    },
    {
     "label": "Pay to farm workers",
     "sign": -1
    },
    {
     "label": "Gas and fuel",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "The 20 calves he'd sell in a normal year",
     "n": 20000,
     "line": 0,
     "why": "He raised them to sell, so they go here now.",
     "key": null
    },
    {
     "text": "Corn he sold",
     "n": 50000,
     "line": 0,
     "why": "He raised the corn, too.",
     "key": null
    },
    {
     "text": "A government check for his crops",
     "n": 8000,
     "line": 1,
     "why": "Most farm payments are income, and they have their own line.",
     "key": null
    },
    {
     "text": "The insurance check for the hail",
     "n": 12000,
     "line": 2,
     "why": "He sells his corn in the year he picks it, so the check can't wait.",
     "key": "a-farmers-income:c3"
    },
    {
     "text": "Hay and grain for the animals",
     "n": 15000,
     "line": 3,
     "why": "The animals eat it, so it's feed.",
     "key": null
    },
    {
     "text": "Pay for the two farm hands",
     "n": 18000,
     "line": 4,
     "why": "It's what he paid his workers.",
     "key": null
    },
    {
     "text": "Gas for the tractor",
     "n": 5000,
     "line": 5,
     "why": "Fuel has its own line.",
     "key": null
    },
    {
     "text": "The 30 extra calves he sold in the drought",
     "n": 30000,
     "line": 6,
     "why": "He chose to wait, so they're next year's income.",
     "key": "a-farmers-income:c2"
    },
    {
     "text": "The neighbor's rent, paid in corn",
     "n": 6000,
     "line": 6,
     "why": "Dad doesn't help on that field, so it goes on Form 4835.",
     "key": "a-farmers-tax-bill:c1"
    },
    {
     "text": "The old milk cow",
     "n": 1000,
     "line": 6,
     "why": "She was business property, so she goes on Form 4797.",
     "key": "a-farmers-income:c1"
    }
   ],
   "ask": "Most of my income is from the farm, so I only make one estimated tax payment. When is it due for 2026?",
   "draft": {
    "lines": [
     {
      "label": "Farm profit",
      "text": "$52,000",
      "file": "Income was $90,000 and costs were $38,000.",
      "rule": "Schedule F is what the farm took in, minus what it cost to run."
     },
     {
      "label": "The 30 extra calves",
      "text": "$30,000, next year",
      "file": "He sold 50 calves. In a normal year he sells 20. It's an official disaster area.",
      "rule": "Extra animals sold because of the weather can wait one year."
     },
     {
      "label": "The neighbor's corn",
      "text": "Form 4835",
      "file": "The neighbor does all the work and gives Dad part of the crop.",
      "rule": "Crop rent has no self-employment tax if the owner doesn't help."
     },
     {
      "label": "Schedule J, for each earlier year",
      "text": "$30,000",
      "file": "Dad chose to spread $30,000 of this year's farm income.",
      "rule": "One third goes to each of the three years before, just to figure the tax."
     },
     {
      "label": "The hail check",
      "text": "$12,000, this year",
      "file": "He got the check this year. He always sells his corn the year he picks it.",
      "rule": "It can wait only if most of that crop would usually be sold in a later year."
     }
    ],
    "repair": [
     "$10,000",
     "$15,000",
     "$7,500"
    ],
    "bad": 3,
    "why": "$30,000 split three ways is $10,000 for each year. The old returns stay the same. Only this year's tax changes.",
    "key": "a-farmers-tax-bill:c4"
   },
   "due": "a-farmers-tax-bill:c6",
   "twist": {
    "title": "Tess wants a job",
    "who": "tess",
    "says": "I'm 13, and I want to feed the cows next summer. If you pay me $3,000, do I have to pay Social Security tax?",
    "q": "What should Dad tell Tess?",
    "picks": [
     "No, she's his child and under 18",
     "Yes, like the farm hands",
     "Yes, but only half of it"
    ],
    "why": "Dad owns the farm alone. Pay to his own child under 18 is free of that tax, as long as it's fair pay for real work.",
    "key": "a-farmers-tax-bill:c5"
   },
   "flow": {
    "carry": "The farm's profit",
    "n": 52000,
    "end": "Dad pays both kinds of tax on his farm profit. Schedule J can lower only the income tax.",
    "first": "Schedule F",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The farm made $52,000. Which schedule figures Dad's Social Security and Medicare tax?",
      "a": "Schedule SE",
      "wrong": [
       "Form 943",
       "Form 4835"
      ],
      "why": "Dad works for himself. Form 943 is only for his workers.",
      "key": "a-farmers-tax-bill:c7",
      "n": 52000
     },
     {
      "q": "Now his income tax. Which schedule can spread $30,000 over three poor years?",
      "a": "Schedule J",
      "wrong": [
       "Schedule F",
       "Form 1062"
      ],
      "why": "The poor years had lower rates, so the tax can come out lower.",
      "key": "a-farmers-tax-bill:c2",
      "n": 30000
     }
    ]
   }
  },
  {
   "id": "rentals",
   "who": "principal",
   "happy": "nod",
   "name": "The principal's rentals",
   "kind": "Rent, repairs and a stuck loss",
   "start": "landlords-and-stuck-losses",
   "says": "My spouse and I rent out a duplex, and it lost money. We also own half of a partnership that rents out a shop. We make $300,000 a year. Can we deduct our losses?",
   "facts": [
    "They bought the duplex a few years ago. Two families live there all year.",
    "The principal spent 300 hours on it, and 2,000 hours running schools.",
    "The principal's spouse is a doctor, and helps very little.",
    "They have no other rentals, and no passive income."
   ],
   "form": "Schedule E",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-e-form-1040",
   "total": "Profit or loss",
   "sum": -18000,
   "off": "None of these lines",
   "forms": [
    {
     "name": "Schedule E",
     "what": "Rent and rental costs",
     "need": 1,
     "why": "The couple owns the duplex, so it goes on their own return.",
     "key": "landlords-and-stuck-losses:c0"
    },
    {
     "name": "Form 8582",
     "what": "Passive losses",
     "need": 1,
     "why": "Rental losses are usually passive, and this form shows what has to wait.",
     "key": "when-a-business-loses-money:c1"
    },
    {
     "name": "Form 8825",
     "what": "A partnership's rentals",
     "need": 1,
     "why": "The partnership owns the shop, so it lists the rent and costs here.",
     "key": "landlords-and-stuck-losses:c1"
    },
    {
     "name": "Form 1065",
     "what": "Partnership return",
     "need": 1,
     "why": "Form 8825 has to go in with the partnership's return.",
     "key": "the-partnership-return:c0"
    },
    {
     "name": "Schedule C",
     "what": "One-owner business",
     "need": 0,
     "why": "Normal rent goes on Schedule E. They don't run it like a hotel.",
     "key": "landlords-and-stuck-losses:c0"
    },
    {
     "name": "Form 4797",
     "what": "Sale of business property",
     "need": 0,
     "why": "They didn't sell anything.",
     "key": "selling-trading-or-losing-property:c0"
    },
    {
     "name": "Form 4562",
     "what": "Write-offs",
     "need": 0,
     "why": "Nothing new was bought this year, so the duplex's write-off goes right on Schedule E.",
     "key": "writing-off-big-purchases:c0"
    }
   ],
   "lines": [
    {
     "label": "Rent",
     "sign": 1
    },
    {
     "label": "Mortgage interest",
     "sign": -1
    },
    {
     "label": "Property tax and insurance",
     "sign": -1
    },
    {
     "label": "Repairs",
     "sign": -1
    },
    {
     "label": "Depreciation",
     "sign": -1
    }
   ],
   "papers": [
    {
     "text": "Rent from the two families for 2026",
     "n": 24000,
     "line": 0,
     "why": "It's this year's rent.",
     "key": null
    },
    {
     "text": "January 2027 rent, paid in December 2026",
     "n": 1000,
     "line": 0,
     "why": "Rent paid early counts in the year you get it.",
     "key": null
    },
    {
     "text": "Part of a deposit they kept for a broken window",
     "n": 500,
     "line": 0,
     "why": "A deposit you keep turns into income.",
     "key": "the-vacation-cabin:c0"
    },
    {
     "text": "Interest on the duplex loan",
     "n": 20000,
     "line": 1,
     "why": "Interest on the loan is a rental cost.",
     "key": null
    },
    {
     "text": "Property tax and insurance on the duplex",
     "n": 8000,
     "line": 2,
     "why": "These have their own lines on the real form.",
     "key": null
    },
    {
     "text": "Fixing the window and painting a bedroom",
     "n": 1500,
     "line": 3,
     "why": "Repairs keep a place working, so they count now.",
     "key": null
    },
    {
     "text": "This year's write-off for the building",
     "n": 14000,
     "line": 4,
     "why": "The building cost $385,000, and homes take 27.5 years.",
     "key": null
    },
    {
     "text": "Paying back part of the loan itself",
     "n": 9000,
     "line": 5,
     "why": "That lowers what they owe. It isn't a cost.",
     "key": "landlords-and-stuck-losses:c3"
    },
    {
     "text": "A deposit they plan to give back",
     "n": 2000,
     "line": 5,
     "why": "It isn't income unless they keep it.",
     "key": "the-vacation-cabin:c0"
    }
   ],
   "ask": "When does the partnership have to send its return, with the shop's form attached?",
   "draft": {
    "lines": [
     {
      "label": "Rent for the year",
      "text": "$25,500",
      "file": "They got $24,000 for 2026, $1,000 paid early for January, and kept $500 of a deposit.",
      "rule": "Rent counts when you get it. A deposit counts only if you keep it."
     },
     {
      "label": "Write-off for the building",
      "text": "$14,000",
      "file": "The building cost $385,000, not counting the land. All of the rent is from homes.",
      "rule": "A building with 80% or more of its rent from homes is written off over 27.5 years."
     },
     {
      "label": "Real estate professional?",
      "text": "No",
      "file": "The principal spent 300 hours on rentals and 2,000 hours on schools.",
      "rule": "It takes over 750 hours, and more than half of all your work."
     },
     {
      "label": "Duplex loss they can use now",
      "text": "$18,000",
      "file": "The duplex lost $18,000. They make $300,000 and have no passive income.",
      "rule": "The $25,000 allowance shrinks above $100,000 of income, and it's gone at $150,000."
     }
    ],
    "repair": [
     "$0 now, and $18,000 waits",
     "$9,000 now, and $9,000 waits",
     "$0 now, and it's lost for good"
    ],
    "bad": 3,
    "why": "They make too much for the allowance. The $18,000 waits for passive income, or until they sell the duplex to a stranger.",
    "key": "landlords-and-stuck-losses:c2"
   },
   "due": "landlords-and-stuck-losses:c4",
   "twist": {
    "title": "Grandma has a cabin",
    "who": "grandma",
    "says": "I stayed in my cabin for 20 days and rented it out for 80. I got $10,000 of rent, and the rental share of my costs was $12,000. How much can I deduct?",
    "q": "Her cabin counts as a home. What's the answer?",
    "picks": [
     "$10,000 now, and $2,000 waits",
     "All $12,000 now",
     "Nothing, because she stayed there"
    ],
    "why": "She used it more than 14 days, so it's a home. Then the deduction usually stops at the rent, and the rest carries to next year.",
    "key": "the-vacation-cabin:c1"
   },
   "flow": {
    "carry": "The shop's loss",
    "n": 8000,
    "end": "None of the shop's loss lowers their tax this year. The $4,000 waits on Form 8582, right next to the duplex's $18,000.",
    "first": "Form 8825",
    "last": "Form 1040",
    "hops": [
     {
      "q": "The shop lost $8,000. Form 8825 goes in with which return?",
      "a": "Form 1065",
      "wrong": [
       "Form 1040",
       "Schedule C"
      ],
      "why": "The partnership owns the shop, so it goes with the partnership's return.",
      "key": "landlords-and-stuck-losses:c1",
      "n": 8000
     },
     {
      "q": "The couple owns half. Which form shows their $4,000?",
      "a": "Schedule K-1",
      "wrong": [
       "Form 8582",
       "Form 4797"
      ],
      "why": "A partnership passes each owner's share out on a K-1.",
      "key": "taxed-on-money-you-never-got:c5",
      "n": 4000
     },
     {
      "q": "Rental losses are usually passive. Which form checks how much counts now?",
      "a": "Form 8582",
      "wrong": [
       "Form 8825",
       "Form 4562"
      ],
      "why": "They have no passive income and make too much for the allowance. So it all waits.",
      "key": "when-a-business-loses-money:c1",
      "n": 0
     }
    ]
   }
  }
 ],
 "forms": [
  {
   "name": "Form SS-4",
   "title": "Application for an EIN",
   "who": "A new business that needs its own tax number",
   "when": "Before the first return or payday",
   "put": "The owner's name and what kind of business it is",
   "next": "The number goes on every form after this",
   "url": "https://www.irs.gov/forms-pubs/about-form-ss-4",
   "pages": [
    "form-ss-4"
   ],
   "note": "December 2026 version"
  },
  {
   "name": "Form W-4",
   "title": "Employee's Withholding Certificate",
   "who": "Each new worker, who gives it to the boss",
   "when": "Before the first payday",
   "put": "The worker's family and other income",
   "next": "The boss keeps it and uses it to hold back tax",
   "url": "https://www.irs.gov/forms-pubs/about-form-w-4",
   "pages": [
    "form-w-4"
   ],
   "note": "2027 version"
  },
  {
   "name": "Form 8832",
   "title": "Entity Classification Election",
   "who": "A business that wants a different tax type, like an LLC that wants to be a corporation",
   "when": "From 12 months before it starts to 75 days after",
   "put": "The new tax type and its start date",
   "next": "It decides which return the business files",
   "url": "https://www.irs.gov/forms-pubs/about-form-8832",
   "pages": [
    "form-8832"
   ],
   "note": "December 2013 version, still in use"
  },
  {
   "name": "Form 2553",
   "title": "Election by a Small Business Corporation",
   "who": "A company that wants to be an S corporation",
   "when": "By March 15 of the first year, or any time the year before",
   "put": "Every owner's signature",
   "next": "Once it's accepted, the company files Form 1120-S",
   "url": "https://www.irs.gov/forms-pubs/about-form-2553",
   "pages": [
    "form-2553"
   ],
   "note": "December 2017 version, still in use"
  },
  {
   "name": "Form 1128",
   "title": "Application to Change a Tax Year",
   "who": "A business that wants a different tax year",
   "when": "By the due date of the return for the new year's first period",
   "put": "The old year-end and the new one",
   "next": "It moves the due date of the return",
   "url": "https://www.irs.gov/forms-pubs/about-form-1128",
   "pages": [
    "form-1128"
   ],
   "note": "October 2014 version, still in use"
  },
  {
   "name": "Form 7004",
   "title": "Extension of Time To File",
   "who": "A partnership or a corporation that needs more time",
   "when": "By the return's normal due date",
   "put": "The return it's for, and the tax it expects to owe",
   "next": "Six more months to file, but no more time to pay",
   "url": "https://www.irs.gov/forms-pubs/about-form-7004",
   "pages": [
    "form-7004"
   ],
   "note": "December 2025 version"
  },
  {
   "name": "Schedule C",
   "title": "Profit or Loss From Business",
   "who": "A person who owns a business alone",
   "when": "April 15, with Form 1040",
   "put": "Sales and business costs",
   "next": "The profit goes to Form 1040 and Schedule SE",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040",
   "pages": [
    "schedule-c"
   ],
   "note": "2026 version"
  },
  {
   "name": "Form 1065",
   "title": "Return of Partnership Income",
   "who": "A partnership",
   "when": "March 15",
   "put": "Sales, costs and payments to partners",
   "next": "Each partner's share goes on a Schedule K-1",
   "url": "https://www.irs.gov/forms-pubs/about-form-1065",
   "pages": [
    "form-1065"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule K-1",
   "title": "Owner's Share of Income",
   "who": "A partnership or an S corporation, one for each owner",
   "when": "March 15, with the business's return",
   "put": "The owner's share of profit, gifts, interest and more",
   "next": "Business profit goes to the owner's Schedule E",
   "url": "https://www.irs.gov/forms-pubs/about-form-1065",
   "pages": [
    "schedule-k-1"
   ],
   "note": "2026 version for partnerships. The S corporation one looks much the same"
  },
  {
   "name": "Form 8308",
   "title": "Sale of a Partnership Interest",
   "who": "A partnership, when a partner sells a share with hot assets inside",
   "when": "With Form 1065",
   "put": "Who sold, who bought, and the date",
   "next": "The seller uses it to split the gain",
   "url": "https://www.irs.gov/forms-pubs/about-form-8308",
   "pages": [
    "form-8308"
   ],
   "note": "October 2024 version"
  },
  {
   "name": "Form 1120-S",
   "title": "Return for an S Corporation",
   "who": "An S corporation",
   "when": "March 15",
   "put": "Sales, costs and pay to owners who work there",
   "next": "Each owner's share goes on a Schedule K-1",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120-s",
   "pages": [
    "form-1120-s"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 7203",
   "title": "S Corporation Shareholder Basis",
   "who": "An S corporation owner who has a loss, takes a payout, sells stock, or has a loan paid back",
   "when": "With the owner's own return",
   "put": "Starting basis, profit, payouts and losses",
   "next": "It shows which losses count and which payouts are taxed",
   "url": "https://www.irs.gov/forms-pubs/about-form-7203",
   "pages": [
    "form-7203"
   ],
   "note": "December 2022 version, page 1"
  },
  {
   "name": "Form 1120",
   "title": "Corporation Income Tax Return",
   "who": "A regular corporation",
   "when": "April 15",
   "put": "Sales, dividends it got, costs and gifts",
   "next": "The company pays the tax itself, at 21%",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "pages": [
    "form-1120"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 1099-DIV",
   "title": "Dividends and Distributions",
   "who": "A corporation that paid an owner $10 or more in dividends",
   "when": "To the owner by January 31",
   "put": "The dividends it paid",
   "next": "The owner lists them on Schedule B or Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-div",
   "pages": [
    "form-1099-div"
   ],
   "note": "January 2024 version, the owner's copy"
  },
  {
   "name": "Form 1099-NEC",
   "title": "Nonemployee Compensation",
   "who": "A business that paid a contractor $2,000 or more in 2026",
   "when": "January 31",
   "put": "What the contractor was paid",
   "next": "The contractor puts it on Schedule C",
   "url": "https://www.irs.gov/forms-pubs/about-form-1099-nec",
   "pages": [
    "form-1099-nec"
   ],
   "note": "December 2026 version, the contractor's copy"
  },
  {
   "name": "Form 941",
   "title": "Employer's Quarterly Tax Return",
   "who": "A business with workers",
   "when": "Every three months, by the end of the next month",
   "put": "Pay, tax held back, and Social Security and Medicare",
   "next": "The year's totals should match the W-2s",
   "url": "https://www.irs.gov/forms-pubs/about-form-941",
   "pages": [
    "form-941"
   ],
   "note": "March 2026 version, page 1"
  },
  {
   "name": "Form W-2",
   "title": "Wage and Tax Statement",
   "who": "A business, one for each worker",
   "when": "January 31",
   "put": "The year's pay and the tax held back",
   "next": "The worker puts it on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-w-2",
   "pages": [
    "form-w-2"
   ],
   "note": "2027 version, the worker's copy"
  },
  {
   "name": "Schedule E",
   "title": "Supplemental Income and Loss",
   "who": "A person with rent, or a K-1 with business profit",
   "when": "April 15, with Form 1040",
   "put": "Rent, and shares of partnership or S corporation profit",
   "next": "The total goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-e-form-1040",
   "pages": [
    "schedule-e",
    "schedule-e-2"
   ],
   "note": "2026 version. K-1 profit goes on page 2, in Part II"
  },
  {
   "name": "Schedule SE",
   "title": "Self-Employment Tax",
   "who": "A person who works for themselves, like a general partner",
   "when": "April 15, with Form 1040",
   "put": "Profit from work",
   "next": "The tax is added on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-se-form-1040",
   "pages": [
    "schedule-se"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule B",
   "title": "Interest and Ordinary Dividends",
   "who": "A person with more than $1,500 of interest or dividends",
   "when": "April 15, with Form 1040",
   "put": "Each bank and company that paid",
   "next": "The totals go to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-b-form-1040",
   "pages": [
    "schedule-b"
   ],
   "note": "2026 version"
  },
  {
   "name": "Schedule D",
   "title": "Capital Gains and Losses",
   "who": "A person who sold investments, or got a payout bigger than their basis",
   "when": "April 15, with Form 1040",
   "put": "Gains and losses, usually from Form 8949",
   "next": "The gain or loss goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-d-form-1040",
   "pages": [
    "schedule-d"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 8300",
   "title": "Report of Big Cash Payments",
   "who": "A business that got more than $10,000 in cash from one buyer",
   "when": "Within 15 days of getting the cash",
   "put": "Who paid, how much, and what for",
   "next": "The buyer gets a notice by January 31",
   "url": "https://www.irs.gov/forms-pubs/about-form-8300",
   "pages": [
    "form-8300"
   ],
   "note": "December 2023 version, page 1"
  },
  {
   "name": "Form 982",
   "title": "Canceled Debt Left Out of Income",
   "who": "A person or business that leaves canceled debt out of income",
   "when": "With the tax return",
   "put": "Why the debt isn't taxed, and how much",
   "next": "It shrinks other tax breaks, like loss carryovers or basis",
   "url": "https://www.irs.gov/forms-pubs/about-form-982",
   "pages": [
    "form-982"
   ],
   "note": "March 2018 version, still in use"
  },
  {
   "name": "Form 1125-A",
   "title": "Cost of Goods Sold",
   "who": "A corporation or partnership that sells goods",
   "when": "With the business's return",
   "put": "Goods on hand, goods bought, and goods left at year-end",
   "next": "The total goes on the business's return",
   "url": "https://www.irs.gov/forms-pubs/about-form-1125-a",
   "pages": [
    "form-1125-a"
   ],
   "note": "November 2024 version"
  },
  {
   "name": "Form 3115",
   "title": "Change in Accounting Method",
   "who": "A business that changes how it counts income or costs",
   "when": "Usually with the return for the year of the change",
   "put": "The old method, the new one, and the catch-up amount",
   "next": "The catch-up amount goes on the return",
   "url": "https://www.irs.gov/forms-pubs/about-form-3115",
   "pages": [
    "form-3115"
   ],
   "note": "December 2022 version, page 1"
  },
  {
   "name": "Form SS-8",
   "title": "Is This Worker an Employee?",
   "who": "A worker or a business that isn't sure",
   "when": "Any time, but an answer can take months",
   "put": "Who controls the work, the tools and the pay",
   "next": "The IRS answers with a letter",
   "url": "https://www.irs.gov/forms-pubs/about-form-ss-8",
   "pages": [
    "form-ss-8"
   ],
   "note": "December 2023 version, page 1"
  },
  {
   "name": "Form 940",
   "title": "Federal Unemployment Tax Return",
   "who": "A business with employees",
   "when": "January 31",
   "put": "The first $7,000 of each worker's pay",
   "next": "Only the employer pays this tax",
   "url": "https://www.irs.gov/forms-pubs/about-form-940",
   "pages": [
    "form-940"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 944",
   "title": "Employer's Annual Tax Return",
   "who": "A tiny employer the IRS has told to use it",
   "when": "January 31",
   "put": "A whole year of pay and payroll tax",
   "next": "It takes the place of four Forms 941",
   "url": "https://www.irs.gov/forms-pubs/about-form-944",
   "pages": [
    "form-944"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 945",
   "title": "Tax Held Back From Nonwages",
   "who": "A business that held back income tax from a contractor",
   "when": "January 31",
   "put": "The tax held back during the year",
   "next": "It should match the contractors' 1099s",
   "url": "https://www.irs.gov/forms-pubs/about-form-945",
   "pages": [
    "form-945"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 4797",
   "title": "Sales of Business Property",
   "who": "A person or business that sold, traded or lost business property",
   "when": "With the tax return",
   "put": "What came in, the basis, and past write-offs",
   "next": "Long-term gains can go to Schedule D",
   "url": "https://www.irs.gov/forms-pubs/about-form-4797",
   "pages": [
    "form-4797"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 8824",
   "title": "Like-Kind Exchanges",
   "who": "A person or business that swapped business real estate",
   "when": "With the return for the year of the swap",
   "put": "Both properties, the dates, and any cash",
   "next": "The gain put off lowers the new property's basis",
   "url": "https://www.irs.gov/forms-pubs/about-form-8824",
   "pages": [
    "form-8824"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 4684",
   "title": "Casualties and Thefts",
   "who": "A person or business that lost property to a storm, fire or thief",
   "when": "With the tax return",
   "put": "The basis, and what insurance paid",
   "next": "Business losses go to Form 4797",
   "url": "https://www.irs.gov/forms-pubs/about-form-4684",
   "pages": [
    "form-4684",
    "form-4684-2"
   ],
   "note": "2026 version. Business property goes on page 2"
  },
  {
   "name": "Form 4562",
   "title": "Depreciation and Amortization",
   "who": "A person or business that writes off equipment, buildings or goodwill",
   "when": "With the tax return",
   "put": "What was bought, when it was ready, and what it cost",
   "next": "The total is deducted on the business's return",
   "url": "https://www.irs.gov/forms-pubs/about-form-4562",
   "pages": [
    "form-4562",
    "form-4562-2"
   ],
   "note": "2025 version. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 3800",
   "title": "General Business Credit",
   "who": "A person or business with business credits",
   "when": "With the tax return",
   "put": "Every business credit for the year",
   "next": "The credit comes straight off the tax",
   "url": "https://www.irs.gov/forms-pubs/about-form-3800",
   "pages": [
    "form-3800"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 8826",
   "title": "Disabled Access Credit",
   "who": "A small business that made itself easier for disabled people to use",
   "when": "With the tax return",
   "put": "The cost, from $250 to $10,250",
   "next": "The credit goes to Form 3800",
   "url": "https://www.irs.gov/forms-pubs/about-form-8826",
   "pages": [
    "form-8826"
   ],
   "note": "September 2017 version, still in use"
  },
  {
   "name": "Form 8941",
   "title": "Small Employer Health Credit",
   "who": "A small employer that helps pay for health insurance",
   "when": "With the tax return",
   "put": "Workers, average pay, and what it paid for coverage",
   "next": "The credit goes to Form 3800",
   "url": "https://www.irs.gov/forms-pubs/about-form-8941",
   "pages": [
    "form-8941"
   ],
   "note": "2026 version"
  },
  {
   "name": "Form 1095-C",
   "title": "Health Coverage Offer",
   "who": "A business with 50 or more full-time workers, one for each of them",
   "when": "To workers in early March, and online to the IRS by March 31",
   "put": "The coverage it offered, month by month",
   "next": "The worker keeps it with their tax papers",
   "url": "https://www.irs.gov/forms-pubs/about-form-1095-c",
   "pages": [
    "form-1095-c"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 8829",
   "title": "Business Use of Your Home",
   "who": "A person who works for themself from a home office",
   "when": "April 15, with Form 1040",
   "put": "The office's size and the home's costs",
   "next": "The deduction goes to Schedule C",
   "url": "https://www.irs.gov/forms-pubs/about-form-8829",
   "pages": [
    "form-8829"
   ],
   "note": "2026 version"
  },
  {
   "name": "Form 8995",
   "title": "QBI Deduction, Short Form",
   "who": "An owner with taxable income up to $201,750, or $403,500 for a couple, in 2026",
   "when": "April 15, with Form 1040",
   "put": "Business income and taxable income",
   "next": "The deduction goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-8995",
   "pages": [
    "form-8995"
   ],
   "note": "2025 version. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 8995-A",
   "title": "QBI Deduction, Long Form",
   "who": "An owner with income too high for the short form",
   "when": "April 15, with Form 1040",
   "put": "Business income, wages paid and property",
   "next": "The deduction goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-8995-a",
   "pages": [
    "form-8995-a"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 6198",
   "title": "At-Risk Limitations",
   "who": "An owner with a loss and money in the business that isn't at risk",
   "when": "With the owner's own return",
   "put": "What the owner put in, borrowed and took out",
   "next": "What gets through moves on to the passive test",
   "url": "https://www.irs.gov/forms-pubs/about-form-6198",
   "pages": [
    "form-6198"
   ],
   "note": "November 2025 version"
  },
  {
   "name": "Form 8582",
   "title": "Passive Activity Loss Limitations",
   "who": "A person with a loss from a rental, or a business they don't work in",
   "when": "With the owner's own return",
   "put": "Passive income and passive losses",
   "next": "What's stopped is saved for later years",
   "url": "https://www.irs.gov/forms-pubs/about-form-8582",
   "pages": [
    "form-8582"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 461",
   "title": "Limitation on Business Losses",
   "who": "A person with very large business losses",
   "when": "With the owner's own return",
   "put": "All business income and losses for the year",
   "next": "What's stopped carries to the next year",
   "url": "https://www.irs.gov/forms-pubs/about-form-461",
   "pages": [
    "form-461"
   ],
   "note": "2026 version"
  },
  {
   "name": "Schedule L",
   "title": "Balance Sheets per Books",
   "who": "A corporation, unless its sales and its assets are both under $250,000",
   "when": "With Form 1120",
   "put": "What it owns, what it owes, and kept profit",
   "next": "Its kept profit should match Schedule M-2",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "pages": [
    "schedule-l"
   ],
   "note": "2025 version. It shares the last page of Form 1120"
  },
  {
   "name": "Schedule M-1",
   "title": "Books Compared to the Return",
   "who": "A corporation with less than $10 million of assets that files Schedule L",
   "when": "With Form 1120",
   "put": "Book profit, and every difference from the tax rules",
   "next": "The result matches the income on Form 1120",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "pages": [
    "schedule-m-1"
   ],
   "note": "2025 version. It's near the bottom of Form 1120's last page"
  },
  {
   "name": "Schedule M-2",
   "title": "Kept Profit, Year to Year",
   "who": "A corporation that files Schedule L",
   "when": "With Form 1120",
   "put": "Last year's kept profit, this year's profit, and payouts",
   "next": "The total goes on Schedule L",
   "url": "https://www.irs.gov/forms-pubs/about-form-1120",
   "pages": [
    "schedule-m-2"
   ],
   "note": "2025 version. It's at the bottom of Form 1120's last page"
  },
  {
   "name": "Schedule M-3",
   "title": "Books and Return, Long Version",
   "who": "A corporation with $10 million or more of assets",
   "when": "With Form 1120",
   "put": "A longer list of differences between books and taxes",
   "next": "It takes the place of Schedule M-1",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-m-3-form-1120",
   "pages": [
    "schedule-m-3"
   ],
   "note": "December 2019 version, still in use, page 1"
  },
  {
   "name": "Form 5472",
   "title": "Deals With a Foreign Owner",
   "who": "A corporation with a foreign owner of 25% or more, and deals with them",
   "when": "With Form 1120",
   "put": "The owner, and every kind of deal",
   "next": "Skipping it can cost $25,000",
   "url": "https://www.irs.gov/forms-pubs/about-form-5472",
   "pages": [
    "form-5472"
   ],
   "note": "December 2026 version, page 1"
  },
  {
   "name": "Form 8594",
   "title": "Asset Acquisition Statement",
   "who": "Both the buyer and the seller of a whole business",
   "when": "With the return for the year of the sale",
   "put": "The price, split into seven classes",
   "next": "The buyer writes off each part by its own rules",
   "url": "https://www.irs.gov/forms-pubs/about-form-8594",
   "pages": [
    "form-8594"
   ],
   "note": "November 2021 version, page 1"
  },
  {
   "name": "Form 1041",
   "title": "Return for Estates and Trusts",
   "who": "A trust or estate with $600 or more of income, or any taxable income",
   "when": "April 15",
   "put": "Interest, dividends, fees and payouts",
   "next": "It pays tax on what it keeps. Payouts go on K-1s",
   "url": "https://www.irs.gov/forms-pubs/about-form-1041",
   "pages": [
    "form-1041"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 1041 K-1",
   "title": "Beneficiary's Share of Income",
   "who": "A trust or estate, one for each person it paid",
   "when": "April 15, with Form 1041",
   "put": "The person's share of each type of income",
   "next": "It goes on the person's own return, and keeps its type",
   "url": "https://www.irs.gov/forms-pubs/about-form-1041",
   "pages": [
    "form-1041-k-1"
   ],
   "note": "2026 version for trusts and estates"
  },
  {
   "name": "Form 56",
   "title": "Notice of a Fiduciary",
   "who": "A trustee or executor who starts or stops acting for someone",
   "when": "When the job starts, and again when it ends",
   "put": "Who is acting, and for whom",
   "next": "IRS letters go to the right person",
   "url": "https://www.irs.gov/forms-pubs/about-form-56",
   "pages": [
    "form-56"
   ],
   "note": "June 2026 version, page 1"
  },
  {
   "name": "Form 3520",
   "title": "Foreign Trusts and Gifts",
   "who": "A U.S. person with a foreign trust, or over $100,000 of gifts from foreign people",
   "when": "April 15, or with extra time, October 15",
   "put": "Who gave it, how much, and when",
   "next": "It's only a report. The gift isn't taxed as income",
   "url": "https://www.irs.gov/forms-pubs/about-form-3520",
   "pages": [
    "form-3520"
   ],
   "note": "December 2023 version, page 1"
  },
  {
   "name": "Form 1023-EZ",
   "title": "Short Charity Application",
   "who": "A small group with $50,000 or less a year and $250,000 or less of assets",
   "when": "Within 27 months after the month it was formed",
   "put": "The group's mission and its promises",
   "next": "Once it's approved, a yearly form is due",
   "url": "https://www.irs.gov/forms-pubs/about-form-1023-ez",
   "pages": [
    "form-1023-ez"
   ],
   "note": "June 2014 sample, page 1. The real one is filled out online, at Pay.gov"
  },
  {
   "name": "Form 990-EZ",
   "title": "Short Yearly Report",
   "who": "An exempt group under $200,000 a year, with under $500,000 of assets",
   "when": "The 15th day of the 5th month after its year ends",
   "put": "Gifts, fees, sales and costs",
   "next": "Anyone can ask to see it",
   "url": "https://www.irs.gov/forms-pubs/about-form-990-ez",
   "pages": [
    "form-990-ez"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 990",
   "title": "Full Yearly Report",
   "who": "An exempt group with $200,000 or more a year, or $500,000 or more of assets",
   "when": "The 15th day of the 5th month after its year ends",
   "put": "Its work, its leaders' pay, and its money",
   "next": "Anyone can ask to see it",
   "url": "https://www.irs.gov/forms-pubs/about-form-990",
   "pages": [
    "form-990"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 990-T",
   "title": "Exempt Group's Business Tax",
   "who": "An exempt group with $1,000 or more from an unrelated business",
   "when": "The 15th day of the 5th month, for most charities",
   "put": "The side business's sales and costs",
   "next": "The first $1,000 of profit isn't taxed. The rest is",
   "url": "https://www.irs.gov/forms-pubs/about-form-990-t",
   "pages": [
    "form-990-t"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Form 8868",
   "title": "Extension for Exempt Groups",
   "who": "An exempt group that needs more time",
   "when": "By the report's normal due date",
   "put": "The report it's for",
   "next": "Six more months to file, but no more time to pay",
   "url": "https://www.irs.gov/forms-pubs/about-form-8868",
   "pages": [
    "form-8868"
   ],
   "note": "December 2026 version, page 1"
  },
  {
   "name": "Form 5305-SEP",
   "title": "Simple SEP Agreement",
   "who": "An employer that starts a simple SEP plan",
   "when": "By the due date of the business's return, with extra time",
   "put": "Which workers are in the plan",
   "next": "The employer keeps it. It never goes to the IRS",
   "url": "https://www.irs.gov/pub/irs-pdf/f5305sep.pdf",
   "pages": [
    "form-5305-sep"
   ],
   "note": "December 2004 version, still in use"
  },
  {
   "name": "Form 5330",
   "title": "Plan Excise Taxes",
   "who": "Someone who broke a rule of a retirement plan at work",
   "when": "It depends on which tax it is",
   "put": "The deal, the amount and the dates",
   "next": "15% a year for a forbidden deal, then 100% if it isn't fixed",
   "url": "https://www.irs.gov/forms-pubs/about-form-5330",
   "pages": [
    "form-5330"
   ],
   "note": "December 2025 version, page 1"
  },
  {
   "name": "Form 5329",
   "title": "Extra Taxes on IRAs and Plans",
   "who": "A person who put too much in an IRA, or took money out early",
   "when": "With Form 1040",
   "put": "The amount over the limit",
   "next": "The extra tax goes to Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-form-5329",
   "pages": [
    "form-5329"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 5500-EZ",
   "title": "One-Owner Plan Report",
   "who": "A plan for only an owner and spouse, once it holds more than $250,000",
   "when": "The last day of the 7th month after the plan's year ends",
   "put": "What the plan holds, and what went in",
   "next": "It's only a report. There's no tax on it",
   "url": "https://www.irs.gov/forms-pubs/about-form-5500-ez",
   "pages": [
    "form-5500-ez"
   ],
   "note": "2025 version, page 1. The 2026 one wasn't out yet"
  },
  {
   "name": "Schedule F",
   "title": "Profit or Loss From Farming",
   "who": "A person who runs a farm",
   "when": "With Form 1040",
   "put": "Crops and animals sold, farm payments and costs",
   "next": "The profit goes to Form 1040 and Schedule SE",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-f-form-1040",
   "pages": [
    "schedule-f"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Schedule J",
   "title": "Income Averaging for Farmers",
   "who": "A farmer or fisher with one good year after poorer ones",
   "when": "With Form 1040",
   "put": "The farm income to spread, and three earlier years",
   "next": "The lower tax goes on Form 1040",
   "url": "https://www.irs.gov/forms-pubs/about-schedule-j-form-1040",
   "pages": [
    "schedule-j"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 4835",
   "title": "Farm Rental Income",
   "who": "A land owner who's paid in crops and doesn't help run the farm",
   "when": "With Form 1040",
   "put": "The share of the crop, and any costs",
   "next": "The profit goes to Schedule E",
   "url": "https://www.irs.gov/forms-pubs/about-form-4835",
   "pages": [
    "form-4835"
   ],
   "note": "2026 version"
  },
  {
   "name": "Form 943",
   "title": "Farm Workers' Payroll Taxes",
   "who": "A farm that pays workers",
   "when": "January 31",
   "put": "A year of pay and payroll tax",
   "next": "It takes the place of Form 941 for farm workers",
   "url": "https://www.irs.gov/forms-pubs/about-form-943",
   "pages": [
    "form-943"
   ],
   "note": "2026 version, page 1"
  },
  {
   "name": "Form 1062",
   "title": "Farmland Sale, Paid in Parts",
   "who": "Someone who sold farmland to a farmer, with a promise it stays a farm for 10 years",
   "when": "With the return for the year of the sale",
   "put": "The gain, and the tax on it",
   "next": "The tax can be paid in 4 yearly parts",
   "url": "https://www.irs.gov/forms-pubs/about-form-1062",
   "pages": [
    "form-1062"
   ],
   "note": "December 2025 version"
  },
  {
   "name": "Form 8825",
   "title": "A Business's Rental Buildings",
   "who": "A partnership or S corporation that rents out buildings",
   "when": "March 15, with the business's return",
   "put": "Rent and costs for each building",
   "next": "Each owner's share goes on a Schedule K-1",
   "url": "https://www.irs.gov/forms-pubs/about-form-8825",
   "pages": [
    "form-8825"
   ],
   "note": "December 2025 version, page 1"
  },
  {
   "name": "Form 1040",
   "title": "Individual Income Tax Return",
   "who": "Almost every person with enough income",
   "when": "April 15",
   "put": "Everything from the schedules above",
   "next": "This is where an owner's money finally lands",
   "url": "https://www.irs.gov/forms-pubs/about-form-1040",
   "pages": [
    "form-1040"
   ],
   "note": "2026 version, page 1"
  }
 ],
 "questions": {
  "pick-your-business-type": [
   {
    "q": "Which business reports its profit on the owner's Schedule C?",
    "a": [
     "A one-owner shop that never chose a tax type",
     "A cafe with three partners",
     "An S corporation with one owner",
     "A regular corporation with one owner"
    ],
    "c": 0,
    "why": "Schedule C is for a business with one owner that isn't taxed as a corporation."
   }
  ],
  "the-new-business-calendar": [
   {
    "q": "Which form does an employer usually file every three months to report pay and payroll tax?",
    "a": [
     "Form 941",
     "Form 7004",
     "Form 1128",
     "Form 1120"
    ],
    "c": 0,
    "why": "Form 941 is the quarterly payroll return."
   },
   {
    "q": "A calendar-year S corporation sends Form 7004 on time for its 2026 return. When is the return due now?",
    "a": [
     "September 15, 2027",
     "April 15, 2027",
     "October 15, 2027",
     "December 15, 2027"
    ],
    "c": 0,
    "why": "The return was due March 15. The form gives six more months to file, but no more time to pay."
   },
   {
    "q": "Which form tells a worker what they were paid and how much tax was held back?",
    "a": [
     "Form W-2",
     "Form W-4",
     "Form 941",
     "Form I-9"
    ],
    "c": 0,
    "why": "The employer gives each worker a W-2 after the year ends. The W-4 comes first, from the worker."
   },
   {
    "q": "A person owns a business alone. With no extension, when is their 2026 return due?",
    "a": [
     "April 15, 2027",
     "March 15, 2027",
     "January 31, 2027",
     "October 15, 2027"
    ],
    "c": 0,
    "why": "Schedule C goes in with the owner's Form 1040."
   },
   {
    "q": "A person who works for themself pays tax during the year. When is the first payment for 2027 due?",
    "a": [
     "April 15, 2027",
     "January 15, 2027",
     "March 15, 2027",
     "June 15, 2027"
    ],
    "c": 0,
    "why": "The first payment is due April 15. The last one is due the next January."
   },
   {
    "q": "A person sends Form 4868 on time for their 2026 return. When is the return due now?",
    "a": [
     "October 15, 2027",
     "September 15, 2027",
     "June 15, 2027",
     "December 31, 2027"
    ],
    "c": 0,
    "why": "They get six more months to file, but no more time to pay."
   }
  ],
  "taxed-on-money-you-never-got": [
   {
    "q": "Where does a guaranteed payment for a partner's work go on the partnership's return?",
    "a": [
     "On its own deduction line, before the profit is split",
     "With the wages paid to workers",
     "With gifts to charity",
     "Nowhere, because partners can't be paid"
    ],
    "c": 0,
    "why": "It lowers the profit before it's split, and it has its own line."
   },
   {
    "q": "A partner takes $10,000 of profit out in cash. How much can the partnership deduct for that?",
    "a": [
     "$0",
     "$10,000",
     "$5,000",
     "$2,500"
    ],
    "c": 0,
    "why": "Taking out profit isn't a business cost."
   },
   {
    "q": "How does a partnership report a $1,000 gift to charity?",
    "a": [
     "On its own line, so each partner gets a share",
     "As a cost that lowers its business profit",
     "As a guaranteed payment",
     "It doesn't report the gift"
    ],
    "c": 0,
    "why": "Each partner has their own limit on gifts, so the gift can't be mixed into the profit."
   },
   {
    "q": "A partner gets a K-1 with a share of the business profit. Where does the profit go on their own return?",
    "a": [
     "Schedule E",
     "Schedule C",
     "Schedule B",
     "Form 941"
    ],
    "c": 0,
    "why": "Schedule E is where a share of a partnership's or an S corporation's profit goes."
   },
   {
    "q": "Which schedule figures a general partner's self-employment tax?",
    "a": [
     "Schedule SE",
     "Schedule E",
     "Schedule D",
     "Form 941"
    ],
    "c": 0,
    "why": "Schedule SE figures Social Security and Medicare tax for people who work for themselves."
   },
   {
    "q": "What does a partnership send each partner to show their share of the profit?",
    "a": [
     "Schedule K-1",
     "Form W-2",
     "Form 1099-DIV",
     "Form 1099-NEC"
    ],
    "c": 0,
    "why": "The K-1 shows each partner what to put on their own return."
   }
  ],
  "leaving-a-partnership": [
   {
    "q": "A partner sells a share of a partnership that holds hot assets. Which form does the partnership file about the sale?",
    "a": [
     "Form 8308",
     "Form 7004",
     "Form 8832",
     "Form 2553"
    ],
    "c": 0,
    "why": "Form 8308 reports the sale of a share when hot assets are inside."
   },
   {
    "q": "A cash-method business did $15,000 of work in 2026, but the customer hasn't paid by year-end. How much of it is 2026 income?",
    "a": [
     "$0",
     "$15,000",
     "$7,500",
     "$5,000"
    ],
    "c": 0,
    "why": "With the cash method, it counts when the money comes in."
   }
  ],
  "the-partnership-return": [
   {
    "q": "Three friends own a cafe together and never chose a tax type. Which return does the cafe file?",
    "a": [
     "Form 1065",
     "Form 1120",
     "Form 1120-S",
     "Schedule C"
    ],
    "c": 0,
    "why": "Two or more owners who don't choose are a partnership, and that means Form 1065."
   },
   {
    "q": "A partnership starts the year with three partners. In June, one sells their whole share to a new person. How many K-1s does it send for the year?",
    "a": [
     "Four",
     "Three",
     "Two",
     "One"
    ],
    "c": 0,
    "why": "Everybody who was a partner at any time in the year gets a K-1."
   },
   {
    "q": "A calendar-year partnership has no extension. When is its 2026 return due?",
    "a": [
     "March 15, 2027",
     "April 15, 2027",
     "January 31, 2027",
     "September 15, 2027"
    ],
    "c": 0,
    "why": "It's due on the 15th day of the third month after the year ends."
   }
  ],
  "the-corporations-own-tax-bill": [
   {
    "q": "Which return does a regular corporation file?",
    "a": [
     "Form 1120",
     "Form 1120-S",
     "Form 1065",
     "Form 1040"
    ],
    "c": 0,
    "why": "A regular corporation pays its own tax, on Form 1120."
   },
   {
    "q": "A corporation sells stock at an $8,000 loss and has no capital gains. How much of the loss lowers its regular profit this year?",
    "a": [
     "$0",
     "$8,000",
     "$4,000",
     "$3,000"
    ],
    "c": 0,
    "why": "A corporation's capital losses can only cancel out capital gains."
   },
   {
    "q": "In 2026, a corporation has $200,000 of income before it deducts a $15,000 gift to a hospital. How much of the gift can it deduct?",
    "a": [
     "$13,000",
     "$15,000",
     "$20,000",
     "$2,000"
    ],
    "c": 0,
    "why": "The first 1% of income, $2,000, doesn't count. The rest is under the 10% ceiling."
   },
   {
    "q": "A calendar-year regular corporation has no extension. When is its 2026 return due?",
    "a": [
     "April 15, 2027",
     "March 15, 2027",
     "January 31, 2027",
     "October 15, 2027"
    ],
    "c": 0,
    "why": "It's due on the 15th day of the fourth month after the year ends."
   },
   {
    "q": "A corporation pays its income tax in four parts during the year. How do those payments show up on its return?",
    "a": [
     "They count toward the tax it owes",
     "They're deducted as a business cost",
     "They're added to its sales",
     "They're listed as dividends"
    ],
    "c": 0,
    "why": "Federal income tax isn't a deduction. The payments just come off the final bill."
   },
   {
    "q": "A corporation gets a dividend from another company it owns a little of. How does it report the dividend?",
    "a": [
     "As income, then it deducts part of it",
     "As a cost of doing business",
     "As a loan it has to pay back",
     "It doesn't report it"
    ],
    "c": 0,
    "why": "The dividend is income first. Then a special deduction takes back part of it."
   },
   {
    "q": "Which business doesn't send its owners a Schedule K-1?",
    "a": [
     "A regular corporation",
     "An S corporation",
     "A partnership",
     "A family partnership"
    ],
    "c": 0,
    "why": "A K-1 passes profit to the owners. A regular corporation keeps its profit and pays the tax itself."
   }
  ],
  "getting-money-out": [
   {
    "q": "A regular corporation pays its owner a $30,000 dividend. How much of it can the company deduct?",
    "a": [
     "$0",
     "$30,000",
     "$15,000",
     "$6,300"
    ],
    "c": 0,
    "why": "Paying a dividend isn't a business cost, so the profit is taxed twice."
   },
   {
    "q": "Which form does a regular corporation use to report the dividends it paid an owner?",
    "a": [
     "Form 1099-DIV",
     "Form W-2",
     "Schedule K-1",
     "Form 8832"
    ],
    "c": 0,
    "why": "The company files it for each owner who was paid $10 or more in dividends."
   },
   {
    "q": "An owner got $30,000 of dividends from a regular corporation. Which schedule lists them on the owner's own return?",
    "a": [
     "Schedule B",
     "Schedule E",
     "Schedule C",
     "Schedule SE"
    ],
    "c": 0,
    "why": "Schedule B lists dividends and interest when either one is more than $1,500."
   }
  ],
  "one-share-too-many": [
   {
    "q": "The IRS has accepted a company's choice to be an S corporation. How often does the company send Form 2553 after that?",
    "a": [
     "Never, unless it loses its S status",
     "Every year",
     "Every three months",
     "Every five years"
    ],
    "c": 0,
    "why": "The choice stays in place until it's ended."
   }
  ],
  "owning-an-s-corporation": [
   {
    "q": "Which return does an S corporation file?",
    "a": [
     "Form 1120-S",
     "Form 1120",
     "Form 1065",
     "Schedule C"
    ],
    "c": 0,
    "why": "An S corporation files Form 1120-S and sends each owner a K-1."
   },
   {
    "q": "An S corporation's owner gets a payout that isn't a dividend. Which form goes with the owner's own return to show their basis?",
    "a": [
     "Form 7203",
     "Form 2553",
     "Form 941",
     "Form 8832"
    ],
    "c": 0,
    "why": "Form 7203 tracks an S corporation owner's basis."
   },
   {
    "q": "What federal tax does an owner owe on their share of an S corporation's business profit?",
    "a": [
     "Income tax, but not self-employment tax",
     "Self-employment tax, but not income tax",
     "Income tax and self-employment tax",
     "No tax until it's paid out"
    ],
    "c": 0,
    "why": "The profit is still income to the owner. It just isn't self-employment income."
   },
   {
    "q": "An S corporation gives its owner a $50,000 payout of profit. How much can the company deduct?",
    "a": [
     "$0",
     "$50,000",
     "$45,000",
     "$25,000"
    ],
    "c": 0,
    "why": "A payout of profit isn't a business cost. Wages are."
   },
   {
    "q": "An S corporation's savings account earns $300 of interest. Where does it go?",
    "a": [
     "On its own line, and then on the owners' K-1s",
     "In sales, with the money from customers",
     "On the owner's W-2",
     "Nowhere, because it's too small"
    ],
    "c": 0,
    "why": "Investment income is kept apart from the business profit."
   },
   {
    "q": "Lou owns an S corporation and works there full time. He takes payouts but no salary. What can the IRS do?",
    "a": [
     "Treat his payouts as wages",
     "Treat his payouts as a loan",
     "Tax the company as a partnership",
     "Nothing, because he owns it"
    ],
    "c": 0,
    "why": "An owner who works there has to get fair pay first."
   },
   {
    "q": "A bank lends a company $30,000. How much of the loan is income to the company?",
    "a": [
     "$0",
     "$30,000",
     "$15,000",
     "$6,300"
    ],
    "c": 0,
    "why": "Borrowed money has to be paid back, so it isn't income."
   },
   {
    "q": "An S corporation's owner takes out $5,000 more than their stock basis. How is the extra usually reported?",
    "a": [
     "As a gain, on Schedule D",
     "As wages, on Form W-2",
     "As interest, on Schedule B",
     "It isn't reported"
    ],
    "c": 0,
    "why": "Once basis is used up, the extra is treated like a gain from selling stock."
   },
   {
    "q": "An S corporation's owner gets a K-1 with $40,000 of business profit. Where does it go on their own return?",
    "a": [
     "Schedule E",
     "Schedule C",
     "Schedule SE",
     "Schedule B"
    ],
    "c": 0,
    "why": "It goes on Schedule E, just like a partner's share."
   }
  ],
  "what-counts-as-business-income": [
   {
    "q": "A customer pays a store $14,000 in cash for one piano. Which form does the store send in?",
    "a": [
     "Form 8300",
     "Form 982",
     "Form 3115",
     "Form 1099-NEC"
    ],
    "c": 0,
    "why": "A business reports more than $10,000 of cash from one buyer on Form 8300."
   },
   {
    "q": "A buyer pays $7,000 in cash on Monday and $7,000 in cash on Friday for the same boat. What must the seller do?",
    "a": [
     "Report all $14,000 on Form 8300",
     "Nothing, since each part is under $10,000",
     "Report only the second part",
     "Wait and report it on Form 941"
    ],
    "c": 0,
    "why": "Related cash payments are added together. Splitting them doesn't get around the rule."
   },
   {
    "q": "A store gets $12,000 in cash on March 3. What is the last day to send Form 8300?",
    "a": [
     "March 18",
     "March 31",
     "April 15",
     "The next January 31"
    ],
    "c": 0,
    "why": "It's due within 15 days after the cash comes in."
   },
   {
    "q": "Which form shows that a business left canceled debt out of its income?",
    "a": [
     "Form 982",
     "Form 8300",
     "Form 4797",
     "Form 1125-A"
    ],
    "c": 0,
    "why": "Form 982 explains why the debt isn't taxed and which tax breaks shrink because of it."
   },
   {
    "q": "A company owes $80,000 and owns $74,000 of things. A lender cancels $10,000. How much is income?",
    "a": [
     "$4,000",
     "$10,000",
     "$6,000",
     "$0"
    ],
    "c": 0,
    "why": "It owed $6,000 more than it owned, so $6,000 is left out. The other $4,000 is income."
   }
  ],
  "the-cost-of-what-you-sell": [
   {
    "q": "Which form shows how a corporation or partnership figured the cost of the goods it sold?",
    "a": [
     "Form 1125-A",
     "Form 4562",
     "Form 8594",
     "Form 982"
    ],
    "c": 0,
    "why": "Form 1125-A goes with the business's return."
   },
   {
    "q": "How do goods still on the shelf at year-end affect the cost of goods sold?",
    "a": [
     "They lower it",
     "They raise it",
     "They don't change it",
     "They double it"
    ],
    "c": 0,
    "why": "You deduct the cost when the item sells, so unsold goods come out."
   },
   {
    "q": "A guitar shop pays rent for its store. Where does the rent go?",
    "a": [
     "With the business's other costs",
     "In the cost of goods sold",
     "In year-end inventory",
     "Nowhere, because rent isn't deductible"
    ],
    "c": 0,
    "why": "A store's rent is a cost of running the shop. It isn't part of what the guitars cost."
   }
  ],
  "cash-or-accrual": [
   {
    "q": "Which form does a business use to change its accounting method?",
    "a": [
     "Form 3115",
     "Form 1128",
     "Form 8832",
     "Form 2553"
    ],
    "c": 0,
    "why": "Form 3115 changes how it counts income and costs. Form 1128 changes its tax year."
   }
  ],
  "employee-or-contractor": [
   {
    "q": "A plumber with many customers fixes a shop's sink for $2,500 in 2026. Which form does the shop send the plumber?",
    "a": [
     "Form 1099-NEC",
     "Form W-2",
     "Form 940",
     "Schedule K-1"
    ],
    "c": 0,
    "why": "The plumber runs their own business, and the pay was $2,000 or more."
   },
   {
    "q": "A contractor won't give a business their tax number, so it holds back 24% of the pay. Which form reports that tax?",
    "a": [
     "Form 945",
     "Form 941",
     "Form 940",
     "Form 944"
    ],
    "c": 0,
    "why": "Form 945 is for tax held back from payments that aren't wages."
   },
   {
    "q": "Which form asks the IRS to decide if someone is an employee or a contractor?",
    "a": [
     "Form SS-8",
     "Form SS-4",
     "Form W-4",
     "Form 8832"
    ],
    "c": 0,
    "why": "The worker or the business can send Form SS-8."
   },
   {
    "q": "An employer has three workers and paid each $30,000. How much of that pay counts for federal unemployment tax?",
    "a": [
     "$21,000",
     "$90,000",
     "$7,000",
     "$30,000"
    ],
    "c": 0,
    "why": "Only the first $7,000 of each worker's pay counts."
   },
   {
    "q": "Which form reports federal unemployment tax?",
    "a": [
     "Form 940",
     "Form 945",
     "Form 941",
     "Form W-2"
    ],
    "c": 0,
    "why": "Form 940 goes in once a year. Only the employer pays this tax."
   },
   {
    "q": "Who files Form 944 once a year instead of Form 941 every three months?",
    "a": [
     "Very small employers the IRS has told to use it",
     "Any employer that likes it better",
     "Employers with only contractors",
     "Employers with 50 or more workers"
    ],
    "c": 0,
    "why": "It's for employers with about $1,000 or less of payroll tax a year."
   },
   {
    "q": "When is Form 941 for January through March due?",
    "a": [
     "April 30",
     "March 31",
     "April 15",
     "January 31"
    ],
    "c": 0,
    "why": "It's due by the end of the month after the quarter."
   }
  ],
  "paying-your-team": [
   {
    "q": "A person owns a business alone and takes $6,000 out for living costs. Is that wages?",
    "a": [
     "No, an owner like that isn't an employee",
     "Yes, and it goes on Form 941",
     "Yes, but only half of it",
     "Only if it's paid by check"
    ],
    "c": 0,
    "why": "The owner is taxed on the profit, whether they take money out or not."
   }
  ],
  "selling-trading-or-losing-property": [
   {
    "q": "Which form reports the sale of a truck used in a business?",
    "a": [
     "Form 4797",
     "Form 8594",
     "Form 8824",
     "Schedule B"
    ],
    "c": 0,
    "why": "Form 4797 is for selling business property."
   },
   {
    "q": "A fire burns a bakery's oven. Which form figures the loss first?",
    "a": [
     "Form 4684",
     "Form 8824",
     "Form 982",
     "Form 6198"
    ],
    "c": 0,
    "why": "Form 4684 is for storms, fires and thefts. The result then goes to Form 4797."
   },
   {
    "q": "Which form reports a swap of one rental building for another?",
    "a": [
     "Form 8824",
     "Form 8594",
     "Form 4684",
     "Form 1125-A"
    ],
    "c": 0,
    "why": "Form 8824 is for tax-free swaps of business real estate."
   },
   {
    "q": "A baker trades a business truck, basis $5,000, for one worth $12,000. What is the gain now?",
    "a": [
     "$7,000",
     "$0",
     "$12,000",
     "$5,000"
    ],
    "c": 0,
    "why": "Only real estate can be swapped tax-free, so the whole gain counts now."
   },
   {
    "q": "The city takes a store's building and pays more than its basis. How can the owner put off the tax?",
    "a": [
     "Buy a replacement building in time",
     "Spend the money on wages",
     "Call the payment a gift",
     "Skip reporting it"
    ],
    "c": 0,
    "why": "For real estate the city takes, the owner usually has 3 years after the year ends."
   },
   {
    "q": "A shop owner sells the family car at a loss. The car was never used for business. What happens to the loss?",
    "a": [
     "It isn't deductible",
     "It goes on Form 4797",
     "It lowers the shop's sales",
     "Half of it is deductible"
    ],
    "c": 0,
    "why": "A loss on something you own for personal use doesn't count."
   },
   {
    "q": "In a real estate swap, an owner gives up a lot on June 1. By when must they name the new lot in writing?",
    "a": [
     "July 16",
     "July 1",
     "November 28",
     "December 31"
    ],
    "c": 0,
    "why": "They get 45 days to name it and 180 days to get it."
   },
   {
    "q": "A sole owner has one long-term gain on business land and no losses. Where does the gain go after Form 4797?",
    "a": [
     "Schedule D",
     "Schedule SE",
     "Schedule B",
     "Schedule C"
    ],
    "c": 0,
    "why": "It's treated like a long-term capital gain, so it goes to Schedule D."
   }
  ],
  "writing-off-big-purchases": [
   {
    "q": "Which form shows Section 179 write-offs and depreciation?",
    "a": [
     "Form 4562",
     "Form 4797",
     "Form 3800",
     "Form 8829"
    ],
    "c": 0,
    "why": "Form 4562 is for writing off equipment and buildings."
   },
   {
    "q": "A bakery pays for an oven in December, but it arrives in January. When can it start to write it off?",
    "a": [
     "In January's tax year",
     "In December's tax year",
     "Half in each year",
     "Never"
    ],
    "c": 0,
    "why": "It has to be there and ready to use first."
   },
   {
    "q": "A business buys a building and the land under it. Which part can be depreciated?",
    "a": [
     "Only the building",
     "Only the land",
     "Both parts",
     "Neither part"
    ],
    "c": 0,
    "why": "Land doesn't wear out, so it's never depreciated."
   }
  ],
  "start-up-costs-and-repairs": [
   {
    "q": "A shop pays $800 to fix a leaking pipe. How is that deducted?",
    "a": [
     "All at once, as a repair",
     "Over 39 years",
     "Over 15 years",
     "It's added to the land"
    ],
    "c": 0,
    "why": "A repair keeps things working, so it's deducted now."
   },
   {
    "q": "A business opens in 2026 after $20,000 of start-up costs. How much can it deduct right away, before the monthly part?",
    "a": [
     "$5,000",
     "$20,000",
     "$10,000",
     "$0"
    ],
    "c": 0,
    "why": "Up to $5,000 counts right away. The rest is spread over 180 months."
   },
   {
    "q": "One company buys all of another company's business. Which form splits up the price?",
    "a": [
     "Form 8594",
     "Form 8824",
     "Form 4797",
     "Form 8308"
    ],
    "c": 0,
    "why": "Form 8594 splits the price among everything in the deal."
   },
   {
    "q": "A buyer and a seller signed an agreement that splits the price of a business. What must their Forms 8594 show?",
    "a": [
     "The split they both signed",
     "Whatever saves each one the most",
     "Only the seller's split",
     "An even split across all the parts"
    ],
    "c": 0,
    "why": "A written agreement on the split binds them both."
   },
   {
    "q": "A buyer pays $45,000 for a shop's good name. How is that written off?",
    "a": [
     "Over 15 years",
     "All in the first year",
     "Over 5 years",
     "It's never written off"
    ],
    "c": 0,
    "why": "Goodwill and customer lists bought with a business are spread over 15 years."
   },
   {
    "q": "A company bought a business in 2026. When does it send Form 8594?",
    "a": [
     "With its 2026 return",
     "Within 15 days of the deal",
     "By the next January 31",
     "Only if the IRS asks"
    ],
    "c": 0,
    "why": "It's attached to the return for the year of the deal."
   },
   {
    "q": "A buyer pays for a bakery. Which of these goes on the buyer's Form 8594?",
    "a": [
     "The bakery's ovens",
     "The buyer's own old oven",
     "The loan the buyer took out",
     "The buyer's wages"
    ],
    "c": 0,
    "why": "The form lists only what came with the business."
   }
  ],
  "business-credits-and-health-coverage": [
   {
    "q": "A business has two different business credits. Which form brings them together and checks the yearly limit?",
    "a": [
     "Form 3800",
     "Form 4562",
     "Form 8995",
     "Form 461"
    ],
    "c": 0,
    "why": "Form 3800 collects the business credits."
   },
   {
    "q": "A small shop pays $6,250 for a wheelchair ramp. How big is its credit?",
    "a": [
     "$3,000",
     "$6,250",
     "$3,125",
     "$6,000"
    ],
    "c": 0,
    "why": "The first $250 doesn't count. The credit is half of the next $6,000."
   },
   {
    "q": "Which form is for a small employer's credit for paying health insurance?",
    "a": [
     "Form 8941",
     "Form 1095-C",
     "Form 8826",
     "Form 945"
    ],
    "c": 0,
    "why": "Form 8941 figures the credit for a small business that helps pay for coverage."
   },
   {
    "q": "Which business gives its full-time workers Form 1095-C?",
    "a": [
     "One with 50 or more full-time workers",
     "One with a home office",
     "One that has no employees",
     "Any business in its first year"
    ],
    "c": 0,
    "why": "It shows the health coverage a large employer offered."
   },
   {
    "q": "A large employer sends its 2026 Forms 1095-C to the IRS online. When are they due there?",
    "a": [
     "March 31, 2027",
     "January 31, 2027",
     "April 15, 2027",
     "June 30, 2027"
    ],
    "c": 0,
    "why": "The workers' copies go out earlier. The IRS copies are due March 31 when they're sent online."
   }
  ],
  "home-office-and-rent": [
   {
    "q": "Which form figures the real costs of a home office for a sole owner?",
    "a": [
     "Form 8829",
     "Form 4562",
     "Form 8995",
     "Form 8582"
    ],
    "c": 0,
    "why": "Form 8829 finds the office's share of the home's costs."
   },
   {
    "q": "A home office is 20% of a home. The owner paints only the office for $300. How much of that can count?",
    "a": [
     "$300",
     "$60",
     "$240",
     "$0"
    ],
    "c": 0,
    "why": "A cost for the office alone counts in full. Shared costs are split."
   },
   {
    "q": "A spare room is a home office on weekdays and a guest room on weekends. Can it count as a home office?",
    "a": [
     "No, it has to be only for business",
     "Yes, for five days out of seven",
     "Yes, if the guests pay",
     "Yes, if it has a desk"
    ],
    "c": 0,
    "why": "The space must be used only for business, and regularly."
   }
  ],
  "the-qbi-deduction-for-businesses": [
   {
    "q": "Which form does a sole owner with a modest income use for the QBI deduction?",
    "a": [
     "Form 8995",
     "Form 8995-A",
     "Form 461",
     "Form 3800"
    ],
    "c": 0,
    "why": "Form 8995 is the short version."
   },
   {
    "q": "Which form figures the QBI deduction when an owner's income is above the limit for the short form?",
    "a": [
     "Form 8995-A",
     "Form 8995",
     "Form 8829",
     "Form 6198"
    ],
    "c": 0,
    "why": "The longer form checks wages, property and the type of work."
   },
   {
    "q": "An owner has $40,000 of business income for the QBI deduction, $30,000 of taxable income and no capital gains. How big is the deduction?",
    "a": [
     "$6,000",
     "$8,000",
     "$14,000",
     "$10,000"
    ],
    "c": 0,
    "why": "It's 20% of the smaller amount, and 20% of $30,000 is $6,000."
   }
  ],
  "when-a-business-loses-money": [
   {
    "q": "Which form checks that a loss isn't more than the money an owner could really lose?",
    "a": [
     "Form 6198",
     "Form 8582",
     "Form 461",
     "Form 4797"
    ],
    "c": 0,
    "why": "Form 6198 is the at-risk form."
   },
   {
    "q": "Someone owns part of a rental and doesn't help run it. It has a loss. Which form limits the loss?",
    "a": [
     "Form 8582",
     "Form 6198",
     "Form 3800",
     "Form 4684"
    ],
    "c": 0,
    "why": "Form 8582 is for passive losses."
   },
   {
    "q": "Which form limits a very large business loss that passed the other tests?",
    "a": [
     "Form 461",
     "Form 982",
     "Form 8995",
     "Form 8594"
    ],
    "c": 0,
    "why": "Form 461 caps how much business loss can lower other income in one year."
   },
   {
    "q": "An owner puts in $20,000 of cash and a $50,000 loan nobody can make them repay. How much is at risk?",
    "a": [
     "$20,000",
     "$70,000",
     "$50,000",
     "$30,000"
    ],
    "c": 0,
    "why": "Money you can't be made to repay usually isn't at risk."
   },
   {
    "q": "In what order does an S corporation owner's loss go through the limits?",
    "a": [
     "Basis, at risk, passive, then the big-loss limit",
     "Passive, basis, the big-loss limit, then at risk",
     "The big-loss limit, passive, at risk, then basis",
     "At risk, basis, the big-loss limit, then passive"
    ],
    "c": 0,
    "why": "Each limit only looks at what got through the one before."
   },
   {
    "q": "In 2026, a single owner has $300,000 of business losses left after the other limits, and no business income. How much counts this year?",
    "a": [
     "$256,000",
     "$300,000",
     "$150,000",
     "$44,000"
    ],
    "c": 0,
    "why": "The rest, $44,000, is carried to the next year."
   }
  ],
  "reading-the-books": [
   {
    "q": "Which schedule explains why a small company's books and its tax return show different profits?",
    "a": [
     "Schedule M-1",
     "Schedule M-2",
     "Schedule D",
     "Schedule SE"
    ],
    "c": 0,
    "why": "It starts with the book profit and lists each difference."
   },
   {
    "q": "Which schedule tracks the profit a corporation has kept over the years?",
    "a": [
     "Schedule M-2",
     "Schedule M-1",
     "Schedule L",
     "Schedule E"
    ],
    "c": 0,
    "why": "It adds the year's book profit and takes away what was paid out."
   },
   {
    "q": "Which schedule lists what a corporation owns and owes?",
    "a": [
     "Schedule L",
     "Schedule M-2",
     "Schedule B",
     "Schedule C"
    ],
    "c": 0,
    "why": "Schedule L is the balance sheet."
   },
   {
    "q": "A corporation's assets reach $12 million. Which schedule does it file instead of Schedule M-1?",
    "a": [
     "Schedule M-3",
     "Schedule M-2",
     "Schedule K-1",
     "Schedule E"
    ],
    "c": 0,
    "why": "At $10 million of assets, the longer Schedule M-3 takes over."
   },
   {
    "q": "A corporation's books subtract its federal income tax. What happens to that tax on Schedule M-1?",
    "a": [
     "It's added back",
     "It's subtracted again",
     "It's cut in half",
     "It's left out"
    ],
    "c": 0,
    "why": "Federal income tax lowers the book profit, but it isn't deductible."
   },
   {
    "q": "A corporation's books include interest from a city bond. What happens to it on Schedule M-1?",
    "a": [
     "It's subtracted",
     "It's added again",
     "It's taxed at 21%",
     "It's moved to sales"
    ],
    "c": 0,
    "why": "It's in the book profit, but it isn't taxed."
   },
   {
    "q": "A corporation pays its owner a dividend. Did that lower its book profit?",
    "a": [
     "No, it comes out of kept profit",
     "Yes, like any other cost",
     "Yes, but only by half",
     "Only if it was paid in cash"
    ],
    "c": 0,
    "why": "A dividend is a payout of profit, so it shows up on Schedule M-2."
   }
  ],
  "your-money-or-the-companys": [
   {
    "q": "A person in France owns 40% of a U.S. company and sells it supplies. Which form does the company file?",
    "a": [
     "Form 5472",
     "Form 8308",
     "Form 7203",
     "Form 8941"
    ],
    "c": 0,
    "why": "A company with a foreign owner of 25% or more reports its deals with them."
   },
   {
    "q": "An owner takes $20,000 from their corporation and calls it a loan. There's no note, no interest and no plan to repay. What is it likely to be?",
    "a": [
     "A dividend",
     "A real loan",
     "A business cost",
     "A gift to charity"
    ],
    "c": 0,
    "why": "Without the signs of a real loan, the IRS can treat it as a payout."
   }
  ],
  "kinds-of-trusts": [
   {
    "q": "Someone just became the trustee of a trust. Which form tells the IRS?",
    "a": [
     "Form 56",
     "Form 1041",
     "Form 3520",
     "Form SS-8"
    ],
    "c": 0,
    "why": "Form 56 says who now acts for the trust, so IRS letters go to the right person."
   },
   {
    "q": "A person in the U.S. gets a $150,000 gift from an uncle, who is a citizen of another country and lives there. Which form reports it?",
    "a": [
     "Form 3520",
     "Form 56",
     "Form 5472",
     "Form 1041"
    ],
    "c": 0,
    "why": "Gifts of more than $100,000 from foreign people go on Form 3520. The gift itself isn't income."
   },
   {
    "q": "Ann can cancel her trust any time. It earns $6,000 of interest. Whose return does that go on?",
    "a": [
     "Ann's own return",
     "The trust's return, at trust rates",
     "The trustee's own return",
     "Nobody's, until it's paid out"
    ],
    "c": 0,
    "why": "A trust you can cancel is a grantor trust, so its income is yours."
   },
   {
    "q": "A man moves his paycheck into a trust, so the trust can pay the tax. Who really owes it?",
    "a": [
     "The man who earned it",
     "The trust",
     "The trustee",
     "Nobody"
    ],
    "c": 0,
    "why": "You can't hand the tax on your own pay to a trust."
   }
  ],
  "who-pays-the-trusts-tax": [
   {
    "q": "Which form does a trust use for its own tax return?",
    "a": [
     "Form 1041",
     "Form 1065",
     "Form 1120",
     "Form 56"
    ],
    "c": 0,
    "why": "Form 1041 is for trusts and estates."
   },
   {
    "q": "A trust pays $12,000 of its income to a beneficiary. What tells that person how much to report?",
    "a": [
     "A Schedule K-1 from the trust",
     "A Form W-2 from the trust",
     "Form 56",
     "Form 1099-NEC"
    ],
    "c": 0,
    "why": "The K-1 for Form 1041 shows each person's share, and what type of income it is."
   },
   {
    "q": "A trust can choose to keep its income or pay it out. How big is its exemption?",
    "a": [
     "$100",
     "$300",
     "$600",
     "$0"
    ],
    "c": 0,
    "why": "It's $300 for a trust that must pay out all of its income, and $600 for an estate."
   },
   {
    "q": "A trust sends Form 7004 on time for its 2026 return. When is the return due now?",
    "a": [
     "September 30, 2027",
     "October 15, 2027",
     "September 15, 2027",
     "April 15, 2027"
    ],
    "c": 0,
    "why": "Form 1041 gets five and a half more months, not six."
   },
   {
    "q": "A trust's K-1 shows $5,000 of interest for a beneficiary. Which schedule does that person list it on?",
    "a": [
     "Schedule B",
     "Schedule C",
     "Schedule SE",
     "Schedule D"
    ],
    "c": 0,
    "why": "Income keeps its type on the way out, so interest is still interest."
   }
  ],
  "running-a-charity": [
   {
    "q": "A charity takes in $120,000 a year and owns $60,000 of things. What is the shortest yearly form it can use?",
    "a": [
     "Form 990-EZ",
     "Form 990",
     "The e-postcard",
     "Form 1023-EZ"
    ],
    "c": 0,
    "why": "Form 990-EZ works under $200,000 a year, with less than $500,000 of assets."
   },
   {
    "q": "Which form taxes a charity's side business that has nothing to do with its mission?",
    "a": [
     "Form 990-T",
     "Form 990-EZ",
     "Form 8868",
     "Form 1023-EZ"
    ],
    "c": 0,
    "why": "It's needed once that business brings in $1,000 or more."
   },
   {
    "q": "Which form gives a charity more time to file Form 990-EZ?",
    "a": [
     "Form 8868",
     "Form 7004",
     "Form 4868",
     "Form 1023-EZ"
    ],
    "c": 0,
    "why": "Form 8868 gives six more months. It doesn't work for the e-postcard."
   },
   {
    "q": "What is Form 1023-EZ for?",
    "a": [
     "A small charity asking to be tax-exempt",
     "A small charity's yearly report",
     "A charity asking for more time",
     "A charity's side business"
    ],
    "c": 0,
    "why": "It's the short application. The yearly report is a different form."
   },
   {
    "q": "A 501(c)(3) charity has five paid workers. Which payroll form does it not file?",
    "a": [
     "Form 940",
     "Form 941",
     "Form W-2",
     "It has to file all of them"
    ],
    "c": 0,
    "why": "These charities don't pay federal unemployment tax. The rest of payroll works like any business."
   },
   {
    "q": "A charity's shop isn't related to its mission. It makes $6,000 of profit. How much is taxed?",
    "a": [
     "$5,000",
     "$6,000",
     "$0",
     "$1,000"
    ],
    "c": 0,
    "why": "The first $1,000 is taken off, and the rest is taxed."
   },
   {
    "q": "A candidate offers a charity money to hang a campaign sign. What should a 501(c)(3) do?",
    "a": [
     "Say no",
     "Take it and report it as a gift",
     "Take it if it's under $1,000",
     "Hang signs for only one candidate"
    ],
    "c": 0,
    "why": "A 501(c)(3) can't support a candidate at all. It could lose its status."
   },
   {
    "q": "A calendar-year charity files for 2026. May 15, 2027 is a Saturday. When is Form 990-EZ due?",
    "a": [
     "May 17, 2027",
     "May 14, 2027",
     "April 15, 2027",
     "March 15, 2027"
    ],
    "c": 0,
    "why": "It's due on the 15th day of the 5th month. A weekend moves it to Monday."
   }
  ],
  "retirement-plans-at-work": [
   {
    "q": "What does a small business do with Form 5305-SEP?",
    "a": [
     "Fills it out and keeps it",
     "Sends it to the IRS each year",
     "Attaches it to its tax return",
     "Gives it to Social Security"
    ],
    "c": 0,
    "why": "It sets up a simple SEP plan. Workers get a copy, but the IRS doesn't."
   },
   {
    "q": "Someone puts too much money in their IRA and leaves it there. Which form figures the extra tax?",
    "a": [
     "Form 5329",
     "Form 5330",
     "Form 5500-EZ",
     "Form 5305-SEP"
    ],
    "c": 0,
    "why": "Form 5329 is for a person's extra taxes on retirement accounts."
   },
   {
    "q": "A big owner borrows money from the company's profit-sharing plan, against the rules. Which form reports the 15% tax?",
    "a": [
     "Form 5330",
     "Form 5329",
     "Form 5500-EZ",
     "Form 941"
    ],
    "c": 0,
    "why": "Form 5330 is for special taxes on retirement plans at work."
   },
   {
    "q": "A 401(k) plan covers only the owner, and holds $300,000. Which yearly form does it file?",
    "a": [
     "Form 5500-EZ",
     "Form 5305-SEP",
     "Form 5330",
     "Form 990-EZ"
    ],
    "c": 0,
    "why": "A plan for only an owner and spouse files once it holds more than $250,000."
   },
   {
    "q": "A SEP owner puts in 8% for himself. A worker who qualifies earned $50,000. How much goes in for the worker?",
    "a": [
     "$4,000",
     "$1,500",
     "$0",
     "$8,000"
    ],
    "c": 0,
    "why": "A SEP uses the same percent for everyone who qualifies."
   },
   {
    "q": "Someone leaves $2,000 too much in an IRA past the deadline to take it out. How much is the tax for that year?",
    "a": [
     "$120",
     "$200",
     "$300",
     "$2,000"
    ],
    "c": 0,
    "why": "It's 6% of the extra, for every year it stays in."
   },
   {
    "q": "A SEP uses the usual limits. Which worker can it leave out?",
    "a": [
     "One hired last month",
     "One who works part time, for six years",
     "One who is 60 years old",
     "One who has their own IRA"
    ],
    "c": 0,
    "why": "It can leave out people who haven't worked there in 3 of the last 5 years."
   },
   {
    "q": "An S corporation files its 2026 return on time, with no extra time. What is the last day to put in its SEP money for 2026?",
    "a": [
     "March 15, 2027",
     "December 31, 2026",
     "April 15, 2027",
     "January 31, 2027"
    ],
    "c": 0,
    "why": "SEP money is due by the due date of the business's own return."
   }
  ],
  "a-farmers-income": [
   {
    "q": "Which schedule shows a farmer's income and costs?",
    "a": [
     "Schedule F",
     "Schedule C",
     "Schedule E",
     "Schedule J"
    ],
    "c": 0,
    "why": "Schedule F is for farming. Schedule C is for other one-owner businesses."
   },
   {
    "q": "A farmer sells an old milk cow she raised. Which form does that go on?",
    "a": [
     "Form 4797",
     "Schedule F",
     "Form 4835",
     "Form 943"
    ],
    "c": 0,
    "why": "Animals kept for milk, breeding or work are business property."
   },
   {
    "q": "A drought in a disaster area makes a cash-method farmer sell 70 calves. She usually sells 45. How many can wait until next year?",
    "a": [
     "25",
     "70",
     "45",
     "0"
    ],
    "c": 0,
    "why": "Only the extra animals can wait."
   },
   {
    "q": "A farmer sells his whole corn crop each year in the year he picks it. Hail ruins some, and insurance pays him. When is that income?",
    "a": [
     "In the year he gets the check",
     "The next year, if he chooses",
     "Never",
     "Over four years"
    ],
    "c": 0,
    "why": "It can wait only if more than half of the crop would usually be sold in a later year."
   }
  ],
  "a-farmers-tax-bill": [
   {
    "q": "Which form reports payroll taxes for farm workers?",
    "a": [
     "Form 943",
     "Form 941",
     "Form 944",
     "Form 945"
    ],
    "c": 0,
    "why": "Farms report farm workers' pay once a year, on Form 943."
   },
   {
    "q": "A land owner gets a share of the crop as rent, and doesn't help on the farm. Which form does it go on?",
    "a": [
     "Form 4835",
     "Schedule F",
     "Form 943",
     "Schedule C"
    ],
    "c": 0,
    "why": "There's no self-employment tax on it, because the owner doesn't help run it."
   },
   {
    "q": "Which schedule lets a farmer spread one great year's income over the three years before?",
    "a": [
     "Schedule J",
     "Schedule F",
     "Schedule SE",
     "Schedule D"
    ],
    "c": 0,
    "why": "It uses the earlier years' lower rates. The old returns don't change."
   },
   {
    "q": "A farmer sells farmland to another farmer, who will keep farming it. Which form lets the tax be paid over 4 years?",
    "a": [
     "Form 1062",
     "Form 4835",
     "Schedule J",
     "Form 943"
    ],
    "c": 0,
    "why": "Form 1062 is new. The land has to stay a farm for 10 years."
   },
   {
    "q": "A farmer uses Schedule J to spread $45,000 of farm income. How much is added to each earlier year?",
    "a": [
     "$15,000",
     "$45,000",
     "$22,500",
     "$9,000"
    ],
    "c": 0,
    "why": "One third goes to each of the three years before."
   },
   {
    "q": "A father owns a farm alone. He pays his 15-year-old son for real farm work. Does he hold back Social Security tax?",
    "a": [
     "No, his son is under 18",
     "Yes, like any worker",
     "Yes, but only half",
     "Only if he earns over $150"
    ],
    "c": 0,
    "why": "Pay to your own child under 18 is usually free of that tax."
   },
   {
    "q": "Most of a farmer's income is from farming. When is her one estimated payment for 2026 due?",
    "a": [
     "January 15, 2027",
     "April 15, 2026",
     "December 31, 2026",
     "March 15, 2027"
    ],
    "c": 0,
    "why": "She makes one payment by January 15, or files and pays it all by March 1."
   },
   {
    "q": "A farmer works on his own farm all year and makes a profit. Which schedule figures his Social Security and Medicare tax?",
    "a": [
     "Schedule SE",
     "Schedule J",
     "Schedule E",
     "Form 943"
    ],
    "c": 0,
    "why": "Farm profit counts as pay from working for yourself. Form 943 is for his workers."
   }
  ],
  "landlords-and-stuck-losses": [
   {
    "q": "A person rents out a house for the whole year. Which schedule shows the rent and the costs?",
    "a": [
     "Schedule E",
     "Schedule C",
     "Schedule F",
     "Schedule D"
    ],
    "c": 0,
    "why": "Normal rent goes on page 1 of Schedule E."
   },
   {
    "q": "Which form lists the rent and costs of a building owned by a partnership?",
    "a": [
     "Form 8825",
     "Schedule E",
     "Form 8582",
     "Form 4835"
    ],
    "c": 0,
    "why": "Form 8825 goes with Form 1065 or Form 1120-S. Schedule E is for people."
   },
   {
    "q": "A couple earns $200,000 and helps run a rental that loses $12,000. They have no passive income. How much can they deduct now?",
    "a": [
     "$0",
     "$12,000",
     "$25,000",
     "$6,000"
    ],
    "c": 0,
    "why": "The special allowance is gone once income reaches $150,000. The loss waits."
   },
   {
    "q": "A landlord pays the bank $12,000. Of that, $9,000 is interest. How much is a rental cost?",
    "a": [
     "$9,000",
     "$12,000",
     "$3,000",
     "$0"
    ],
    "c": 0,
    "why": "Paying back the loan itself isn't a cost. Only the interest is."
   },
   {
    "q": "A partnership rents out a building. When does its 2026 return go in, with Form 8825 attached?",
    "a": [
     "March 15, 2027",
     "April 15, 2027",
     "January 31, 2027",
     "September 15, 2027"
    ],
    "c": 0,
    "why": "Form 8825 goes in with Form 1065. Partnership returns are due March 15."
   }
  ],
  "the-vacation-cabin": [
   {
    "q": "A renter pays a $1,000 deposit. The landlord plans to give it back. How much is income now?",
    "a": [
     "$0",
     "$1,000",
     "$500",
     "$250"
    ],
    "c": 0,
    "why": "It becomes income only if the landlord keeps some of it."
   },
   {
    "q": "A cabin counts as a home. The rent was $8,000, and the rental share of the costs was $11,000. How much can be deducted this year?",
    "a": [
     "$8,000",
     "$11,000",
     "$3,000",
     "$0"
    ],
    "c": 0,
    "why": "The deduction stops at the rent. The other $3,000 waits for next year."
   }
  ]
 }
};
