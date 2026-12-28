// Made by studio/build_site.py from studio/deep1.py to deep4.py and reading1.txt to reading3.txt. Only the lesson page loads it.
window.DEEPER = {
 "pick-your-business-type": {
  "hook": "An LLC is a costume, not a tax type. Count the owners first, then look for a form.",
  "bold": [
   "sole proprietorship",
   "Two or more owners who run a business and share profit",
   "An LLC isn't a tax type",
   "Form 8832",
   "Form 2553",
   "qualified joint venture",
   "owners pay tax again on dividends"
  ],
  "points": [
   [
    "When sharing isn't a partnership",
    "Splitting costs, or just owning a building with someone and renting it out, doesn't make a partnership by itself. If the owners also give services to the tenants, like cleaning, it can be one. What matters is running a business together and sharing the profit."
   ],
   [
    "An LLC and payroll",
    "An LLC with one owner is ignored for income tax. But for payroll taxes and some excise taxes, it's treated as its own company. So it needs its own EIN and files its own payroll forms, if it has workers."
   ],
   [
    "Form 8832 dates",
    "Ask for a date outside these limits, and the rules move it to the limit. A new company's very first choice doesn't start the 60-month wait.",
    {
     "head": [
      "Rule",
      "Limit"
     ],
     "rows": [
      [
       "Earliest start date",
       "75 days before the form is filed"
      ],
      [
       "Latest start date",
       "12 months after the form is filed"
      ],
      [
       "Changing type again",
       "Usually a wait of 60 months"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Couples in community property states",
    "",
    {
     "head": [
      "An LLC owned as community property",
      "What the couple can choose"
     ],
     "rows": [
      [
       "Treat it as shared",
       "A partnership"
      ],
      [
       "Treat it as one spouse's",
       "A sole proprietorship"
      ]
     ],
     "note": "This is for couples in nine states, including California, Texas and Washington. It's separate from the qualified joint venture choice."
    }
   ],
   [
    "Businesses that are always corporations",
    "Some can't pick. A business formed under a state's corporation law is a corporation for tax, and so is an insurance company. An LLC has a choice, but a company with Inc. in its papers doesn't. It can still ask to be taxed as an S corporation."
   ],
   [
    "Tax-exempt groups",
    "A charity usually sends Form 1023 to ask for tax-exempt status. Many other groups use Form 1024 or 1024-A. Churches, and very small charities, may not have to apply. Lesson 32 has the details."
   ],
   [
    "The life of a business",
    "A type can change as a business grows. A sole proprietor who takes on a partner has a partnership. A partnership that turns into an LLC under state law usually stays the same partnership. Moving into a corporation is easy. Moving property back out of one can be taxed twice."
   ],
   [
    "Common trap",
    "The question says LLC, and one answer says Form 1120. Slow down. An LLC only files as a corporation if it asked to be one. Count the owners first, then look for Form 8832 or Form 2553."
   ]
  ],
  "ask": "What is it for federal income tax?",
  "tries": [
   [
    "Two sisters run a food truck and split the profit. Nothing is signed",
    "A partnership"
   ],
   [
    "One person owns an LLC and sends no forms",
    "It's ignored. The profit goes on the owner's Schedule C"
   ],
   [
    "An LLC with three owners wants to be taxed as an S corporation",
    "It sends Form 2553"
   ],
   [
    "A business changed its type last year and wants to change again. How long is the usual wait?",
    "60 months"
   ]
  ]
 },
 "the-new-business-calendar": {
  "hook": "Pass-throughs go first: March 15. Regular corporations follow: April 15. More time to file is never more time to pay.",
  "bold": [
   "due March 15",
   "file by April 15",
   "six more months to file",
   "It doesn't move the date to pay",
   "$260 for each owner",
   "due February 1, 2027",
   "$2,000 for 2026"
  ],
  "points": [
   [
    "When you need an EIN",
    "A business needs one if it has workers, or if it's a partnership or a corporation. A sole proprietor with no workers can often use a Social Security number. You need a new EIN if you turn a sole proprietorship into a corporation or partnership. You don't if you only change the name or address."
   ],
   [
    "Return due but no EIN yet",
    "File on time anyway. Write Applied For, and the date you applied, where the number goes. Don't put a Social Security number there. Applying online usually gives you the number right away. Form SS-4 is the paper way."
   ],
   [
    "A tax year of 52 or 53 weeks",
    "A business can pick a tax year of 52 or 53 weeks. It always ends on the same day of the week, like the last Saturday of a month. Stores like it, because every year ends on the same kind of day."
   ],
   [
    "Short tax years",
    "A business that starts or closes partway through the year has a short tax year. A calendar-year corporation that starts on July 1 files for July 1 to December 31. It didn't exist the whole year, so it doesn't need permission."
   ],
   [
    "The partnership's required year",
    "",
    {
     "head": [
      "Try this first to last",
      "The year to use"
     ],
     "rows": [
      [
       "1. Partners who own more than half share a tax year",
       "That year"
      ],
      [
       "2. If not, all partners with 5% or more share one",
       "That year"
      ],
      [
       "3. If not",
       "The year that puts off the least income (least aggregate deferral)"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Choosing a different year",
    "A partnership or S corporation can sometimes pick another year under section 444, with Form 8716. The year usually can't put off income by more than 3 months, and the business may owe a payment. Or it can show a real business reason, such as a natural busy season."
   ],
   [
    "Penalties on a late corporate return",
    "These are for a regular corporation. The smallest penalty is for returns due in 2027.",
    {
     "head": [
      "What's late",
      "Cost"
     ],
     "rows": [
      [
       "Filing",
       "5% of the unpaid tax for each month, up to 25%"
      ],
      [
       "Filing more than 60 days late",
       "At least $535 or all of the tax, whichever is smaller"
      ],
      [
       "Paying",
       "0.5% a month"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Using April 15 for everything. Count from the end of the tax year. Partnerships and S corporations get until the 15th day of the 3rd month. Regular corporations get until the 15th day of the 4th month."
   ]
  ],
  "ask": "Work out the date or the penalty",
  "tries": [
   [
    "A calendar-year partnership gets extra time with Form 7004. When is its return due?",
    "September 15"
   ],
   [
    "A regular corporation's tax year ends September 30. When is its return due?",
    "January 15"
   ],
   [
    "An S corporation with 3 owners files its 2026 return 2 months late",
    "3 x $260 x 2 = $1,560"
   ],
   [
    "It made no profit and owed no tax. Does the penalty go away?",
    "No. It's charged even if no tax is due"
   ]
  ]
 },
 "hobby-or-business": {
  "hook": "A hobby pays tax on the way in and gets nothing on the way out.",
  "bold": [
   "A hobby can't create a loss you can use",
   "Hobby income is still taxed",
   "hobby costs can't be deducted",
   "No single factor decides",
   "at least 3 of the last 5 years",
   "Losing money doesn't prove it's a hobby"
  ],
  "points": [
   [
    "The full list of clues",
    "The IRS looks at how businesslike you are, your skill or your advisers' skill, your time and effort, and whether things you own may go up in value. It also looks at your success in other businesses, your past profits and losses, any profit you did make, your other income, and how much of it is for fun."
   ],
   [
    "Horses get a different rule",
    "The horse rule covers breeding, training, showing and racing.",
    {
     "head": [
      "Activity",
      "Profit years needed to be presumed a business"
     ],
     "rows": [
      [
       "Horses",
       "2 of the last 7"
      ],
      [
       "Almost everything else",
       "3 of the last 5"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Asking for more time",
    "Someone just starting out can ask the IRS to wait until five years are over before deciding, or seven for horses. The catch is that it also gives the IRS more time to check those years."
   ],
   [
    "What a hobby can still use",
    "",
    {
     "head": [
      "Cost",
      "Can a hobby still use it?"
     ],
     "rows": [
      [
       "Cost of the things sold",
       "Usually. It comes off sales first, because it isn't a deduction"
      ],
      [
       "Mortgage interest and property tax",
       "Yes, on Schedule A, with its usual limits"
      ],
      [
       "Ads, supplies and travel",
       "No"
      ]
     ],
     "note": ""
    }
   ],
   [
    "No self-employment tax",
    "Hobby income isn't from a business, so it's usually not hit with self-employment tax. That's the one small bright side of losing the case."
   ],
   [
    "Who these limits cover",
    "The hobby loss rule covers individuals, partnerships, estates, trusts and S corporations. It doesn't cover regular corporations. For a partnership or an S corporation, the test is made for the business itself, not owner by owner."
   ],
   [
    "Big income somewhere else",
    "Someone with a large salary who loses money on a farm or a boat every year gets a closer look. The losses save a lot of tax. That's only one clue, though. It doesn't settle the question by itself."
   ],
   [
    "Common trap",
    "An answer says you can deduct hobby costs up to hobby income. That was the old rule. Now an individual reports all the income and deducts none of these costs, and that's permanent."
   ]
  ],
  "ask": "Dee makes candles as a hobby. She sells $1,800 of them. The ones she sold cost $700 to make, and her booth cost $300",
  "tries": [
   [
    "How much ends up in her income?",
    "$1,800 - $700 = $1,100"
   ],
   [
    "How much of the booth can she deduct?",
    "$0"
   ],
   [
    "Where does the income go on her return?",
    "Schedule 1, as other income"
   ],
   [
    "Next she makes a profit 3 years out of 5. What changes?",
    "The law presumes it's a business. The IRS can still argue"
   ]
  ]
 },
 "starting-a-partnership": {
  "hook": "Property walks in with its old basis on its back. Work walks in and gets taxed.",
  "bold": [
   "no gain or loss is taxed",
   "takes over the partner's basis",
   "goes to the partner who put it in",
   "the part the other partners now carry comes off",
   "taxed at its fair market value",
   "A profits interest received for work usually isn't taxed",
   "personally responsible"
  ],
  "points": [
   [
    "What the partnership gets",
    "The partnership's basis in property is what the partner's basis was. It also takes over the partner's holding period. So land a partner held for five years is already long-term when it goes in."
   ],
   [
    "Keeping track of the old gain",
    "The gain or loss that was already in the property on the day it went in has to be followed. When the partnership sells it, that part goes to the partner who put it in. Depreciation is also shared in a way that makes up for the difference."
   ],
   [
    "The seven-year rules",
    "If the partnership gives the property to another partner within 7 years, the partner who put it in is taxed on the old gain. The same can happen if that partner gets different property within 7 years."
   ],
   [
    "A sale in disguise",
    "Suppose a partner puts in land, and gets cash back. The time between the two decides what the law presumes. The partner can show facts that prove it wrong.",
    {
     "head": [
      "Cash comes back",
      "The law presumes"
     ],
     "rows": [
      [
       "Within 2 years",
       "It was really a sale"
      ],
      [
       "After more than 2 years",
       "It wasn't a sale"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Some things stay ordinary",
    "If a partner puts in unpaid customer bills, the partnership's income from them is always ordinary. If the partner's inventory goes in, gain or loss is ordinary for the next 5 years, even if the partnership treats it differently."
   ],
   [
    "Profits interest exceptions",
    "A profits interest can be taxed right away in three cases. The income is nearly certain, like from high-quality bonds. Or the partner sells it within 2 years. Or it's a limited share of a publicly traded partnership."
   ],
   [
    "When it's a loan that's too big",
    "If the partner's debt is much bigger than the property's basis, the part the others take on can be more than that basis. Then the basis is zero, and the extra is a gain. Here's a $12,000 loan on property with an $8,000 basis, when the others now carry 80%.",
    {
     "head": [
      "Step",
      "Amount"
     ],
     "rows": [
      [
       "Debt the others take on",
       "80% x $12,000 = $9,600"
      ],
      [
       "The partner's basis",
       "$0, since it can't go below zero"
      ],
      [
       "Taxed gain",
       "$9,600 - $8,000 = $1,600"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Using the property's value for basis. Value matters for who owns how much. Basis starts from the partner's own tax basis. Read the question twice to see which number it wants."
   ]
  ],
  "ask": "Kim puts in land with a $32,000 basis, worth $50,000. She's one of three equal partners. Later, the partnership sells it for $56,000",
  "tries": [
   [
    "What was the partnership's basis in the land?",
    "$32,000, the same as Kim's"
   ],
   [
    "What's the whole gain?",
    "$56,000 - $32,000 = $24,000"
   ],
   [
    "How much of it was there before the land went in?",
    "$50,000 - $32,000 = $18,000. That's all Kim's"
   ],
   [
    "The rest is split three ways. What's Kim's total?",
    "$18,000 + $2,000 = $20,000"
   ]
  ]
 },
 "taxed-on-money-you-never-got": {
  "hook": "You're taxed on your slice of the pie, even if you leave it in the oven.",
  "bold": [
   "usually pays no income tax",
   "Schedule K-1",
   "taxed in the year the partnership earns it",
   "A guaranteed payment",
   "General partners usually owe self-employment tax",
   "only on guaranteed payments for services",
   "listed separately on the K-1"
  ],
  "points": [
   [
    "Who files what",
    "The partnership files Form 1065 and gives each partner a K-1. A partner who's a person usually reports business income on Schedule E, page 2, and self-employment income on Schedule SE."
   ],
   [
    "A promise of a minimum",
    "Say a partner gets 30% of income, but never less than $8,000. The guaranteed payment is only what's needed to reach the minimum.",
    {
     "head": [
      "30% comes to",
      "Guaranteed payment",
      "Partner gets"
     ],
     "rows": [
      [
       "$5,000",
       "$8,000 - $5,000 = $3,000",
       "$8,000"
      ],
      [
       "$9,000",
       "None at all",
       "$9,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "When a guaranteed payment is taxed",
    "The partner reports it for the partnership's tax year in which the partnership deducts it. That can be a different year from when the cash shows up. The partner is not an employee, so it isn't on a W-2."
   ],
   [
    "Buying and selling with your partnership",
    "This applies if you own more than 50%, counting close family.",
    {
     "head": [
      "The sale makes a",
      "What happens"
     ],
     "rows": [
      [
       "Loss",
       "It isn't allowed"
      ],
      [
       "Gain",
       "It may be ordinary income, if the property won't be a capital asset for the buyer"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Family gifts of a share",
    "These rules matter when equipment, land or money earns most of the income. Buying a share from a spouse, parent, grandparent, child or grandchild is treated like getting it as a gift. In a business that runs mostly on people's work, a family member has to really take part."
   ],
   [
    "Real partners in a family",
    "The IRS checks if a family member truly owns the share. Can they sell it or use the income? Do they have a say? Being called a partner on paper isn't enough."
   ],
   [
    "Special splits",
    "Partners don't have to share everything in the same way. The agreement can give one partner more of an item. But the split needs a real effect on the money, not just on the tax. Otherwise, the IRS uses each partner's true share."
   ],
   [
    "Common trap",
    "The question tells you how much cash a partner took out. It's usually there to fool you. Income is the partner's share of profit, plus any guaranteed payment. The cash only matters for basis."
   ]
  ],
  "ask": "Eve is a 20% partner who helps run the business. It pays her $15,000 for work no matter what. After that, it earns $70,000. She takes out $4,000 of cash",
  "tries": [
   [
    "What's her share of the profit?",
    "20% x $70,000 = $14,000"
   ],
   [
    "How much income does she report in all?",
    "$14,000 + $15,000 = $29,000"
   ],
   [
    "How much does the $4,000 of cash add to her income?",
    "$0"
   ],
   [
    "Which schedule shows her business income?",
    "Schedule E, page 2"
   ]
  ]
 },
 "a-partners-basis": {
  "hook": "Basis is a bucket. Income and debt fill it, payouts and losses drain it, and it never goes below empty.",
  "bold": [
   "your share of partnership debt",
   "It can't go below zero",
   "It carries forward until you have basis again",
   "more than your basis is taxed as a gain",
   "at-risk limit",
   "passive activity limit"
  ],
  "points": [
   [
    "Everything that raises basis",
    "More money or property you put in. Your share of taxable income, and of tax-free income, like city bond interest. An increase in your share of partnership debt. Taking on some of the partnership's debt yourself."
   ],
   [
    "Everything that lowers basis",
    "Money and the basis of property you're given. Your share of losses, of costs that can't be deducted, like fines, and of Section 179. And a decrease in your share of debt. Basis stops at zero."
   ],
   [
    "Who gets the debt in their basis",
    "",
    {
     "head": [
      "Debt",
      "Who'd have to pay?",
      "Whose basis goes up?"
     ],
     "rows": [
      [
       "Recourse",
       "Somebody, personally",
       "The partner who'd have to pay"
      ],
      [
       "Nonrecourse",
       "Nobody",
       "It's usually shared the way profit is shared"
      ]
     ],
     "note": ""
    }
   ],
   [
    "A limited partner and debt",
    "A limited partner usually has no share of recourse debt, because they'd never have to pay it. That changes if they guarantee the loan or lend the money themselves."
   ],
   [
    "Debt that doesn't count",
    "A cash-method partnership's unpaid regular bills don't add to anyone's basis. The debt has to raise the basis of something the partnership owns, give it a deduction now, or pay for a cost that can't be deducted."
   ],
   [
    "Getting property instead of cash",
    "When a partner takes out property, there's usually no gain. The partner takes over the partnership's basis in it, but never more than their own basis, after any cash."
   ],
   [
    "The order at year-end",
    "Basis is usually figured at the end of the partnership's year. This order helps keep payouts from being taxed.",
    {
     "head": [
      "Order",
      "What to do"
     ],
     "rows": [
      [
       "1",
       "Add income"
      ],
      [
       "2",
       "Take off payouts"
      ],
      [
       "3",
       "Take off losses"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Forgetting the debt. If a question says a partnership borrowed money or paid a loan off, each partner's basis changes, even though nobody put in or took out a dollar."
   ]
  ],
  "ask": "Ray and a friend are equal general partners. Ray's basis starts at $16,000. His share of income is $6,000, and he takes out $8,000",
  "tries": [
   [
    "What's his basis after income?",
    "$16,000 + $6,000 = $22,000"
   ],
   [
    "And after the payout?",
    "$22,000 - $8,000 = $14,000"
   ],
   [
    "The partnership borrows $30,000, and each would have to repay half. How much does that add?",
    "$30,000 / 2 = $15,000"
   ],
   [
    "What's his ending basis?",
    "$14,000 + $15,000 = $29,000"
   ]
  ]
 },
 "leaving-a-partnership": {
  "hook": "When you sell your share, the debt you leave behind counts as money in your pocket.",
  "bold": [
   "cash plus any partnership debt they're freed from",
   "unrealized receivables and inventory is ordinary income",
   "The rest is usually capital gain",
   "closes for that partner",
   "If only one owner is left",
   "tested partner by partner"
  ],
  "points": [
   [
    "Inventory: selling versus a payout",
    "Inventory can be a hot asset, which makes part of the gain ordinary. It depends on how the partner leaves.",
    {
     "head": [
      "The partner",
      "When inventory counts"
     ],
     "rows": [
      [
       "Sells the share",
       "Always"
      ],
      [
       "Gets a payout from the partnership",
       "Only if it's worth more than 120% of its basis"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Reporting the sale",
    "The partner tells the partnership about a sale involving hot assets within 30 days, or by January 15 of the next year if that's sooner. The partnership then files Form 8308 with its return, and gives copies to the buyer and the seller."
   ],
   [
    "Payments when a partner retires",
    "",
    {
     "head": [
      "Payments to a retiring partner",
      "How they're taxed"
     ],
     "rows": [
      [
       "For the partner's share of property",
       "As a payout, only on the part above basis"
      ],
      [
       "Everything else",
       "As a share of income or a guaranteed payment. That's ordinary income"
      ]
     ],
     "note": ""
    }
   ],
   [
    "When can you have a loss?",
    "A partner has a loss on a payout only if it ends the whole interest, and only if they got nothing but money, unpaid customer bills and inventory. If they got other property, it takes on the leftover basis instead."
   ],
   [
    "When a partner dies",
    "The partner's tax year with the partnership ends on the date of death. Income up to that day goes on the final return. After that, it belongs to the estate or whoever gets the share. Their basis is usually the share's value on the date of death."
   ],
   [
    "Changing basis inside",
    "A new partner who pays more than the old basis can lose out on depreciation. The partnership can make a choice, called a Section 754 election, that adjusts the basis of its property for that partner. Once made, it covers later transfers, too."
   ],
   [
    "The final return",
    "When a partnership ends, its tax year ends that day. The return is due by the 15th day of the 3rd month after that. A partnership that only turns into an LLC taxed as a partnership hasn't ended."
   ],
   [
    "Common trap",
    "Leaving out the debt. Debt the seller gets rid of is part of the price. Someone who sells for $10,000 cash and is freed from $15,000 of debt has really received $25,000."
   ]
  ],
  "ask": "Omar sells his share for $30,000 of cash and is freed from $8,000 of debt. His basis is $20,000. His share of unpaid bills is $5,000, with zero basis",
  "tries": [
   [
    "How much did he really get?",
    "$30,000 + $8,000 = $38,000"
   ],
   [
    "What's the whole gain?",
    "$38,000 - $20,000 = $18,000"
   ],
   [
    "How much is ordinary?",
    "$5,000"
   ],
   [
    "How much is capital gain?",
    "$18,000 - $5,000 = $13,000"
   ]
  ]
 },
 "the-partnership-return": {
  "hook": "No tax isn't no return. It's $260 for every partner, every month it's late.",
  "bold": [
   "15th day of the 3rd month",
   "$260 per partner",
   "Anyone who was a partner at any time in the year counts",
   "10 or fewer individuals",
   "the partnership representative alone",
   "100 or fewer partners",
   "A trust or a partnership as a partner blocks it"
  ],
  "points": [
   [
    "Who has to file",
    "Almost every U.S. partnership files Form 1065, even if it lost money. The exception is a partnership that had no income, and no costs that count as deductions or credits, for the whole year."
   ],
   [
    "The K-1 has its own penalty",
    "Each K-1 that isn't given to a partner on time, or that's wrong, can cost the partnership more. It's a separate penalty from the late return. So one missed deadline can lead to two bills."
   ],
   [
    "A clean record can help",
    "Starting with 2025 returns, the IRS usually skips the late filing penalty by itself, if the same kind of return was filed on time for the last three years. It's called Automatic Exemption from Penalty. It takes the place of an older one you had to ask for, called First Time Abate."
   ],
   [
    "What counts as opting out",
    "The partnership makes the choice on a Form 1065 that's on time, counting extensions. It attaches Schedule B-2, lists every partner, and tells the partners within 30 days. It has to choose again each year."
   ],
   [
    "S corporations as partners",
    "An S corporation can be a partner without blocking the opt-out. But then every one of its owners counts toward the 100, too.",
    {
     "head": [
      "One S corporation with 40 owners",
      "Counts as"
     ],
     "rows": [
      [
       "The S corporation itself",
       "1"
      ],
      [
       "Its owners",
       "40"
      ],
      [
       "Total",
       "40 + 1 = 41"
      ]
     ],
     "note": ""
    }
   ],
   [
    "If no representative is named",
    "The IRS can pick one. The person has to be able to meet in the U.S., and needs a U.S. address, phone number and tax ID number. If the representative is a company, it must name a real person to act for it."
   ],
   [
    "Paying the audit bill",
    "",
    {
     "head": [
      "Choice",
      "Who pays the audit bill"
     ],
     "rows": [
      [
       "The partnership pays",
       "Today's partners, through the partnership"
      ],
      [
       "Push out the changes, within 45 days of the final notice",
       "The people who were partners in the year that was checked"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Counting only today's partners for the late penalty. Everyone who was a partner at any time in the year counts, including someone who left and the person who took their place."
   ]
  ],
  "ask": "A partnership had 5 partners in 2026. In June, one left and someone new came in. The return is 3 months late, and there's no relief",
  "tries": [
   [
    "How many partners count for the penalty?",
    "5 + 1 = 6"
   ],
   [
    "How much is the penalty?",
    "6 x $260 x 3 = $4,680"
   ],
   [
    "After how many months does it stop growing?",
    "12"
   ],
   [
    "The partnership lost money. Does it still have to file?",
    "Yes"
   ]
  ]
 },
 "starting-a-corporation": {
  "hook": "80% in, no tax now. Work buys stock, but it doesn't buy a seat in the 80% club.",
  "bold": [
   "control at least 80% right after",
   "Stock given only for services isn't given for property",
   "old basis in the property",
   "Gain is taxed up to the value of the boot",
   "a loss isn't allowed",
   "Debt that's more than total basis is taxed as a gain"
  ],
  "points": [
   [
    "Counting the 80 percent",
    "The group needs at least 80% of all votes, and at least 80% of the shares of each kind of nonvoting stock. It's measured right after the trade. A plan to sell the shares right away to somebody outside the group can break it."
   ],
   [
    "Property and work together",
    "Someone who puts in real property along with work can count all of their stock toward the 80%. But the property can't be tiny compared with the stock they get for work. The stock for work is still taxed as pay."
   ],
   [
    "What counts as property",
    "Money, equipment, buildings, patents and most customer bills count. Work, whether past or future, doesn't. Neither does some debt the corporation owes you."
   ],
   [
    "The owner's stock basis",
    "Here's an owner who puts in equipment and gets stock plus $4,000 of cash. The corporation also takes over a $10,000 debt. Other property you get counts at its value, the same way cash does.",
    {
     "head": [
      "Step",
      "Example"
     ],
     "rows": [
      [
       "Start with the basis of what you put in",
       "$35,000"
      ],
      [
       "Add any gain you were taxed on",
       "$35,000 + $4,000 = $39,000"
      ],
      [
       "Subtract the cash and other property you got",
       "$39,000 - $4,000 = $35,000"
      ],
      [
       "Subtract debt the corporation took over",
       "$35,000 - $10,000 = $25,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Debt that spoils the deal",
    "",
    {
     "head": [
      "Debt the corporation takes over",
      "How it's treated"
     ],
     "rows": [
      [
       "The usual case",
       "It isn't treated as cash"
      ],
      [
       "The main reason was to avoid tax, or there was no real business reason",
       "All of it is treated as cash"
      ],
      [
       "It's more than the total basis",
       "The extra is taxed as a gain in any case"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Losses going in",
    "A loss can't be deducted in this kind of trade, even with boot. If property worth less than its basis goes in, the corporation may have to lower its basis to value. It can agree with the owner to lower the stock's basis instead."
   ],
   [
    "Preferred stock can be boot",
    "Some preferred stock acts more like a loan, because it can be cashed in within 20 years. It's called nonqualified preferred stock, and it's treated as boot."
   ],
   [
    "Common trap",
    "The company's basis and the owner's basis aren't today's value. If nothing's taxed, both start from the old basis. That means the same gain can be taxed twice later, once for the company and once for the owner."
   ]
  ],
  "ask": "Sam puts a truck into his new corporation. Its basis is $20,000, and it's worth $34,000. He gets all of the stock and $6,000 of cash",
  "tries": [
   [
    "What's the gain on the truck?",
    "$34,000 - $20,000 = $14,000"
   ],
   [
    "How much of it is taxed now?",
    "$6,000, the cash"
   ],
   [
    "What's his basis in the stock?",
    "$20,000 + $6,000 - $6,000 = $20,000"
   ],
   [
    "What's the corporation's basis in the truck?",
    "$20,000 + $6,000 = $26,000"
   ]
  ]
 },
 "the-corporations-own-tax-bill": {
  "hook": "A corporation pays a flat 21%, and its last payment for the year is due before New Year's, on December 15.",
  "bold": [
   "flat 21%",
   "50% of dividends",
   "65% if it owns 20% or more",
   "over 1% of taxable income",
   "only up to 10%",
   "controlled group",
   "expects to owe $500 or more",
   "4th, 6th, 9th and 12th months"
  ],
  "points": [
   [
    "Holding stock long enough",
    "To deduct a dividend, the corporation has to own the stock long enough around the dividend date. Buying stock just to grab a dividend doesn't work.",
    {
     "head": [
      "Stock",
      "Own it for more than"
     ],
     "rows": [
      [
       "Most stock",
       "45 days"
      ],
      [
       "Some preferred stock",
       "90 days"
      ]
     ],
     "note": ""
    }
   ],
   [
    "A limit on the dividend deduction",
    "The deduction usually can't be more than 50% or 65% of taxable income. But if the full deduction creates or adds to a net operating loss, that limit doesn't apply. The exam likes this odd exception."
   ],
   [
    "More about charity gifts",
    "Gifts over the 10% ceiling carry forward for 5 years. The 1% that's lost to the floor carries forward only if the year's gifts were over the ceiling. An accrual-method corporation can deduct a gift its board approved this year, if it pays by the due date of the return, not counting extensions."
   ],
   [
    "Two kinds of controlled group",
    "In a parent and subsidiary group, one corporation owns at least 80% of another. In a brother and sister group, five or fewer people own the corporations. For most limits, they need more than 50% together, counting only what each person owns in every one of them."
   ],
   [
    "What the group shares",
    "One $250,000 amount for the accumulated earnings tax, or $150,000 if any member is in certain service fields. One Section 179 limit. And one $1,000,000 test for being a large corporation. The members can agree on how to split them."
   ],
   [
    "Figuring estimated tax",
    "Each payment is usually a fourth of this year's tax, or of last year's.",
    {
     "head": [
      "Corporation",
      "Can it use last year's tax?"
     ],
     "rows": [
      [
       "$1,000,000 or more of taxable income in any of the last 3 years",
       "Only for the first payment"
      ],
      [
       "Last year's tax was zero",
       "No"
      ],
      [
       "Most others",
       "Yes"
      ]
     ],
     "note": ""
    }
   ],
   [
    "The minimum tax credit",
    "Very large corporations, with average profit over $1 billion, can owe a 15% minimum tax on book profit. What they pay above the regular tax becomes a credit for later years. It's figured on Form 8827, and it never expires."
   ],
   [
    "Common trap",
    "December 15, not January 15. A corporation's fourth payment comes before the year ends. January 15 is for individuals."
   ]
  ],
  "ask": "A corporation has $400,000 of income for the gift limits, and it gives $30,000 to charity. It also owns 25% of a U.S. company that pays it an $8,000 dividend",
  "tries": [
   [
    "How much of the gifts does the 1% floor take away?",
    "1% x $400,000 = $4,000"
   ],
   [
    "How much of the gifts can it deduct?",
    "$30,000 - $4,000 = $26,000"
   ],
   [
    "How much of the dividend can it usually deduct?",
    "65% x $8,000 = $5,200"
   ],
   [
    "Another year, its taxable income is $150,000. How much is the tax?",
    "21% x $150,000 = $31,500"
   ]
  ]
 },
 "getting-money-out": {
  "hook": "Three buckets, always in order: dividend, then basis, then gain.",
  "bold": [
   "current and accumulated earnings and profits",
   "The corporation can't deduct it",
   "lowers the shareholder's basis",
   "the rest is taxed as a gain",
   "treated as distributions",
   "shrinks in a real way",
   "20% accumulated earnings tax"
  ],
  "points": [
   [
    "This year's profit comes first",
    "Payouts use up this year's earnings and profits first, and then the earnings saved from before. So a payout can be a dividend in a good year, even if the company lost money in all the years before it."
   ],
   [
    "Earnings and profits isn't cash",
    "It starts with taxable income, and then changes it. Tax-free interest is added. Federal income tax and fines are taken off. So it can be very different from taxable income, and from the money in the bank."
   ],
   [
    "Paying out property",
    "The payout is the property's value, minus any debt that goes with it.",
    {
     "head": [
      "The property is worth",
      "What the company does"
     ],
     "rows": [
      [
       "More than its basis",
       "It's taxed as if it had sold the property"
      ],
      [
       "Less than its basis",
       "It can't deduct the loss"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Stock dividends",
    "Getting more shares of the same company usually isn't taxed. You spread your old basis over all of the shares. But if any owner can choose cash instead, it's taxed to everybody."
   ],
   [
    "The buyback tests",
    "Pass either one, and it's a sale. Shares owned by your spouse, children, grandchildren and parents usually count as yours.",
    {
     "head": [
      "Test",
      "What it takes"
     ],
     "rows": [
      [
       "You're all the way out",
       "You sell every share"
      ],
      [
       "Your part shrinks enough",
       "You end up with less than half of the votes, and less than 80% of the percentage you had before"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Closing the company",
    "Owners compare what they get with their stock basis, and it's usually a capital gain or loss. The corporation files Form 966 within 30 days of deciding to close. If a parent company owns 80% or more of the one that's closing, usually neither one is taxed."
   ],
   [
    "Closely held companies",
    "A corporation is closely held if five or fewer people own more than half of it. If at least 60% of its income is also things like dividends, interest and rent, it can be a personal holding company. That's a 20% tax on income it doesn't pay out."
   ],
   [
    "Common trap",
    "Starting with basis. Always use up earnings and profits first. If a question gives no earnings and profits number, look for one, because you can't tell what's a dividend without it."
   ]
  ],
  "ask": "A corporation has $12,000 of earnings and profits. It pays its only owner $30,000. The owner's stock basis is $10,000",
  "tries": [
   [
    "How much is a dividend?",
    "$12,000"
   ],
   [
    "How much is a tax-free return of basis?",
    "$10,000"
   ],
   [
    "How much is a gain?",
    "$30,000 - $12,000 - $10,000 = $8,000"
   ],
   [
    "How much can the corporation deduct?",
    "$0"
   ]
  ]
 },
 "one-share-too-many": {
  "hook": "100 owners, one class of stock, all the right kind of people. One bad share ends it that day.",
  "bold": [
   "taxed once",
   "no more than 100 owners",
   "one class of stock",
   "Partnerships, corporations and nonresident aliens can't own shares",
   "every owner's consent",
   "S status ends that same day",
   "waits five years"
  ],
  "points": [
   [
    "Who counts as one owner",
    "A married couple counts as one owner. So can a whole family: people who share an ancestor, their spouses and former spouses, and their estates. The shared ancestor can't be more than six generations back."
   ],
   [
    "Which trusts can own shares",
    "One odd exception: a nonresident alien can be a beneficiary of an ESBT.",
    {
     "head": [
      "Trust",
      "What to know"
     ],
     "rows": [
      [
       "Grantor trust",
       "One U.S. citizen or resident must be treated as owning all of it"
      ],
      [
       "Trust set up by a will",
       "For two years after it gets the stock"
      ],
      [
       "Voting trust",
       "It can own shares"
      ],
      [
       "QSST and ESBT",
       "Each needs its own election"
      ]
     ],
     "note": ""
    }
   ],
   [
    "A late Form 2553",
    "The IRS can accept a late form if there was a good reason. Usually it must arrive within 3 years and 75 days of the date S status was supposed to start, and everyone must have acted as if the company was already an S corporation."
   ],
   [
    "Splitting the year",
    "When S status ends partway through a year, income is usually divided by the number of days in each part. The company and its owners can agree to use the actual books for each part instead. Both returns are due on the date the regular corporate return is due."
   ],
   [
    "Ending it on purpose",
    "Owners with more than half of all the shares must agree, and nonvoting shares count. These dates are for a calendar-year company.",
    {
     "head": [
      "The revocation is made",
      "It starts"
     ],
     "rows": [
      [
       "By March 15",
       "It can go back to January 1"
      ],
      [
       "After March 15",
       "The next January 1, unless it names a later date"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Too much passive income",
    "An S corporation that used to be a regular one can lose its status another way. It happens after three years in a row with old regular-corporation profits still inside, and more than 25% of gross receipts from passive income, like rent, interest and dividends."
   ],
   [
    "Asking for relief",
    "For a wrong owner, the company sends the IRS a ruling request. It has to show the mistake was an accident and was fixed within a reasonable time after it was found. The company and everyone who owned shares then must agree to any changes the IRS wants."
   ],
   [
    "Common trap",
    "The end date is the day the rule was broken, not the start or end of the year. But don't mix this up with a revocation, which can go back to the first day of the year."
   ]
  ],
  "ask": "A calendar-year S corporation is watching its rules",
  "tries": [
   [
    "A partnership buys one share on July 9. When does S status end?",
    "July 9, the same day"
   ],
   [
    "It has 90 owners and adds 4 more people from Texas. Is that all right?",
    "Yes. The limit is 100"
   ],
   [
    "A U.S. couple both own shares. How many owners is that?",
    "One"
   ],
   [
    "Another company wants to be an S corporation for all of 2027. What's the last day to send Form 2553?",
    "March 15, 2027"
   ]
  ]
 },
 "owning-an-s-corporation": {
  "hook": "Partners get basis from the bank's loan. S corporation owners don't. They have to lend their own money.",
  "bold": [
   "It isn't self-employment income",
   "reasonable pay before other payouts",
   "tax-free up to stock basis",
   "money the owner personally lent the company",
   "A guarantee adds nothing",
   "more than 2%",
   "tested at the company level"
  ],
  "points": [
   [
    "What fair pay depends on",
    "The IRS looks at training and experience, duties, time spent, what similar businesses pay, and past dividends. It also asks where the money comes from. If it's mostly the owner's own work, more of it should be wages."
   ],
   [
    "The order for basis",
    "",
    {
     "head": [
      "Order",
      "What to do"
     ],
     "rows": [
      [
       "1",
       "Add income"
      ],
      [
       "2",
       "Take off payouts"
      ],
      [
       "3",
       "Take off costs that can't be deducted"
      ],
      [
       "4",
       "Take off losses"
      ]
     ],
     "note": "That's why a payout early in a loss year can still be tax-free."
    }
   ],
   [
    "What gets its own line",
    "Just like a partnership, an S corporation lists some items by themselves. Charity gifts, interest, dividends, capital gains, Section 179 and rental income are examples. Each owner uses their own limits."
   ],
   [
    "Rebuilding a loan's basis",
    "Losses use up stock basis first, and then loan basis. Later, new income fills up the loan basis first, for loans it was used on. If the company pays the loan back before that, part of the payment is income to the owner."
   ],
   [
    "Payouts with old earnings inside",
    "This is for a company that used to be a regular corporation. S profits are tracked in the accumulated adjustments account.",
    {
     "head": [
      "Payouts come from",
      "Taxed?"
     ],
     "rows": [
      [
       "1. S profits",
       "No, up to basis"
      ],
      [
       "2. Old earnings from regular years",
       "Yes, as a dividend"
      ],
      [
       "3. More basis",
       "No, until it's used up"
      ]
     ],
     "note": ""
    }
   ],
   [
    "When the company itself pays tax",
    "An S corporation that used to be a regular one can owe tax on built-in gains, if it sells old property within 5 years. It can also owe tax on too much passive income, while old earnings are still inside."
   ],
   [
    "Stock for work",
    "An owner who gets shares for work is taxed on their value as pay. That amount becomes the basis in the stock. It works the same way as stock for work in a regular corporation."
   ],
   [
    "Common trap",
    "Mixing up the two kinds of businesses. In a partnership, a share of the bank's loan adds to basis. In an S corporation, it never does. Only the owner's own loan to the company counts."
   ]
  ],
  "ask": "Tia owns all of an S corporation. Her stock basis is $9,000. She lent it $5,000 and guaranteed a $20,000 bank loan. This year it loses $16,000",
  "tries": [
   [
    "How much basis does the guarantee add?",
    "$0, until she pays on it"
   ],
   [
    "What's her total basis for losses?",
    "$9,000 + $5,000 = $14,000"
   ],
   [
    "How much of the loss has to wait?",
    "$16,000 - $14,000 = $2,000"
   ],
   [
    "Which basis does the loss use up first?",
    "Her stock basis, then the loan"
   ]
  ]
 },
 "what-counts-as-business-income": {
  "hook": "If it makes you richer, it's probably income. Over $10,000 in cash? Tell the IRS in 15 days.",
  "bold": [
   "Barter counts at fair market value",
   "more than $10,000 in cash",
   "within 15 days",
   "by January 31 of the next year",
   "Canceled debt is usually income",
   "Form 982",
   "aren't income"
  ],
  "points": [
   [
    "What counts as cash on Form 8300",
    "The checks in the second row count when they pay for things like a car, a boat, jewelry, art or a trip.",
    {
     "head": [
      "Payment",
      "Is it cash?"
     ],
     "rows": [
      [
       "Bills and coins",
       "Always, from any country"
      ],
      [
       "Cashier's check, money order, bank draft or traveler's check",
       "It can be, if it's for $10,000 or less"
      ],
      [
       "Personal check",
       "Never"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Forms 8300 and penalties",
    "Get the buyer's name, address and taxpayer number. If a business has to e-file at least 10 other information returns in the year, like W-2s and 1099s, it has to e-file Form 8300, too. Ignoring the rule on purpose costs at least $25,000 for each form. If a deal just looks suspicious, the business can report it, but it doesn't tell the customer."
   ],
   [
    "Form 1099-K is not the whole story",
    "A payment app or card company may send Form 1099-K. It shows the total before fees, refunds and sales tax. Report all of your real income, and then deduct the fees. You owe tax on income even if no form ever comes."
   ],
   [
    "Which canceled debt can be left out",
    "Section 108 has a list: bankruptcy, insolvency, certain farm debt, and certain debt on business real estate. The real estate rule isn't for regular corporations. Bankruptcy comes first, if more than one fits."
   ],
   [
    "The price of leaving it out",
    "When you leave canceled debt out of income, you usually shrink other tax breaks by the same amount. You report it on Form 982. You can choose to lower the basis of depreciable property first.",
    {
     "head": [
      "Order",
      "What shrinks"
     ],
     "rows": [
      [
       "First",
       "Net operating losses"
      ],
      [
       "Next",
       "Business credits"
      ],
      [
       "Later",
       "The basis of your property"
      ]
     ],
     "note": ""
    }
   ],
   [
    "When canceled debt isn't income at all",
    "If a seller cuts the price of something you bought from them on credit, that's just a lower price. And if paying the debt would have been a deduction, it isn't income. For example, a cash-method shop's unpaid repair bill gets forgiven."
   ],
   [
    "Other income that's easy to miss",
    "Selling scrap, getting a refund of a cost you deducted before, and interest on a business bank account are all income. So is money from insurance that replaces lost profits. Rent paid ahead is income when you get it."
   ],
   [
    "Common trap",
    "The $10,000 test is for more than $10,000. Exactly $10,000 in cash needs no form. And look for payments that are really parts of one deal. They're added up over 12 months."
   ]
  ],
  "ask": "A jewelry shop sells one ring. The buyer pays $6,000 in bills in March and $5,500 in bills in August of the same year",
  "tries": [
   [
    "How much cash counts for this deal?",
    "$6,000 + $5,500 = $11,500"
   ],
   [
    "Does the shop file Form 8300?",
    "Yes. It's more than $10,000 within 12 months"
   ],
   [
    "How long does it have after the August payment?",
    "15 days"
   ],
   [
    "The bank cancels $20,000 of the shop's debt. The owner was insolvent by $15,000. How much can be taxed?",
    "$20,000 - $15,000 = $5,000"
   ]
  ]
 },
 "the-cost-of-what-you-sell": {
  "hook": "Start plus bought, minus what's left. What's gone from the shelf is your cost.",
  "bold": [
   "starting inventory + what you bought or made - ending inventory",
   "is gross profit",
   "Selling costs, like ads, are deducted separately",
   "$32 million or less",
   "come out of the cost",
   "should match last year's ending inventory",
   "LIFO (with Form 970)"
  ],
  "points": [
   [
    "What makes up the cost",
    "",
    {
     "head": [
      "The goods",
      "What makes up their cost"
     ],
     "rows": [
      [
       "You buy them to sell again",
       "The price minus trade discounts, plus shipping to you"
      ],
      [
       "You make them",
       "Direct materials, direct labor, and a share of factory costs like rent, power, repairs and supervisors' pay"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Uniform capitalization, a bit more",
    "Bigger businesses have to add indirect costs that belong to making or holding goods. That includes storage, purchasing, handling, and part of office work like payroll. Selling costs, ads and research aren't included."
   ],
   [
    "The small business choice",
    "For 2026, a business averaging $32 million or less over the 3 prior years doesn't have to keep inventory the usual way. It can treat goods as materials and supplies, or follow its own books. The cost of goods still isn't deducted just because you bought them."
   ],
   [
    "How to value the count",
    "You can use cost, or the lower of cost or market. Market usually means what it would cost to buy it again today. You compare item by item. You can't use lower of cost or market with LIFO. Damaged goods are valued at what you could sell them for, minus the cost of selling."
   ],
   [
    "FIFO, LIFO and tracking items",
    "This is what happens when prices rise. If you use LIFO for tax, you generally have to use it in reports to owners and lenders. A car dealer can track each car instead.",
    {
     "head": [
      "When prices rise",
      "FIFO",
      "LIFO"
     ],
     "rows": [
      [
       "Costs left on the shelf",
       "Newest, highest",
       "Oldest, lowest"
      ],
      [
       "Cost of goods sold",
       "Lower",
       "Higher"
      ],
      [
       "Profit",
       "Higher",
       "Lower"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Theft and gifts of goods",
    "Stolen goods aren't in the ending count, so they're already in the cost of goods sold. Don't deduct them again as a theft loss. If you give goods to charity, take their cost out of your purchases or opening inventory."
   ],
   [
    "Common trap",
    "Questions often hide the owner's personal use. Take it out of purchases before you do the math. Also check that you subtract the ending inventory, not the beginning one."
   ]
  ],
  "ask": "A candle shop starts the year with $12,000 of candles. It buys $50,000 more, and the owner takes $1,000 of them home. It ends with $15,000, and its sales are $90,000",
  "tries": [
   [
    "How much of what it bought counts?",
    "$50,000 - $1,000 = $49,000"
   ],
   [
    "How much was there to sell?",
    "$12,000 + $49,000 = $61,000"
   ],
   [
    "What's the cost of goods sold?",
    "$61,000 - $15,000 = $46,000"
   ],
   [
    "What's the gross profit?",
    "$90,000 - $46,000 = $44,000"
   ]
  ]
 },
 "cash-or-accrual": {
  "hook": "Cash follows the money. Accrual follows the work.",
  "bold": [
   "income counts when you get it",
   "income counts when you've earned it",
   "Constructive receipt",
   "no more than 12 months",
   "more than $32 million",
   "Tax shelters can't use it at all",
   "Form 3115",
   "spread over 4 years"
  ],
  "points": [
   [
    "Paid before you do the work",
    "An accrual business usually counts money paid ahead right away. But it can choose to wait for the part it hasn't earned yet, for one year at most. Here a gym sells a 2-year pass for $240 on July 1.",
    {
     "head": [
      "Year",
      "Income"
     ],
     "rows": [
      [
       "This year, 6 of the 24 months",
       "$240 x 6 / 24 = $60"
      ],
      [
       "Next year, all the rest",
       "$240 - $60 = $180"
      ]
     ],
     "note": ""
    }
   ],
   [
    "When accrual costs count",
    "Three things must be true. You owe it for sure. You know the amount. And there's economic performance, which means the work or goods were provided, or you used the property. For some costs, like taxes and refunds, it's when you pay."
   ],
   [
    "Bonuses and vacation pay",
    "An accrual business can deduct bonuses and vacation pay it owes at year-end, if it pays them within two and a half months after the year ends. Paid later, they move to the year they're paid."
   ],
   [
    "Owing a related person",
    "An accrual business can't deduct what it owes a cash-method owner until the owner counts it as income.",
    {
     "head": [
      "Business",
      "Which owners?"
     ],
     "rows": [
      [
       "Partnership or S corporation",
       "Any owner"
      ],
      [
       "Regular corporation",
       "An owner of more than 50%"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Mixing methods",
    "You can use a hybrid, like accrual for inventory and cash for the rest, if it clearly shows your income and you do it every year. But if you use the cash method for income, you use it for costs, too. Two separate businesses can use two methods, if each has its own books."
   ],
   [
    "More about Form 3115",
    "For most common changes, IRS consent is automatic. You attach the form to a return filed on time and send a copy to the IRS. Other changes have to be asked for during the year, with a fee.",
    {
     "head": [
      "The adjustment",
      "When it counts"
     ],
     "rows": [
      [
       "Raises income",
       "Usually over 4 years"
      ],
      [
       "Raises income by less than $50,000",
       "You can choose to count it all in one year"
      ],
      [
       "Lowers income",
       "All in 1 year"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Planning at year-end",
    "A cash-method business can often move income by sending bills later, or move costs by paying early. It helps if next year's rate will be different. It can't turn down money it's already allowed to take."
   ],
   [
    "Common trap",
    "Correcting a math mistake isn't a method change, and doesn't need Form 3115. Changing when you count an item usually is one. So is fixing depreciation that was wrong for two or more years in a row."
   ]
  ],
  "ask": "Lee fixes a fence on December 20 and sends the bill. The customer pays $700 on January 8",
  "tries": [
   [
    "Cash method: which year is the income?",
    "The new year, when he's paid"
   ],
   [
    "Accrual method: which year?",
    "The old year, when he did the work"
   ],
   [
    "What if his check was ready on December 28, and he just picked it up late?",
    "The old year, even with the cash method"
   ],
   [
    "An accrual business sells a 24-month plan for $480 on October 1 and waits for all it can. How much counts this year?",
    "$480 x 3 / 24 = $60"
   ]
  ]
 },
 "paying-your-team": {
  "hook": "Family breaks need two things: a young enough child, and a business that isn't a corporation.",
  "bold": [
   "services really performed",
   "A child under 18",
   "Under 21, there's no federal unemployment tax",
   "don't apply when the employer is a corporation",
   "$5,250 for education help",
   "$7,500 for dependent care",
   "$340 a month for transit",
   "Cash and gift cards are always wages"
  ],
  "points": [
   [
    "How the IRS judges pay",
    "It looks at duties, hours, the worker's skills, the size of the business, and what others pay for the same job. A corporation that pays an owner too much may have paid a dividend instead. It gets no deduction for that part."
   ],
   [
    "The limit for public companies",
    "A company with stock traded in public can't deduct more than $1 million of pay a year for each of certain top officers. Once someone is on that list, they usually stay on it."
   ],
   [
    "Meals for workers in 2026",
    "Starting in 2026, a business can't deduct most meals it gives on site for its own convenience, or the cost of its own lunchroom. A few are still allowed, like food sold to customers and certain boat crews. The meals can still be tax-free to the worker. Travel meals stay at 50%."
   ],
   [
    "Perks for S corporation owners",
    "Someone who owns more than 2% of an S corporation is treated like a partner for many perks. Health insurance and group life insurance are wages to them. But education help can still be tax-free, within limits."
   ],
   [
    "Awards, bonuses and property",
    "If a worker is paid with property, it's wages at fair market value. The business deducts the same amount.",
    {
     "head": [
      "An award for safety or years of service",
      "Tax-free?"
     ],
     "rows": [
      [
       "A thing, like a watch",
       "Up to $400, or $1,600 under a written plan"
      ],
      [
       "Cash",
       "No"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Plans can't play favorites",
    "Most tax-free perks have to be open to regular workers, not just owners and top managers. If a plan favors the people at the top, they can owe tax on it. A cafeteria plan lets workers choose between cash and perks. For 2026, a health FSA stops at $3,400."
   ],
   [
    "Family rules, all together",
    "Here the family member owns the business as a sole proprietor.",
    {
     "head": [
      "Worker",
      "Social Security and Medicare",
      "FUTA"
     ],
     "rows": [
      [
       "Child under 18",
       "No",
       "No"
      ],
      [
       "Child 18 to 20",
       "Yes",
       "No"
      ],
      [
       "Spouse",
       "Yes",
       "No"
      ],
      [
       "Parent working for a child",
       "Yes",
       "No"
      ]
     ],
     "note": "Income tax withholding applies to all."
    }
   ],
   [
    "Common trap",
    "The question says family business and hopes you'll skip payroll tax. Check two things first: how old the child is, and what type of business it is. A corporation gets no family break."
   ]
  ],
  "ask": "Nia is the only owner of a bakery, a sole proprietorship. Her son is 15 and her daughter is 19. Both really work there",
  "tries": [
   [
    "Is Social Security tax due on her son's pay?",
    "No"
   ],
   [
    "Is it due on her daughter's pay?",
    "Yes"
   ],
   [
    "Is FUTA tax due on her daughter's pay?",
    "No, she's under 21"
   ],
   [
    "Nia turns the bakery into a corporation. Is Social Security tax due on her son's pay now?",
    "Yes"
   ]
  ]
 },
 "employee-or-contractor": {
  "hook": "Who controls the work decides the label. And money held back from pay was never yours.",
  "bold": [
   "can control what's done and how",
   "7.65% for Social Security and Medicare",
   "first $7,000 of pay",
   "trust fund tax",
   "100% of it",
   "$50,000 or less",
   "next business day",
   "Form SS-8"
  ],
  "points": [
   [
    "Statutory employees",
    "Four kinds of workers are treated as employees for Social Security and Medicare, even if they'd normally be contractors. They're certain delivery drivers, full-time life insurance agents, people who work at home on your materials, and full-time traveling salespeople. No income tax is held back. They report on Schedule C."
   ],
   [
    "People who are never employees",
    "By law, licensed real estate agents and direct sellers are self-employed, if their pay depends on sales and a written contract says they won't be treated as employees."
   ],
   [
    "Section 530 relief",
    "A business can sometimes avoid back payroll tax for a wrong label. It needs a reasonable basis, like an industry practice or an old audit. It must have treated similar workers the same way, and filed the right 1099s."
   ],
   [
    "The cost of a wrong label",
    "This is for a mistake that wasn't on purpose.",
    {
     "head": [
      "The employer owes",
      "1099s filed",
      "1099s not filed"
     ],
     "rows": [
      [
       "For income tax",
       "1.5% of pay",
       "3% of pay"
      ],
      [
       "For the worker's share of Social Security and Medicare",
       "20% of it",
       "40% of it"
      ],
      [
       "Its own share",
       "All of it",
       "All of it"
      ]
     ],
     "note": ""
    }
   ],
   [
    "The settlement program",
    "To use the Voluntary Classification Settlement Program, send Form 8952 at least 120 days before you want to start treating the workers as employees. You pay about 10% of one year's tax at the low rates. You must have filed 1099s for the last 3 years. A worker who was mislabeled can use Form 8919 to pay only their own share."
   ],
   [
    "Deposits and forms",
    "Most employers file Form 941 every quarter. Under $2,500 for the quarter can be paid with the return. FUTA goes on Form 940. It's 6% of the first $7,000 of pay, but most employers get a 5.4% credit, so it's 0.6%. Deposit FUTA once you owe more than $500."
   ],
   [
    "2026 payroll numbers",
    "",
    {
     "head": [
      "Tax",
      "Worker",
      "Employer"
     ],
     "rows": [
      [
       "Social Security",
       "6.2% of the first $184,500",
       "6.2% of the first $184,500"
      ],
      [
       "Medicare",
       "1.45%, with no top",
       "1.45%, with no top"
      ],
      [
       "Extra Medicare",
       "0.9% of pay over $200,000",
       "Nothing. There's no match"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Only the money taken from workers is in the trust fund penalty. The employer's own share isn't. And it can hit anyone with the power to decide who gets paid, like a bookkeeper who signs checks and chooses, not just the owner."
   ]
  ],
  "ask": "A business hires one employee and pays him $40,000 in 2026",
  "tries": [
   [
    "How much Social Security tax is held back?",
    "6.2% x $40,000 = $2,480"
   ],
   [
    "How much Medicare tax is held back?",
    "1.45% x $40,000 = $580"
   ],
   [
    "How much does the business match?",
    "$2,480 + $580 = $3,060"
   ],
   [
    "How much FUTA tax does it owe at the usual 0.6%?",
    "0.6% x $7,000 = $42"
   ]
  ]
 },
 "writing-off-big-purchases": {
  "hook": "Bought isn't enough. Ready to use starts the clock. Then 179, bonus, and the rest, in that order.",
  "bold": [
   "placed in service",
   "$2,560,000",
   "$4,090,000",
   "It can't be more than your business income",
   "Bonus depreciation is 100%",
   "it can create a loss",
   "Land is never depreciated",
   "$32,000"
  ],
  "points": [
   [
    "When Section 179 starts to shrink",
    "For 2026, once you put more than $4,090,000 of property in service, the $2,560,000 limit drops dollar for dollar. At $6,650,000, it's gone. For an S corporation or partnership, the limits apply to the business and then again to each owner. Here's a company that buys $4,590,000.",
    {
     "head": [
      "Step",
      "Amount"
     ],
     "rows": [
      [
       "Over the line by",
       "$4,590,000 - $4,090,000 = $500,000"
      ],
      [
       "New limit",
       "$2,560,000 - $500,000 = $2,060,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "What Section 179 can cover",
    "Equipment, off-the-shelf software, and some work on business buildings: roofs, heating and cooling, fire alarms, security systems, and improvements inside. You must buy it for business, use it more than 50% for business, and not get it from a close relative."
   ],
   [
    "The first-year rules",
    "The real date in the year usually doesn't matter for equipment.",
    {
     "head": [
      "Property",
      "Counts as in service"
     ],
     "rows": [
      [
       "Most equipment",
       "In the middle of the year"
      ],
      [
       "Equipment, if more than 40% of the year's comes in the last three months",
       "Each quarter counts separately, so a December purchase gets very little in year one"
      ],
      [
       "Buildings",
       "In the middle of the month"
      ]
     ],
     "note": ""
    }
   ],
   [
    "More about bonus",
    "The 100% rate is for property bought after January 19, 2025, with a set life of 20 years or less. Used property counts, if you never used it before. It isn't for regular buildings. But a new factory building can get 100% if construction starts after January 19, 2025 and before 2029, and it meets other rules."
   ],
   [
    "If business use drops",
    "If you took Section 179, and business use falls to 50% or less while the property is still being written off, you add part of the deduction back to income. The same goes for cars and other listed property with bonus."
   ],
   [
    "Oil, gas and mines",
    "Depletion is like depreciation for natural resources. Cost depletion spreads your basis over the units sold. Percentage depletion uses a set percent of the income, like 15% for small oil and gas producers. You use the bigger one, if you're allowed to."
   ],
   [
    "Fixing depreciation you forgot",
    "One wrong year is usually fixed with an amended return. If it was wrong on two or more returns in a row, you generally file Form 3115 and catch up all at once. When you sell, basis drops by what you could have taken, even if you never took it."
   ],
   [
    "Common trap",
    "Ordered, paid for and delivered are not enough. Look for the date it was ready to use. And watch the order: Section 179 comes first, then bonus, then regular depreciation on what's left."
   ]
  ],
  "ask": "In 2026, a print shop makes $22,000 before write-offs. It buys one $30,000 press and has no other income",
  "tries": [
   [
    "It picks Section 179 and turns down bonus. How much can it deduct now?",
    "$22,000, its business income"
   ],
   [
    "How much carries forward?",
    "$30,000 - $22,000 = $8,000"
   ],
   [
    "If it uses 100% bonus instead, how much can it deduct?",
    "$30,000, which makes a loss"
   ],
   [
    "The press comes on December 30, but it isn't ready to use until January 5. Which year?",
    "The new year"
   ]
  ]
 },
 "start-up-costs-and-repairs": {
  "hook": "Repairs keep it going: deduct now. Improvements make it better: add to basis. Start-up: $5,000, then 180 months.",
  "bold": [
   "up to $5,000 in the year the business opens",
   "once the total passes $50,000",
   "180 months",
   "organizational costs",
   "A repair keeps property running the way it was",
   "makes it better, restores it or fits it to a new use",
   "$2,500 or less each"
  ],
  "points": [
   [
    "Costs of setting up the company",
    "Lawyer fees and state filing fees to form a partnership or corporation are organizational costs. They get their own $5,000, with the same $50,000 rule. The cost of selling stock or finding partners doesn't count, and can't be deducted."
   ],
   [
    "What isn't a start-up cost",
    "Equipment, inventory, interest and taxes follow their own rules. A cost of growing a business you already run is usually a normal deduction. If you look into buying a certain business and the deal fails, that can be a loss."
   ],
   [
    "Buying a business",
    "The parts you buy, like goodwill, a customer list or a non-compete promise, are Section 197 intangibles. Spread them over 15 years. The buyer and seller both file Form 8594 to split the price. Goodwill gets whatever is left after everything else."
   ],
   [
    "Research costs",
    "For research done in the U.S., you can deduct the cost right away again, or choose to spread it over at least 60 months. Research done in other countries is spread over 15 years."
   ],
   [
    "Safe harbor for small buildings",
    "You can choose to deduct all work on the building for the year. Go over the last limit, and the choice is gone.",
    {
     "head": [
      "Test",
      "Limit"
     ],
     "rows": [
      [
       "Your average sales",
       "$10 million or less"
      ],
      [
       "What the building cost",
       "$1 million or less"
      ],
      [
       "All work for the year",
       "$10,000, or 2% of the building's cost if that's less"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Routine maintenance",
    "Work that just keeps things running can be deducted, if you expect to do it more than once in the time below. Improvements don't count.",
    {
     "head": [
      "Property",
      "More than once in"
     ],
     "rows": [
      [
       "Buildings",
       "10 years"
      ],
      [
       "Everything else",
       "Its set life"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Parts of a building",
    "You don't test the building as one big thing. The structure is one unit, and systems like plumbing, wiring, and heating and cooling are tested on their own. So replacing all of the plumbing is an improvement, even if the building looks the same."
   ],
   [
    "Common trap",
    "The $5,000 shrinks one dollar for each dollar over $50,000. At $55,000, it's zero, and you spread the whole cost over 180 months. The clock starts in the month you open, not the month you paid."
   ]
  ],
  "ask": "A bookshop spends $53,600 on start-up costs and opens on October 1",
  "tries": [
   [
    "How much does the $5,000 shrink?",
    "$53,600 - $50,000 = $3,600"
   ],
   [
    "How much is left of it?",
    "$5,000 - $3,600 = $1,400"
   ],
   [
    "The other $52,200 is spread out. How much is that a month?",
    "$52,200 / 180 = $290"
   ],
   [
    "What's the whole deduction this year, for three months?",
    "$1,400 + 3 x $290 = $2,270"
   ]
  ]
 },
 "cars-travel-meals-and-gifts": {
  "hook": "Miles need a log, meals are half, fun is zero, and gifts stop at $25.",
  "bold": [
   "the date, the miles, the place and the reason",
   "is commuting",
   "72.5 cents a mile through June 30",
   "76 cents from July 1",
   "usually 50% deductible",
   "Entertainment isn't deductible at all",
   "$25 per person per year",
   "accountable plan"
  ],
  "points": [
   [
    "Choosing miles or real costs",
    "To use the standard rate on a car you own, choose it in the first year you use the car for business. You can switch to real costs later. If you start with real costs and fast depreciation, you can't switch to the rate. It's also not allowed with five or more cars at the same time."
   ],
   [
    "What the rate already covers",
    "Gas, repairs, insurance and depreciation are built in. You can still add business parking and tolls. For 2026, part of each business mile counts as depreciation and lowers the car's basis."
   ],
   [
    "Yearly caps on cars",
    "This is for a car first used in 2026. Business use below 100% lowers the caps. Taxis and other cars for hire, and vehicles over 6,000 pounds, aren't capped this way.",
    {
     "head": [
      "Year",
      "Most depreciation"
     ],
     "rows": [
      [
       "1, with bonus",
       "$20,300"
      ],
      [
       "1, without bonus",
       "$12,300"
      ],
      [
       "2",
       "$19,800"
      ],
      [
       "3",
       "$11,900"
      ],
      [
       "Each later year",
       "$7,160"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Away from home",
    "Travel counts when you're away from your tax home long enough to need sleep. A job in another city can change where that home is.",
    {
     "head": [
      "The job is expected to last",
      "Result"
     ],
     "rows": [
      [
       "A year or less",
       "It's temporary, so travel counts"
      ],
      [
       "Longer than a year",
       "That city becomes your tax home"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Trips to other countries",
    "A trip outside the U.S. can need the travel cost split between work and fun. You don't have to split it if you were away a week or less, or spent less than 25% of the time on fun. A trip mostly for fun isn't deductible, even with one meeting."
   ],
   [
    "Daily amounts instead of receipts",
    "An employer can pay a set daily amount for lodging and meals, and skip most receipts. The worker still shows the time, place and reason. A self-employed person can use the daily amount only for meals and small extras, not lodging."
   ],
   [
    "Meals and gifts, the fine print",
    "You or a worker must be at the meal, and it can't be lavish. Truck drivers and others under federal work-hour rules get 80%. Small items costing $4 or less, with your name on them, don't count toward the $25 gift limit. Neither do wrapping and shipping."
   ],
   [
    "Common trap",
    "Accountable plans have time limits that are always safe: get the advance within 30 days of the cost, show proof within 60 days, and return the extra within 120 days. Miss the rules and the money is wages."
   ]
  ],
  "ask": "Hugo works for himself and uses the standard rate. In 2026 he drives 2,000 business miles in April and 3,000 in August, and pays $40 to park",
  "tries": [
   [
    "How much for April?",
    "$0.725 x 2,000 = $1,450"
   ],
   [
    "How much for August?",
    "$0.76 x 3,000 = $2,280"
   ],
   [
    "How much in all, with parking?",
    "$1,450 + $2,280 + $40 = $3,770"
   ],
   [
    "He takes a client to a $120 dinner. How much of it counts?",
    "50% x $120 = $60"
   ]
  ]
 },
 "interest-taxes-insurance-and-bad-debts": {
  "hook": "You can't lose what you never counted. No income first, no bad debt later.",
  "bold": [
   "only if the amount was already in your income",
   "must be totally worthless",
   "Interest follows what the money was used for",
   "plus 30% of adjusted taxable income",
   "It can't deduct fines, federal income tax",
   "is part of its cost",
   "is added to basis"
  ],
  "points": [
   [
    "Proving a bad debt",
    "You don't have to sue. You do have to show you took reasonable steps to collect, and that there's no hope. A customer's bankruptcy is good proof. If someone pays you later, after you deducted the debt, that's income."
   ],
   [
    "Promising to pay for someone else",
    "If you guarantee a loan for a business reason, like keeping a big customer, and you have to pay, it can be a business bad debt. If you did it as a favor, it isn't."
   ],
   [
    "The interest limit in numbers",
    "A big store has $1,000,000 of adjusted taxable income, $20,000 of interest income and $400,000 of interest cost. Form 8990 does the math. Certain real estate and farm businesses can choose out, but they give up faster depreciation.",
    {
     "head": [
      "Step",
      "Amount"
     ],
     "rows": [
      [
       "30% of adjusted taxable income",
       "30% x $1,000,000 = $300,000"
      ],
      [
       "Add interest income: the limit",
       "$300,000 + $20,000 = $320,000"
      ],
      [
       "Carries forward",
       "$400,000 - $320,000 = $80,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Which taxes count",
    "",
    {
     "head": [
      "Tax",
      "Can you deduct it?"
     ],
     "rows": [
      [
       "Your share of payroll tax, property tax on business property, state unemployment tax",
       "Yes"
      ],
      [
       "A corporation's state income tax",
       "Yes"
      ],
      [
       "A sole proprietor's own state income tax",
       "On Schedule A"
      ],
      [
       "Half of self-employment tax",
       "On the owner's Form 1040"
      ],
      [
       "Federal income tax",
       "Never"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Excise taxes",
    "Some goods and uses have their own federal tax, like fuel, heavy trucks and airline tickets. Most are reported each quarter on Form 720. A truck of 55,000 pounds or more files Form 2290, usually by August 31. If the tax is a normal cost of business, it's deductible."
   ],
   [
    "Sales tax that isn't yours",
    "When the state charges the buyer and you just collect it, keep it out of your sales and out of your deductions. When the state charges the seller, count what you collect in sales, and deduct the tax."
   ],
   [
    "Insurance details",
    "Under the cash method, a policy that runs longer than 12 months is spread out. Money you put aside for your own future losses isn't insurance, so it isn't deductible. A self-employed person usually deducts their own health insurance on Form 1040, not Schedule C."
   ],
   [
    "Common trap",
    "Fines paid to a government are out, but not every payment is a fine. Money to repair damage, or to come into line with the law, can be deductible if the order or agreement says so."
   ]
  ],
  "ask": "Bea runs a cleaning business and uses the cash method. Can she deduct it now?",
  "tries": [
   [
    "A customer never pays a $400 bill",
    "No. She never counted it as income"
   ],
   [
    "A $90 parking ticket from the city",
    "No, it's a fine"
   ],
   [
    "Property tax on her small shop",
    "Yes"
   ],
   [
    "A $900 bill from the city for a new sidewalk by her shop",
    "No. It's added to basis"
   ]
  ]
 },
 "home-office-and-rent": {
  "hook": "Only for business, and all the time. A desk in the den where kids do homework doesn't count.",
  "bold": [
   "regularly and only for business",
   "your main place of business",
   "$5 a square foot, up to 300 square feet",
   "can't create a loss",
   "With the easy way it's lost",
   "net rent isn't passive income",
   "a net loss is still passive"
  ],
  "points": [
   [
    "Storing goods at home",
    "You can deduct storage space even if you sometimes use it for other things. Your home must be the only fixed place of your business, you must sell goods, and it must be a separate space that you use regularly."
   ],
   [
    "Running a day care at home",
    "A licensed day care doesn't need to pass the only-for-business test. You figure the share of the home, then the share of the time. Here a room that's 10% of the home is open for day care 3,000 hours out of 8,760 in a year.",
    {
     "head": [
      "Step",
      "Share"
     ],
     "rows": [
      [
       "Time",
       "3,000 / 8,760 = 34%"
      ],
      [
       "What counts",
       "10% x 34% = 3.4%"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Direct and indirect costs",
    "Painting only the office is a direct cost, and all of it counts. Rent, power and insurance for the whole home are indirect, so you take the business share. Mowing the lawn usually doesn't count at all."
   ],
   [
    "The order of the deductions",
    "With real costs, take the business share of each group in this order. Sole proprietors use Form 8829.",
    {
     "head": [
      "Order",
      "Costs"
     ],
     "rows": [
      [
       "First",
       "Things like mortgage interest and property tax"
      ],
      [
       "Second",
       "Running costs, like power"
      ],
      [
       "Last",
       "Depreciation"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Selling the home later",
    "If you own your home and use real costs, you take depreciation on the office. That part is taxed when you sell, even if the rest of the gain is tax-free. With the easy way, depreciation counts as zero."
   ],
   [
    "Rent rules for a business",
    "Rent is deductible for property you don't own. Rent paid ahead is usually spread over the time it covers. If a lease is really a way to buy the property, the payments aren't rent. Signs include payments that build ownership, or a tiny price at the end."
   ],
   [
    "Renting to your own boss",
    "If you rent part of your home to your employer and work there as an employee, you can't take the usual business deductions for that space. An owner who works for his own corporation is an employee, too. Being paid back under an accountable plan can work better."
   ],
   [
    "Common trap",
    "The easy way stops at 300 square feet, or $1,500. If the office is bigger than that, real costs may be worth more. And remember, a W-2 employee gets no federal home office deduction."
   ]
  ],
  "ask": "Lin rents an 1,800-square-foot home. Her office is 180 square feet. Rent is $20,000 a year and power is $2,000",
  "tries": [
   [
    "What's the business share of the home?",
    "180 / 1,800 = 10%"
   ],
   [
    "How much does she get with real costs?",
    "10% x $22,000 = $2,200"
   ],
   [
    "How much with the easy way?",
    "$5 x 180 = $900"
   ],
   [
    "Her son plays games in the office every night. How much can she deduct?",
    "$0. It isn't used only for business"
   ]
  ]
 },
 "the-qbi-deduction-for-businesses": {
  "hook": "20% off the profit. Then ask three things: how high is income, is it a service, and what about wages?",
  "bold": [
   "up to 20% of qualified business income",
   "Regular corporations can't",
   "$201,750 for single people",
   "$403,500 for joint returns",
   "gets nothing",
   "50% of W-2 wages",
   "plus 2.5%",
   "at least $400"
  ],
  "points": [
   [
    "Between the two limits",
    "The limits phase in across this range for 2026. Halfway through it, about half of the wage limit applies. A service business there counts only part of its income, wages and property.",
    {
     "head": [
      "Return",
      "Limits start",
      "Limits apply in full"
     ],
     "rows": [
      [
       "Single",
       "$201,750",
       "$276,750"
      ],
      [
       "Joint",
       "$403,500",
       "$553,500"
      ]
     ],
     "note": ""
    }
   ],
   [
    "What isn't QBI",
    "Wages you earn as an employee, an S corporation owner's own pay, guaranteed payments to a partner, capital gains and most interest and dividends. Only income tied to a U.S. business counts."
   ],
   [
    "Which work is a service business",
    "Health, law, accounting, actuarial science, performing arts, consulting, sports, financial services and brokerage, investing and trading. So is a business that mainly sells its owner's fame. Architects and engineers are not on the list. Neither are real estate or insurance agents."
   ],
   [
    "A little bit of service",
    "A business that does a little service work isn't treated as a service business, if that work stays under these shares of its sales.",
    {
     "head": [
      "Sales",
      "Service work must be"
     ],
     "rows": [
      [
       "$25 million or less",
       "Less than 10%"
      ],
      [
       "Above $25 million",
       "Less than 5%"
      ]
     ],
     "note": ""
    }
   ],
   [
    "How long property counts",
    "UBIA is the cost when you first put the property in service, not what's left after depreciation. It counts for 10 years, or for the full years in its set life, if that's longer. Land and inventory don't count."
   ],
   [
    "If a business loses money",
    "A QBI loss is subtracted from your other businesses' QBI. If the total is below zero, it carries to next year and lowers that year's QBI. It isn't the same as a net operating loss."
   ],
   [
    "Grouping businesses",
    "Owners can choose to add businesses together, so one's wages help another. The same people must own at least half of each, none can be a service business, and they must work together in some way. You keep the group in later years."
   ],
   [
    "Common trap",
    "Look at taxable income before the QBI deduction, not at the business's profit. A doctor with a big practice and low taxable income can still get the deduction. It never lowers self-employment tax."
   ]
  ],
  "ask": "In 2026, Ivan is single with $400,000 of taxable income and no capital gains. His store isn't a service business. It has $110,000 of QBI, $36,000 of W-2 wages, and property that cost $200,000",
  "tries": [
   [
    "What's 20% of QBI?",
    "20% x $110,000 = $22,000"
   ],
   [
    "What's the wage limit?",
    "50% x $36,000 = $18,000"
   ],
   [
    "What's the wage and property limit?",
    "25% x $36,000 + 2.5% x $200,000 = $14,000"
   ],
   [
    "What's his deduction?",
    "$18,000. The larger limit counts, and it's less than $22,000"
   ]
  ]
 },
 "business-credits-and-health-coverage": {
  "hook": "A deduction shrinks the income. A credit eats the tax. At 50 full-time workers, health coverage becomes your problem.",
  "bold": [
   "A credit lowers the tax itself",
   "50% of costs between $250 and $10,250",
   "Form 3800",
   "back 1 year, then ahead up to 20 years",
   "after December 31, 2025",
   "at least 50 full-time workers",
   "Full time is 30 hours a week"
  ],
  "points": [
   [
    "The health insurance credit",
    "These numbers are for 2026. You usually buy the insurance through the SHOP marketplace.",
    {
     "head": [
      "Rule",
      "Number"
     ],
     "rows": [
      [
       "Full-time workers",
       "Fewer than 25"
      ],
      [
       "Their average pay",
       "Under about $68,200"
      ],
      [
       "The credit is biggest at",
       "$34,100 or less of pay, with 10 or fewer workers"
      ],
      [
       "What you pay",
       "At least half of the cost"
      ],
      [
       "The credit",
       "Up to 50% of what you pay, for two years in a row"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Credits for starting a retirement plan",
    "A business with 100 or fewer workers can get a credit for the cost of setting up a plan. It's 50% of the cost, or 100% with 50 or fewer workers. The most is $5,000 a year, for three years. There can be more for money the boss puts in."
   ],
   [
    "Child care and family leave",
    "",
    {
     "head": [
      "For 2026",
      "The credit"
     ],
     "rows": [
      [
       "Helping with child care",
       "40% of the cost, up to $500,000"
      ],
      [
       "Child care, small businesses",
       "50% of the cost, up to $600,000"
      ],
      [
       "Paying workers on family or medical leave",
       "12.5% to 25% of that pay, for up to 12 weeks"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Research credit",
    "It's for work that uses real science to make a product or process better. The regular way is 20% of the cost above a base amount. The simpler way is 14%. A small new business can use some of it against payroll tax instead of income tax."
   ],
   [
    "How the yearly limit works",
    "Most business credits can't cut your tax below a certain level. For a simple return, the credits can cover the first $25,000 of tax, and 75% of the tax above that. Extra credit goes back 1 year and ahead 20."
   ],
   [
    "No double benefit",
    "You usually can't deduct the same dollars that earned a credit. Here a cafe spends $6,250 on a ramp. The foreign tax credit is separate, and isn't part of Form 3800's list.",
    {
     "head": [
      "Step",
      "Amount"
     ],
     "rows": [
      [
       "Cost above $250",
       "$6,250 - $250 = $6,000"
      ],
      [
       "Credit",
       "50% x $6,000 = $3,000"
      ],
      [
       "What it can still write off",
       "$6,250 - $3,000 = $3,250"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Counting to 50",
    "Use last year's average for every month. Full time means 30 hours a week or 130 a month. Companies with the same owners are counted together. If you pass 50 for 120 days or less, only because of seasonal workers, you aren't a large employer."
   ],
   [
    "Common trap",
    "There are two payments. In 2026 it's $3,340 a year for each full-time worker after the first 30, if you don't offer coverage. If you offer coverage that costs too much or covers too little, it's $5,010 for each worker who gets the marketplace credit instead. Large employers also send Forms 1095-C and 1094-C."
   ]
  ],
  "ask": "A small gift shop spends $5,250 on a wheelchair ramp",
  "tries": [
   [
    "How much of the cost counts for the credit?",
    "$5,250 - $250 = $5,000"
   ],
   [
    "How much is the credit?",
    "50% x $5,000 = $2,500"
   ],
   [
    "How much can it still write off?",
    "$5,250 - $2,500 = $2,750"
   ],
   [
    "A big company has 70 full-time workers all year and offers no coverage in 2026. One gets a marketplace credit. How much is the yearly payment?",
    "$3,340 x 40 = $133,600"
   ]
  ]
 },
 "when-a-business-loses-money": {
  "hook": "Four gates, one line: basis, at-risk, passive, giant loss. What's stopped waits outside.",
  "bold": [
   "can't deduct more loss than they have basis",
   "only what you could really lose",
   "more than 500 hours a year",
   "$256,000, or $512,000 on a joint return",
   "carries forward with no end date",
   "80% of taxable income",
   "Farm losses can go back 2 years"
  ],
  "points": [
   [
    "More about being at risk",
    "Form 6198 does the math.",
    {
     "head": [
      "What's in the business",
      "Are you at risk?"
     ],
     "rows": [
      [
       "Cash you put in",
       "Yes"
      ],
      [
       "Property you put in",
       "Yes, for its basis"
      ],
      [
       "A loan you must repay yourself",
       "Yes"
      ],
      [
       "A loan where nobody can come after you",
       "No, except certain bank loans on real estate"
      ]
     ],
     "note": ""
    }
   ],
   [
    "If your at-risk amount drops below zero",
    "That can happen when you take money out after deducting losses. You then add some of those old losses back to income. You can deduct them again in a later year when your at-risk amount goes up."
   ],
   [
    "Ways to pass the passive test",
    "There are seven. These are the common ones. Your husband's or wife's hours count with yours. Rentals are usually passive, however long you work.",
    {
     "head": [
      "Test",
      "What it takes"
     ],
     "rows": [
      [
       "Lots of hours",
       "Over 500"
      ],
      [
       "Almost alone",
       "Doing nearly all of the work"
      ],
      [
       "As much as anyone",
       "Over 100 hours, and at least as much as anyone else"
      ]
     ],
     "note": ""
    }
   ],
   [
    "What happens to passive losses",
    "They wait, and wipe out passive income in later years. When you sell your whole share to someone who isn't related to you, all of the waiting losses are set free. Form 8582 keeps track."
   ],
   [
    "The giant loss limit in detail",
    "It's for people, not for regular corporations. Partners and S corporation owners figure it on their own returns, with Form 461. Add up all your businesses first. Wages from a job don't count as business income here."
   ],
   [
    "Net operating losses",
    "Losses from years after 2020 go ahead only, with no end date. Farm losses can go back 2 years, unless you choose not to. A person can use up to 80% of taxable income, figured before the QBI deduction. Regular corporations have the same 80% limit."
   ],
   [
    "Old losses first",
    "If you have NOLs from several years, use the oldest one first. Losses from before 2018 aren't held to 80%, but they usually end after 20 years."
   ],
   [
    "Common trap",
    "The order matters. A loss stopped at the basis gate never gets to the at-risk gate. And a passive loss isn't part of the giant loss math until it's allowed. If the question gives you basis, at-risk and hours, use them in that order."
   ]
  ],
  "ask": "Pia owns part of an S corporation and works there 30 hours a week. Her basis is $45,000, she's at risk for $36,000, and her share of the loss is $52,000",
  "tries": [
   [
    "How much stops at the basis gate?",
    "$52,000 - $45,000 = $7,000"
   ],
   [
    "How much stops at the at-risk gate?",
    "$45,000 - $36,000 = $9,000"
   ],
   [
    "Does the passive gate stop her?",
    "No. She works well over 500 hours"
   ],
   [
    "The giant loss limit is much higher. How much can she deduct?",
    "$36,000"
   ]
  ]
 },
 "selling-trading-or-losing-property": {
  "hook": "Swap buildings, not trucks. And when equipment sells at a gain, old depreciation comes back as ordinary income.",
  "bold": [
   "insurance or payment above your basis is a gain",
   "2 years after the end of the year",
   "it's 3 years",
   "only for real property",
   "within 45 days",
   "within 180 days",
   "section 1245 recapture",
   "losses from the last 5 years"
  ],
  "points": [
   [
    "Buildings and recapture",
    "For a building, only depreciation faster than straight line turns into ordinary income, and that's rare now. For people, the gain from regular depreciation on it is taxed at up to 25%. A regular corporation has an extra rule. It counts 20% of that part as ordinary income."
   ],
   [
    "The five-year look back",
    "You can't take a 1231 loss as a regular loss one year, and then get low rates on a 1231 gain the next. This year's net 1231 gain is ordinary income, up to your net 1231 losses from the last five years."
   ],
   [
    "More about swaps",
    "A helper called a qualified intermediary usually holds the money. If you touch it, the swap can fail. Debt that someone takes off your hands counts like cash. A swap with a close relative can be undone if either of you sells within two years. Report swaps on Form 8824."
   ],
   [
    "The basis after a swap",
    "The gain isn't forgiven. It's hidden in the new property's basis. Here your basis is $100,000, and you swap for a building worth $250,000 with no cash.",
    {
     "head": [
      "Step",
      "Amount"
     ],
     "rows": [
      [
       "Gain that's put off",
       "$250,000 - $100,000 = $150,000"
      ],
      [
       "Basis of the new building",
       "$250,000 - $150,000 = $100,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Losses from storms and theft",
    "This is for business property. Use Form 4684.",
    {
     "head": [
      "Question",
      "Answer"
     ],
     "rows": [
      [
       "Does it need a federal disaster?",
       "No"
      ],
      [
       "How big is the loss if it's destroyed?",
       "Your basis minus any insurance or scrap value. Its value before the storm doesn't matter"
      ],
      [
       "When does a theft count?",
       "In the year you find out"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Your own things, used in a business",
    "If you start using your home or car in a business, its basis for depreciation is the smaller of your basis or its value that day. That keeps you from deducting a drop in value from before."
   ],
   [
    "Losing property to the bank",
    "If the bank takes the property, that counts as a sale. If you must still repay the loan yourself, any debt it cancels can be extra income. Walking away from business property is usually an ordinary loss."
   ],
   [
    "Common trap",
    "The three-year clock is for business or investment real estate that the government takes. A storm or fire usually gets two years. Both start at the end of the first year you have a gain, not on the day it happened."
   ]
  ],
  "ask": "A shop buys a machine for $40,000 and takes $24,000 of depreciation. Three years later, it sells the machine for $46,000",
  "tries": [
   [
    "What's the basis when it's sold?",
    "$40,000 - $24,000 = $16,000"
   ],
   [
    "What's the whole gain?",
    "$46,000 - $16,000 = $30,000"
   ],
   [
    "How much is ordinary income?",
    "$24,000, the old depreciation"
   ],
   [
    "How much is Section 1231 gain?",
    "$30,000 - $24,000 = $6,000"
   ]
  ]
 },
 "reading-the-books": {
  "hook": "Books tell the owners. Returns tell the IRS. Schedule M-1 is the bridge between them.",
  "bold": [
   "An income statement covers a period",
   "A balance sheet shows one day",
   "should match this year's beginning one",
   "federal income tax, fines and half of meals",
   "tax-free income and extra tax depreciation",
   "less than $250,000 of both receipts and assets",
   "$10 million or more of assets"
  ],
  "points": [
   [
    "Which gaps go which way",
    "This goes from book profit to taxable income.",
    {
     "head": [
      "Item",
      "What to do"
     ],
     "rows": [
      [
       "Federal income tax, fines, entertainment",
       "Add them back"
      ],
      [
       "Meals",
       "Add back half"
      ],
      [
       "Capital losses over gains, and gifts over the limit",
       "Add back the extra"
      ],
      [
       "Income taxed now but not in the books yet",
       "Add it"
      ],
      [
       "Tax-free interest, and life insurance money the company got",
       "Subtract it"
      ],
      [
       "Tax depreciation that's bigger than the books'",
       "Subtract the difference"
      ]
     ],
     "note": ""
    }
   ],
   [
    "How the pages fit together",
    "Profit from the income statement goes into retained earnings on the balance sheet. Payouts come out of it. Schedule M-2 shows this.",
    {
     "head": [
      "Step",
      "Retained earnings"
     ],
     "rows": [
      [
       "Start of the year",
       "$50,000"
      ],
      [
       "Add profit",
       "$50,000 + $30,000 = $80,000"
      ],
      [
       "Take off dividends",
       "$80,000 - $10,000 = $70,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Checking depreciation",
    "The depreciation on the income statement should match the change in accumulated depreciation on the balance sheet, after you allow for things that were sold. If not, look for a machine that was sold but never taken off the list."
   ],
   [
    "More about the size rules",
    "Schedule M-3 starts at $10 million of total assets on the last day of the year. A company under $50 million can fill in only part of it, and use Schedule M-1 for the rest. A smaller company can use M-3 if it wants to."
   ],
   [
    "S corporations and partnerships",
    "Their Schedule K-1 lists items that owners have to handle on their own returns. That's things like charity, Section 179, capital gains and interest. Fines and half of meals are listed, too. They aren't deductions, but they lower an owner's basis."
   ],
   [
    "Signs that something is off",
    "Look for a negative cash balance, loans to owners that only grow, or a profit margin far from last year's. Compare sales with bank deposits. A good reason can explain any of these, but you should ask."
   ],
   [
    "The right code",
    "Business activity codes are six digits. Use the one for the biggest share of your receipts. The IRS can compare a business with others like it. A code for a service business may also raise a question about the QBI deduction."
   ],
   [
    "Common trap",
    "Watch the direction. If the question goes from taxable income back to book profit, every plus becomes a minus. And don't add back state income tax. A corporation can deduct that one."
   ]
  ],
  "ask": "A corporation's book profit is $90,000. That's after $18,000 of federal income tax and $4,000 of meals. It includes $3,000 of tax-free interest",
  "tries": [
   [
    "How much federal income tax do you add back?",
    "$18,000"
   ],
   [
    "How much of the meals do you add back?",
    "50% x $4,000 = $2,000"
   ],
   [
    "What do you do with the tax-free interest?",
    "Subtract $3,000"
   ],
   [
    "What's taxable income?",
    "$90,000 + $18,000 + $2,000 - $3,000 = $107,000"
   ]
  ]
 },
 "your-money-or-the-companys": {
  "hook": "Treat your company like a stranger: write it down, charge interest, pay it back.",
  "bold": [
   "a written note, fair interest, a schedule and actual payments",
   "can be a dividend or wages",
   "over $10,000",
   "more than 50% of isn't allowed",
   "until that person counts it as income",
   "foreign owner of 25% or more",
   "starts at $25,000"
  ],
  "points": [
   [
    "Who counts as related",
    "This is for losses on sales. Shares owned by your family count as yours.",
    {
     "head": [
      "Who",
      "Related?"
     ],
     "rows": [
      [
       "Husband or wife, brothers and sisters",
       "Yes"
      ],
      [
       "Parents, grandparents, children and grandchildren",
       "Yes"
      ],
      [
       "A corporation or partnership where you own more than half",
       "Yes"
      ],
      [
       "In-laws, aunts, uncles and cousins",
       "No"
      ]
     ],
     "note": ""
    }
   ],
   [
    "What happens to the lost loss",
    "The loss isn't deductible for the seller. If the buyer later sells to a stranger for a gain, that old loss can lower the buyer's gain. It can't create a loss."
   ],
   [
    "Selling to your company at a gain",
    "If you sell something that can be depreciated to a company you own more than half of, the whole gain is ordinary income. No low capital gain rate. This stops people from selling to themselves just to start the depreciation over."
   ],
   [
    "Loans with low interest",
    "This is for loans between a company and its owner or workers. For the owner, the missing interest can look like a payout, and then interest paid back.",
    {
     "head": [
      "All the loans add up to",
      "What happens"
     ],
     "rows": [
      [
       "$10,000 or less",
       "Nothing"
      ],
      [
       "More than $10,000",
       "The IRS sets a fair rate each month, and the missing interest is treated as paid"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Moving property out",
    "When a corporation gives property to an owner, it's taxed as if it sold the property at full value. The owner may have a dividend, too. A partnership usually isn't taxed when it hands property to a partner. A sole proprietor just takes it back, with no sale."
   ],
   [
    "Forms for other countries",
    "Form 5471 is for certain U.S. people with a foreign corporation, often at 10% or more. The penalty starts at $10,000. Form 8865 is for foreign partnerships. A U.S. LLC with one foreign owner files Form 5472, too, even though it's ignored for income tax."
   ],
   [
    "Why courts care about loans",
    "They look at whether there's a note, interest, set payments, something to back the loan, and enough money to repay it. They also ask if a bank would have made it. For money an owner lends to a company, a missing note can turn it into stock."
   ],
   [
    "Common trap",
    "More than 50% is the line for most related-party rules. Exactly 50% isn't more than 50%. But 25% is the line for Form 5472, and family shares can push someone over either one."
   ]
  ],
  "ask": "Dan's land has a $30,000 basis. He sells it to his brother for $22,000. Later, his brother sells it to a stranger for $35,000",
  "tries": [
   [
    "How much of the loss can Dan deduct?",
    "$0. His brother is related"
   ],
   [
    "What's the brother's gain?",
    "$35,000 - $22,000 = $13,000"
   ],
   [
    "How much of it is taxed, after Dan's old loss of $8,000?",
    "$13,000 - $8,000 = $5,000"
   ],
   [
    "What if Dan had sold it to his son's wife instead?",
    "She's an in-law, so the family rule wouldn't stop the loss"
   ]
  ]
 },
 "kinds-of-trusts": {
  "hook": "If you can take it back, you pay the tax. If they say nobody pays, run.",
  "bold": [
   "grantor who puts property in",
   "a trustee who manages it",
   "taxed on that person's own return",
   "Every trust you can revoke is a grantor trust",
   "must pay out all income each year",
   "is complex",
   "is abusive"
  ],
  "points": [
   [
    "More strings that count",
    "A trust is a grantor trust if you or your spouse could get the property back, choose who enjoys it, borrow from it without good security, or have its income used for you. Paying for your own life insurance with its income counts, too. Small or unlikely powers may not count."
   ],
   [
    "How a grantor trust reports",
    "The income goes on the grantor's own return. The trustee can file a mostly blank Form 1041 with a statement attached. Or, with one grantor, the trustee can often skip Form 1041 and just give payers the grantor's Social Security number."
   ],
   [
    "When the grantor dies",
    "A trust you could cancel usually becomes one you can't. From then on it's a separate taxpayer, with its own number and its own Form 1041. The trust can choose to be treated as part of the estate for a while, using Form 8855."
   ],
   [
    "Simple this year, complex next year",
    "The type is checked every year. Corpus means the property inside the trust, not the income it earns.",
    {
     "head": [
      "This year the trust",
      "Type"
     ],
     "rows": [
      [
       "Has to pay out all its income, gives nothing to charity and pays out no corpus",
       "Simple"
      ],
      [
       "Hands out some corpus",
       "Complex"
      ],
      [
       "Ends",
       "Complex"
      ]
     ],
     "note": ""
    }
   ],
   [
    "U.S. trust or foreign trust",
    "A trust is domestic if a U.S. court can oversee it and U.S. people control all of its big decisions. If it misses either test, it's foreign.",
    {
     "head": [
      "Form",
      "What it's for"
     ],
     "rows": [
      [
       "Form 3520-A",
       "A U.S. owner of a foreign trust makes sure it's filed"
      ],
      [
       "Form 3520",
       "Deals with a foreign trust, and very large gifts from people abroad"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Signs of a trust scam",
    "Watch for promises to deduct personal costs, like your home or your kids' school. Watch for layers of trusts that pay each other, and for claims that income simply vanishes. The IRS looks at who really controls the property. You can report a promoter on Form 14242."
   ],
   [
    "Form 56",
    "A trustee or an executor is a fiduciary, which is someone who acts for others. They file Form 56 to tell the IRS that they've taken over, and again when the job ends. Then IRS letters go to the right person."
   ],
   [
    "Common trap",
    "The name on the paper doesn't decide who pays. A \"family trust\" or a \"business trust\" can still be a grantor trust. Ask who can cancel it, who can use the money, and who decides."
   ]
  ],
  "ask": "Name the person, the type or the form",
  "tries": [
   [
    "Mia's mom can cancel her trust any time. Who pays tax on its income?",
    "Her mom"
   ],
   [
    "Nobody can take this trust back, and the trustee may keep the income inside. What type is it?",
    "Complex"
   ],
   [
    "A trust usually pays out all its income. This year it also gave $500 to charity. What type is it this year?",
    "Complex"
   ],
   [
    "A new trustee takes over. Which form tells the IRS?",
    "Form 56"
   ]
  ]
 },
 "who-pays-the-trusts-tax": {
  "hook": "Money that leaves is taxed to the person who gets it. Money that stays climbs a very short ladder to 37%.",
  "bold": [
   "37% above that",
   "deducts what it pays out",
   "it keeps its type",
   "Capital gains are usually added to principal",
   "$600 for an estate",
   "$300 for a trust that must pay out all income",
   "$100 for other trusts",
   "5½ more months"
  ],
  "points": [
   [
    "Accounting income and DNI",
    "Accounting income is what the trust papers and state law call income. It decides what a simple trust must pay out. DNI is a tax number. It starts with taxable income, adds back the payout deduction and the exemption, adds net tax-free interest, and usually leaves out gains kept in corpus."
   ],
   [
    "The exemption",
    "These amounts are small, but they show up on tests. The exemption is lost in the final year.",
    {
     "head": [
      "Who",
      "Exemption"
     ],
     "rows": [
      [
       "An estate",
       "$600"
      ],
      [
       "A trust that must pay out all of its income",
       "$300"
      ],
      [
       "Other trusts",
       "$100"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Costs and the 2% list",
    "Trustee fees and tax preparation fees are deductible, because a person without a trust wouldn't have them. Costs that anybody could have, like most investment advice fees, aren't. If the trust has tax-free interest, part of its general costs can't be deducted."
   ],
   [
    "What the K-1 carries",
    "Income keeps its type on the way out. Tax-free interest stays tax-free, and qualified dividends stay qualified. If two people get payouts, each one usually gets a share of every type. In the final year, unused losses pass out to the beneficiaries, too."
   ],
   [
    "Two tiers",
    "Some payouts are required, and others are up to the trustee. The required ones use up DNI first. Here DNI is $18,000. The trust must pay Ava $15,000, and the trustee chooses to pay Joe $6,000. So a person in the second tier might owe less tax, or none at all.",
    {
     "head": [
      "Tier",
      "Taxed to that person"
     ],
     "rows": [
      [
       "First: Ava's required income",
       "$15,000"
      ],
      [
       "Second: Joe's payout",
       "$18,000 - $15,000 = $3,000"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Tax years, estimates and the extra 3.8%",
    "Trusts nearly always use a calendar year. An estate can choose a year that ends on the last day of any month, up to 12 months after the death. Estates skip estimated tax for the first two years. A 3.8% tax on investment income can start at $16,000 for a trust."
   ],
   [
    "Penalties",
    "Filing late costs 5% of the unpaid tax a month, up to 25%. Leaving out a K-1, or getting it wrong, costs $340 for each one. A trustee who pays everyone else before the IRS can owe the tax personally."
   ],
   [
    "Common trap",
    "A gift of a set sum or a certain item in the trust papers, paid in three parts or fewer, doesn't carry out DNI. So a $10,000 gift named in a will usually isn't income to the person who gets it."
   ]
  ],
  "ask": "A trust keeps all of its money. Its taxable income for 2026 is $10,000",
  "tries": [
   [
    "How much is the tax on the first $3,300?",
    "10% x $3,300 = $330"
   ],
   [
    "How much is taxed at 24%?",
    "$10,000 - $3,300 = $6,700"
   ],
   [
    "How much is the tax on that part?",
    "24% x $6,700 = $1,608"
   ],
   [
    "What's the whole tax?",
    "$330 + $1,608 = $1,938"
   ]
  ]
 },
 "running-a-charity": {
  "hook": "Three missed forms and you're out. Doing good doesn't make a side business tax-free.",
  "bold": [
   "Insiders can't take its profits",
   "can't take part in campaigns for office",
   "990-N if receipts are normally $50,000 or less",
   "990-EZ if under $200,000",
   "15th day of the 5th month",
   "three years in a row",
   "$1,000 or more of gross income"
  ],
  "points": [
   [
    "Which application",
    "Social welfare groups also send a notice on Form 8976.",
    {
     "head": [
      "Group",
      "Form"
     ],
     "rows": [
      [
       "Charities",
       "Form 1023"
      ],
      [
       "Charities with $50,000 or less a year and $250,000 or less of assets",
       "They can use Form 1023-EZ"
      ],
      [
       "Social welfare groups",
       "They can use Form 1024-A"
      ],
      [
       "Most other kinds, like social clubs and business leagues",
       "Form 1024"
      ]
     ],
     "note": ""
    }
   ],
   [
    "The 27-month rule",
    "Apply within 27 months after the month the group was formed, and its status usually goes back to day one. Apply later, and it usually starts on the day the form was sent. Churches don't have to apply. Neither do public charities that usually take in $5,000 or less a year."
   ],
   [
    "What the papers must say",
    "The group's papers have to limit it to charitable work. They also have to say its property goes to another charity or the government if it closes. Without that, the IRS can turn it down."
   ],
   [
    "Public charity or private foundation",
    "A 501(c)(3) group is treated as a private foundation unless it shows wide public support, or it's something like a church, a school or a hospital. Foundations have stricter rules. They usually pay a 1.39% tax on investment income, and must give away a set amount each year."
   ],
   [
    "Politics and pay",
    "A charity can't support or oppose a candidate at all. It can do a little lobbying about laws. If an insider is paid too much, that person owes a 25% tax on the extra, and 200% if it isn't fixed. A manager who knowingly said yes can owe 10%."
   ],
   [
    "Side businesses that aren't taxed",
    "Besides work by volunteers, there are breaks for selling donated goods and for services mostly for members, students or patients. Interest, dividends, royalties and most rent are left out. Rent is usually taxed if the building was bought with borrowed money."
   ],
   [
    "Late forms",
    "Form 8868 gives six more months. It doesn't work for the e-postcard.",
    {
     "head": [
      "Yearly receipts",
      "A late Form 990 costs"
     ],
     "rows": [
      [
       "Up to $1,339,500",
       "$25 a day, up to $13,000 or 5% of receipts, whichever is less"
      ],
      [
       "More than that",
       "$130 a day"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Using the profit for a good cause doesn't make a side business related. The work itself has to help the group's purpose. A museum selling prints of its art is related. The same museum running a car wash isn't."
   ]
  ],
  "ask": "Which yearly form does the group file?",
  "tries": [
   [
    "A garden club charity takes in $30,000 a year",
    "Form 990-N, the e-postcard"
   ],
   [
    "An animal shelter takes in $90,000 and has $40,000 of assets",
    "Form 990-EZ"
   ],
   [
    "A food charity takes in $300,000",
    "Form 990"
   ],
   [
    "A private foundation takes in $20,000",
    "Form 990-PF. Size doesn't matter"
   ]
  ]
 },
 "retirement-plans-at-work": {
  "hook": "What's good for the boss is good for the team. And the plan's money isn't your piggy bank.",
  "bold": [
   "the same percent for everyone",
   "25% of pay, up to $72,000",
   "100 or fewer workers",
   "up to $17,000",
   "by October 1",
   "up to $24,500",
   "ends the whole account's status",
   "15% a year, then 100%"
  ],
  "points": [
   [
    "Limits for a SEP",
    "The most for one person is 25% of pay, up to $72,000 in 2026, and only the first $360,000 of pay counts. If you're self-employed, the math works out to about 20% of net earnings. You can skip a year. There's a 10% tax on money put in above the deductible amount."
   ],
   [
    "More about SIMPLE plans",
    "The employer usually matches up to 3% of pay, or gives 2% to everyone who qualifies. Workers who are 50 or older can add $4,000 more in 2026. Taking money out in the first two years can cost 25% instead of 10%."
   ],
   [
    "More about 401(k) plans",
    "If you earned more than $150,000 from the employer last year, the extra has to be Roth. Most new plans have to sign workers up automatically, though small and new businesses are excused.",
    {
     "head": [
      "Age",
      "Extra you can add in 2026"
     ],
     "rows": [
      [
       "50 or older",
       "$8,000"
      ],
      [
       "60 to 63",
       "$11,250"
      ]
     ],
     "note": ""
    }
   ],
   [
    "The fairness tests",
    "A highly paid worker for 2026 usually owned more than 5%, or earned more than $160,000 last year. The plan usually has to cover at least 70% of the other workers, or pass another test. If over 60% of the money belongs to key people, it's top-heavy, and others usually must get 3% of pay."
   ],
   [
    "Who is a disqualified person",
    "The rule covers the employer, big owners, the person who runs the plan, and their close family. Lending, selling, renting or giving plan money to any of them can break it. The person pays 15% a year, on Form 5330. The IRA owner's own penalty is losing the IRA instead."
   ],
   [
    "Loans from a plan",
    "",
    {
     "head": [
      "401(k) loan",
      "The rule"
     ],
     "rows": [
      [
       "Most loans",
       "Paid back within 5 years, in even payments at least every three months"
      ],
      [
       "To buy your main home",
       "It can last longer"
      ],
      [
       "You miss the payments",
       "What's left is treated as paid out to you, and usually taxed"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Nonqualified plans",
    "These are promises to pay later, often just for bosses. The money usually stays the company's, so a worker could lose it if the company goes broke. Break the timing rules in section 409A, and the worker owes the tax now, plus 20% and interest."
   ],
   [
    "Common trap",
    "Look at when each plan has to start. A SEP can be set up by the return's due date, with extensions. A SIMPLE IRA for this year usually has to start by October 1."
   ]
  ],
  "ask": "Bev's company puts 8% of pay into its SEP for 2026. Bev is paid $90,000, and one worker is paid $35,000. Both qualify",
  "tries": [
   [
    "How much goes in for Bev?",
    "8% x $90,000 = $7,200"
   ],
   [
    "How much goes in for the worker?",
    "8% x $35,000 = $2,800"
   ],
   [
    "How much does the company pay in all?",
    "$7,200 + $2,800 = $10,000"
   ],
   [
    "Bev borrows from her SEP account. What happens?",
    "The whole account loses its status, so it's all taxable"
   ]
  ]
 },
 "a-farmers-income": {
  "hook": "Bad weather buys the extra animals one more year. A normal year's sales never wait.",
  "bold": [
   "can wait one year",
   "official disaster area",
   "Animals raised to sell go on Schedule F",
   "go on Form 4797",
   "2 years, or 4 years in a disaster area",
   "Crop insurance is income in the year you get it",
   "For personal items, they aren't income"
  ],
  "points": [
   [
    "What counts as a farm",
    "Raising crops, livestock, fruit, fish or poultry counts. So does running a ranch or an orchard. Pay for custom work, like harvesting for a neighbor with your machine, is farm income if you farm, too. Selling crops you bought for resale means subtracting what you paid."
   ],
   [
    "Raised or bought",
    "Animals you raised usually have no basis, because the feed was already deducted. So the whole price is gain. For animals you bought to sell again, subtract the cost in the year you sell them. The cash method works for most farms, but not for some large corporations."
   ],
   [
    "Holding times for animals",
    "This is how long you have to hold them for Form 4797 gain to get the long-term treatment.",
    {
     "head": [
      "Animal",
      "Hold it for"
     ],
     "rows": [
      [
       "Cattle and horses",
       "24 months or more"
      ],
      [
       "Other livestock",
       "12 months or more"
      ],
      [
       "Chickens and other poultry",
       "They don't count"
      ]
     ],
     "note": ""
    }
   ],
   [
    "The weather choices",
    "Replacing is for dairy or breeding animals.",
    {
     "head": [
      "Choice",
      "What it takes"
     ],
     "rows": [
      [
       "Wait a year for the income",
       "A statement with the return: the weather, how many animals you'd normally sell, and the math"
      ],
      [
       "Replace the animals in two years",
       "No disaster area is needed"
      ],
      [
       "Replace them in four years",
       "A federal disaster area"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Crop insurance, all or nothing",
    "If you wait on one crop's insurance, you wait on all of the ones that qualify in that business. The choice also covers federal disaster payments for lost crops. Insurance that pays because prices fell, not because the crop was hurt, can't wait."
   ],
   [
    "Crop loans",
    "A loan from the Commodity Credit Corporation isn't income at first. You can choose to count it as income when you get it. Then your basis in the crop is that amount. Giving up the crop to pay off the loan counts as a sale."
   ],
   [
    "Payments you can leave out",
    "Some government cost-sharing payments for saving soil and water can be left out, if they don't raise your yearly income by much. You can't deduct or write off the part they paid for. Conservation Reserve Program rent isn't one of them. It's taxed."
   ],
   [
    "Common trap",
    "Only the extra animals can wait. If a question gives the total sold, take away a normal year first. And check that the farmer uses the cash method."
   ]
  ],
  "ask": "Nell farms full time in an official drought area and uses the cash method. She usually sells 25 calves. This year she sells 40, for $850 each",
  "tries": [
   [
    "How many calves are extra?",
    "40 - 25 = 15"
   ],
   [
    "How much income can wait a year?",
    "15 x $850 = $12,750"
   ],
   [
    "How much counts now?",
    "25 x $850 = $21,250"
   ],
   [
    "Would she get this choice with the accrual method?",
    "No. It's for the cash method"
   ]
  ]
 },
 "a-farmers-tax-bill": {
  "hook": "One great year, three poorer ones: Schedule J shares the wealth. One payment by January 15, or everything by March 1.",
  "bold": [
   "evenly over the three years before",
   "It lowers income tax only",
   "at least two-thirds of gross income",
   "one payment by January 15",
   "file and pay everything by March 1",
   "cash rent goes on Schedule E",
   "paid over 4 years"
  ],
  "points": [
   [
    "How averaging works",
    "You pick how much farm income to move. It can include gain on farm equipment, but not on land. One third is added to each of the three years before, and the tax is figured with those years' rates. You don't amend the old returns. Fishing businesses can do this, too."
   ],
   [
    "Writing off farm property",
    "Section 179 and bonus depreciation can speed most of it up.",
    {
     "head": [
      "Years",
      "Property"
     ],
     "rows": [
      [
       "5",
       "Dairy and breeding cattle, and new machines"
      ],
      [
       "7",
       "Grain bins, fences and used machines"
      ],
      [
       "10",
       "Greenhouses and hog barns made for one purpose"
      ],
      [
       "15",
       "Drainage tile"
      ],
      [
       "20",
       "General barns"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Soil and water costs",
    "Leveling land or building ponds usually adds to the land's cost. But a farmer can choose to deduct it, if it fits a government-approved plan. The most in a year is 25% of gross income from farming. The rest carries forward."
   ],
   [
    "Prepaid feed and supplies",
    "A cash-method farmer can deduct feed bought for next year only if it's a real purchase, there's a business reason, and it doesn't distort income. There's also a limit. Prepaid supplies usually can't be more than 50% of the other farm costs."
   ],
   [
    "Estimated tax, by the numbers",
    "The one payment is the smaller of two-thirds of this year's tax or all of last year's. If you pay too little, Form 2210-F figures the penalty. Fishing businesses get the same rules."
   ],
   [
    "Low-profit years",
    "With the optional method, a farmer can report two-thirds of gross farm income as self-employment earnings, up to $7,560 in 2026. It works if gross farm income was $11,340 or less, or net profit was under $8,186. It can help earn Social Security credits."
   ],
   [
    "Farm workers",
    "Farms report pay once a year on Form 943, not every three months. Cash pay is hit with Social Security and Medicare tax if it passes either test. Pay to your own child under 18 usually isn't.",
    {
     "head": [
      "Test",
      "Cash or total pay in a year"
     ],
     "rows": [
      [
       "One worker",
       "$150 or more in cash"
      ],
      [
       "All workers together",
       "$2,500 or more"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Common trap",
    "Two-thirds means gross income, not profit, and it can be this year's or last year's. Also, cash rent for land doesn't count as farm income for this test. A crop share does."
   ]
  ],
  "ask": "Ola has a great year on her farm. She uses Schedule J to move $36,000 of farm income",
  "tries": [
   [
    "How much is added to each of the three earlier years?",
    "$36,000 / 3 = $12,000"
   ],
   [
    "How much does that cut her self-employment tax?",
    "$0"
   ],
   [
    "She expects to owe $18,000, and last year's tax was $15,000. How much is her one estimated payment?",
    "$18,000 x 2 / 3 = $12,000"
   ],
   [
    "She rents a field to a neighbor for cash. Which schedule?",
    "Schedule E"
   ]
  ]
 },
 "landlords-and-stuck-losses": {
  "hook": "Rent losses are stuck until a gain, a sale or a real estate pro sets them free.",
  "bold": [
   "more than 750 hours a year",
   "more than half of all your work",
   "one spouse has to pass both tests alone",
   "up to $25,000 of rental loss",
   "gone at $150,000",
   "sell your whole interest to someone unrelated",
   "27.5 years",
   "at least 80% of the rent is from homes"
  ],
  "points": [
   [
    "What counts as real estate work",
    "Building, buying, renting out, managing, leasing and selling real estate all count, if you materially participate. Reading reports as an investor usually doesn't. Keep a log or a calendar, because the IRS often asks for proof of the hours."
   ],
   [
    "Passing the test isn't enough",
    "A real estate professional still has to materially participate in each rental. With many rentals, that's hard. So they can choose to treat all of their rentals as one activity. That choice stays in place for later years, and it can make losses harder to free up."
   ],
   [
    "Material participation",
    "The best-known test is more than 500 hours a year. You can also pass if you did nearly all of the work, or if you worked over 100 hours and nobody else worked more. A spouse's hours count here, even if you file separately."
   ],
   [
    "Married, but filing separately",
    "The smaller allowance is for each spouse.",
    {
     "head": [
      "This year you",
      "The allowance"
     ],
     "rows": [
      [
       "Lived apart all year",
       "Up to $12,500. It starts to shrink at $50,000 of income, and it's gone at $75,000"
      ],
      [
       "Lived together at any time",
       "$0"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Rentals that aren't rentals",
    "If guests stay 7 days or less on average, tax law doesn't call it a rental activity. Then the $25,000 allowance is off the table, and you check the regular participation tests. If you give hotel-like services, it can go on Schedule C, with self-employment tax."
   ],
   [
    "Before the passive rules",
    "Losses pass through other limits first. Real estate loans from banks that only the property backs can count as at risk.",
    {
     "head": [
      "Gate",
      "What checks it"
     ],
     "rows": [
      [
       "1. Basis",
       "You need basis"
      ],
      [
       "2. Money at risk",
       "Form 6198"
      ],
      [
       "3. Passive losses",
       "Form 8582"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Renting to your own business",
    "If you rent a building to a business you work in, the profit isn't passive income. So you can't use it to soak up losses from other rentals. But a loss from it is still passive."
   ],
   [
    "Common trap",
    "Active participation is the easy test, and it gets the $25,000. Material participation is the hard one, and real estate professionals need it. Limited partners usually can't get the $25,000."
   ]
  ],
  "ask": "Gus and Fay file jointly with $130,000 of modified income. They help run a rental they own, and it loses $17,000. They have no passive income",
  "tries": [
   [
    "How far over $100,000 are they?",
    "$130,000 - $100,000 = $30,000"
   ],
   [
    "How much does the $25,000 shrink?",
    "50% x $30,000 = $15,000"
   ],
   [
    "How much of the loss can they use now?",
    "$25,000 - $15,000 = $10,000"
   ],
   [
    "How much has to wait?",
    "$17,000 - $10,000 = $7,000"
   ]
  ]
 },
 "the-vacation-cabin": {
  "hook": "Under 15 days rented: no tax, nothing to report. Over 14 days of your own: it's a home, and losses stop at the rent.",
  "bold": [
   "14 days or 10% of the days it's rented",
   "rented days divided by all days used",
   "Days it sat empty don't count",
   "limited to the rent",
   "the rent isn't income",
   "A deposit you plan to return isn't income",
   "Rent paid early is income when you get it"
  ],
  "points": [
   [
    "The order of deductions",
    "When a rental is also your home, deduct in order. Each step stops when the rent runs out, and the rest carries forward.",
    {
     "head": [
      "Order",
      "Costs"
     ],
     "rows": [
      [
       "First",
       "Mortgage interest, property tax and direct rental costs, like ads"
      ],
      [
       "Next",
       "Running costs, like power and repairs"
      ],
      [
       "Last",
       "Depreciation"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Two ways to split",
    "The IRS splits every cost by days used. Some courts have allowed splitting interest and property tax by the whole year, since they pile up every day. That leaves more room for other costs. Know the IRS way for the exam."
   ],
   [
    "Family at a fair price",
    "Renting to a relative at a fair price isn't personal use if it's their main home. Renting them a vacation place is, even at full price. A deal where you swap houses counts as personal days, too."
   ],
   [
    "Not trying to make a profit",
    "If you rent a place without a real plan to make money, like far below a fair price, you report the rent but can't deduct the costs. Showing a profit in 3 of the last 5 years helps prove you mean it."
   ],
   [
    "Repair or improvement",
    "Small choices can help.",
    {
     "head": [
      "What you do",
      "When it's deducted"
     ],
     "rows": [
      [
       "Fix a leak or paint a room",
       "Now. It's a repair"
      ],
      [
       "Put in a new roof or a new kitchen",
       "Over time. It's an improvement"
      ],
      [
       "Buy an item for $2,500 or less",
       "Often right away, if you make that choice"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Before the first renter",
    "Costs between the day a place is ready to rent and the day someone moves in are deductible. Lost rent for empty months isn't, because it was never income. If a renter pays one of your bills, that's rent, and then you deduct the bill."
   ],
   [
    "Where it goes",
    "Rent usually goes on Schedule E. If you give guests services like daily cleaning or meals, it goes on Schedule C. Rent you don't have to report, for fewer than 15 days, doesn't go anywhere, but keep your records."
   ],
   [
    "Common trap",
    "Count rented days at a fair price for the 10% test. Don't count the days it was only listed for rent. And an empty day is never a personal day."
   ]
  ],
  "ask": "Ike rents out a cabin for 75 days at a fair price and stays there for 25 days. The costs are $8,400, and the rent is $5,000",
  "tries": [
   [
    "Does it count as his home?",
    "Yes. 25 days is more than 14"
   ],
   [
    "What's the rental share of the costs?",
    "75 / 100 = 75%"
   ],
   [
    "How much is that?",
    "75% x $8,400 = $6,300"
   ],
   [
    "How much carries to next year?",
    "$6,300 - $5,000 = $1,300"
   ]
  ]
 },
 "exam-day": {
  "hook": "Two minutes each. Stuck? Pick, write the number down, and move on.",
  "bold": [
   "about 2 minutes each",
   "85 count toward your score",
   "You can't go back to a part you've finished",
   "2 hours 20 minutes left",
   "1 hour 10 minutes left",
   "Read the last line first",
   "one real, unexpired government ID"
  ],
  "points": [
   [
    "Signing up",
    "First get a PTIN, a tax preparer's number from the IRS. Then book with PSI, the company that gives the test, at least 24 hours ahead. Each part costs $317. Use the exact name on your ID. You can change the date for free up to 48 hours ahead. After that, you lose the fee."
   ],
   [
    "On the day",
    "Be there 30 minutes early. If you're 30 minutes late, you can't test. Phones, watches, coats, hats, notes, food and water stay in a locker. The test center gives you scratch paper and a pencil, and there's a calculator on the screen."
   ],
   [
    "Three kinds of questions",
    "Some ask a question. Some are a sentence you finish. And some say all of these are true EXCEPT one, so you're looking for the false one. Every question has four choices."
   ],
   [
    "Breaks",
    "Each one stops the clock for up to 10 minutes. Signing back in counts as part of the 10 minutes. You can skip a break. At a test center you can also take extra breaks, but the clock keeps running.",
    {
     "head": [
      "Break",
      "Time you want left"
     ],
     "rows": [
      [
       "After question 34",
       "2 hours 20 minutes"
      ],
      [
       "After question 67",
       "1 hour 10 minutes"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Testing at home",
    "You can also test at home while someone watches by webcam. You need a quiet room by yourself. Write your question numbers on the whiteboard.",
    {
     "head": [
      "What changes",
      "Test center",
      "At home"
     ],
     "rows": [
      [
       "To write on",
       "Scratch paper and a pencil",
       "An on-screen whiteboard"
      ],
      [
       "Extra breaks",
       "Yes, but the clock keeps running",
       "None"
      ]
     ],
     "note": ""
    }
   ],
   [
    "Your score",
    "You find out on the screen if you passed. Scores run from 200 to 800, and 500 passes. That isn't a percent. If you don't pass, the report shows which topics to study. You can take each part up to 4 times in one testing season."
   ],
   [
    "All three parts",
    "Part 1 is individuals, Part 2 is businesses, and Part 3 is representing people in front of the IRS. Take them in any order. Once you pass one, you have 3 years to pass the others."
   ],
   [
    "Common trap",
    "The exam uses one certain tax year, and it's usually not the year you're in. Amounts change every year, so study with that year's numbers. Look on the IRS website before you book."
   ]
  ],
  "ask": "Check your pace",
  "tries": [
   [
    "About how long should 10 questions take?",
    "20 minutes"
   ],
   [
    "You finish question 34 with 2 hours 30 minutes left. Ahead or behind?",
    "Ahead, by 10 minutes"
   ],
   [
    "You finish question 67 with 50 minutes left. Ahead or behind?",
    "Behind, by 20 minutes. Speed up a little"
   ],
   [
    "You've been stuck for 3 minutes. What now?",
    "Cross out the wrong ones, pick the best one left, and note its number"
   ]
  ]
 }
};
