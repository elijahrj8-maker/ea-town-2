// Made by studio/build_site.py from studio/rounds.py. Cards, orders and messages for the newer games, and which game each lesson has.
window.ROUNDS = {
"sort": {
"pick-your-business-type": {
"q": "What is it for income tax?",
"piles": [
"Sole proprietor",
"Partnership",
"Corporation"
],
"cards": [
[
"One person who teaches guitar, with no papers filed",
0
],
[
"Two friends who run a stand and split the profit",
1
],
[
"A business formed under a state's corporation law",
2
],
[
"An LLC with one owner and no choice made",
0
],
[
"An LLC with three owners and no choice made",
1
],
[
"An LLC with one owner that sent Form 8832 to change",
2
],
[
"Two owners who never signed an agreement",
1
]
],
"tip": "Count the owners first. Then ask if it's a corporation, or an LLC that asked to be one."
},
"the-new-business-calendar": {
"q": "When is it due, on the calendar year?",
"piles": [
"About February 1",
"March 15",
"April 15"
],
"cards": [
[
"W-2s to workers",
0
],
[
"A partnership's return",
1
],
[
"A regular corporation's return",
2
],
[
"An S corporation's return",
1
],
[
"Form 1099-NEC to a contractor",
0
],
[
"A sole proprietor's Schedule C",
2
],
[
"A partner's Schedule K-1",
1
]
],
"tip": "Partnerships and S corporations file a month before regular corporations and people."
},
"hobby-or-business": {
"q": "Which way does this clue point?",
"piles": [
"Toward a business",
"Toward a hobby"
],
"cards": [
[
"Keeps good records and a bank account for it",
0
],
[
"Made a profit in four of the last five years",
0
],
[
"Never changes anything after losing money",
1
],
[
"Does it mostly for fun, when there's time",
1
],
[
"Hires an expert to help earn more",
0
],
[
"Has no plan, and gets paid in pizza",
1
],
[
"Raises prices to stop losing money",
0
],
[
"Has no idea what it costs or earns",
1
]
],
"tip": "Acting like you want a profit points to a business. No single clue decides it."
},
"starting-a-partnership": {
"q": "What's usually taxed right away?",
"piles": [
"Usually taxed now",
"Usually not taxed yet"
],
"cards": [
[
"A capital interest for building the shop",
0
],
[
"Cash put in for a share",
1
],
[
"Land that's gone up in value, put in for a share",
1
],
[
"A profits interest for future work",
1
],
[
"A share of what's already there, for legal work",
0
],
[
"An old truck with no loan, put in for a share",
1
]
],
"tip": "Property for a share usually isn't taxed yet. A share of what's already there, for work, is pay."
},
"taxed-on-money-you-never-got": {
"q": "Does the partner report it as income now?",
"piles": [
"Yes, this year",
"Usually no"
],
"cards": [
[
"A share of profit left in the business bank account",
0
],
[
"A guaranteed payment for running the shop",
0
],
[
"Cash taken out from profit taxed last year",
1
],
[
"A share of the partnership's interest income",
0
],
[
"Another partner's share of the profit",
1
],
[
"Getting back cash you put in, up to your basis",
1
]
],
"tip": "You're taxed on your share and on guaranteed payments. Taking out cash usually isn't taxed, up to basis."
},
"a-partners-basis": {
"q": "What does it do to a partner's basis?",
"piles": [
"Raises it",
"Lowers it"
],
"cards": [
[
"Putting in cash",
0
],
[
"Taking out cash",
1
],
[
"A share of the profit",
0
],
[
"A share of the loss",
1
],
[
"The partnership borrows from a bank",
0
],
[
"The partnership pays off its loan",
1
],
[
"A share of a fine that can't be deducted",
1
],
[
"A share of tax-free interest",
0
]
],
"tip": "Money, profit and debt going up fill the bucket. Payouts, losses and paying off debt drain it."
},
"leaving-a-partnership": {
"q": "Kai sells his share. What kind of gain is it?",
"piles": [
"Ordinary income",
"Capital gain"
],
"cards": [
[
"His part of customer bills not taxed yet",
0
],
[
"His part of inventory that's gone up",
0
],
[
"His part of land held as an investment",
1
],
[
"Gain from old depreciation on the oven",
0
],
[
"The cafe's good name in town",
1
],
[
"Whatever is left after the hot assets",
1
]
],
"tip": "Unpaid bills, inventory and old depreciation are hot. The rest is usually capital gain."
},
"the-partnership-return": {
"q": "Can this small partnership opt out?",
"piles": [
"Can opt out",
"Can't opt out"
],
"cards": [
[
"Three people",
0
],
[
"Two people and a trust",
1
],
[
"A person and a regular corporation",
0
],
[
"Four people and another partnership",
1
],
[
"An S corporation with 5 owners, and one person",
0
],
[
"Two people and a dead partner's estate",
0
],
[
"One hundred and one people",
1
]
],
"tip": "It needs 100 or fewer partners, and none of them can be a trust or a partnership."
},
"starting-a-corporation": {
"q": "Does it count as property for Section 351?",
"piles": [
"Counts",
"Doesn't count"
],
"cards": [
[
"Cash",
0
],
[
"A building",
0
],
[
"Designing the company's toys",
1
],
[
"Legal work to set up the company",
1
],
[
"Equipment",
0
],
[
"A patent",
0
],
[
"A promise to work next year",
1
]
],
"tip": "Money counts as property here. Work doesn't, whether it's already done or only promised."
},
"the-corporations-own-tax-bill": {
"q": "How much of the dividend can it deduct?",
"piles": [
"50%",
"65%",
"Up to 100%"
],
"cards": [
[
"It owns 5% of the other company",
0
],
[
"It owns 25% of the other company",
1
],
[
"Both are in the same affiliated group",
2
],
[
"It owns 19% of the other company",
0
],
[
"It owns 20% of the other company",
1
],
[
"It owns 60% of the other company",
1
]
],
"tip": "Under 20% is half. From 20% up it's 65%. An affiliated group can deduct all of it."
},
"getting-money-out": {
"q": "The company has plenty of profits. What is it?",
"piles": [
"Treated as a dividend",
"Not a dividend"
],
"cards": [
[
"Cash paid out to all the owners",
0
],
[
"Fair pay for an owner's work",
1
],
[
"An owner's debt to the company, canceled",
0
],
[
"A truck sold to an owner for one dollar",
0
],
[
"An owner sells back every share and leaves",
1
],
[
"A real loan the owner pays back with interest",
1
],
[
"Pay far above what the work is worth",
0
]
],
"tip": "Look at what really happened, not the name. If an owner gets value as an owner, it's a payout."
},
"owning-an-s-corporation": {
"q": "Does it give the owner basis?",
"piles": [
"Gives basis",
"Doesn't give basis"
],
"cards": [
[
"Cash the owner puts in for stock",
0
],
[
"Guaranteeing the company's bank loan",
1
],
[
"The owner's own loan to the company",
0
],
[
"The company's loan from a bank",
1
],
[
"The owner's share of the profit",
0
],
[
"The company's unpaid bills to suppliers",
1
],
[
"Paying the bank because of a guarantee",
0
]
],
"tip": "Only your own money counts. A promise to pay adds nothing until you really pay."
},
"one-share-too-many": {
"q": "Can they own S corporation shares?",
"piles": [
"Can own shares",
"Can't own shares"
],
"cards": [
[
"A U.S. citizen",
0
],
[
"A partnership",
1
],
[
"The estate of an owner who died",
0
],
[
"A regular corporation",
1
],
[
"A nonresident alien",
1
],
[
"Someone who is a U.S. resident for tax",
0
],
[
"A voting trust",
0
],
[
"A partnership of two U.S. citizens",
1
]
],
"tip": "People, estates, and certain trusts and charities can own shares. Partnerships, corporations and nonresident aliens can't."
},
"what-counts-as-business-income": {
"q": "Is it income for the business?",
"piles": [
"Income",
"Not income"
],
"cards": [
[
"$500 in cash from a customer",
0
],
[
"A bank loan it still owes",
1
],
[
"Free repairs, traded for a guitar",
0
],
[
"Sales tax the state charges the buyer",
1
],
[
"Canceled debt, with no way out",
0
],
[
"The owner's savings, put into the shop",
1
],
[
"Interest on its bank account",
0
]
],
"tip": "Cash, trades and canceled debt count. Money you still owe, or are holding for the state, doesn't."
},
"the-cost-of-what-you-sell": {
"q": "You make toys. Where does the cost go?",
"piles": [
"In the toy's cost",
"Deducted separately"
],
"cards": [
[
"Wood and paint",
0
],
[
"A TV ad",
1
],
[
"Pay for the people who build toys",
0
],
[
"The sales team's pay",
1
],
[
"Power for the factory",
0
],
[
"Rent for the factory",
0
],
[
"A booth at a sales fair",
1
]
],
"tip": "If it helps make the toy, it goes in the toy's cost. If it helps sell the toy, it's separate."
},
"cash-or-accrual": {
"q": "When does it count, this year or next?",
"piles": [
"This year",
"Next year"
],
"cards": [
[
"Accrual: job done in December, paid in January",
0
],
[
"Cash: job done in December, paid in January",
1
],
[
"Cash: a check arrives Dec 30, cashed Jan 4",
0
],
[
"Accrual: repair done in December, paid in January",
0
],
[
"Cash: repair done in December, paid in January",
1
],
[
"Cash: supplies put on a credit card Dec 28",
0
],
[
"Accrual: job started and done in January",
1
]
],
"tip": "Cash follows the money, and a card charge counts as paid. Accrual follows the work."
},
"paying-your-team": {
"q": "Is it wages, or a tax-free perk?",
"piles": [
"Taxed as wages",
"Tax-free in 2026"
],
"cards": [
[
"A $25 gift card",
0
],
[
"Doughnuts now and then",
1
],
[
"$4,000 of school help, under a plan",
1
],
[
"A $200 cash bonus",
0
],
[
"A $300 monthly bus pass",
1
],
[
"A coat worth $500, given as a bonus",
0
],
[
"$50,000 of group life insurance",
1
]
],
"tip": "Cash and gift cards are always wages. Other perks are tax-free only when a rule says so, and only up to its limit."
},
"employee-or-contractor": {
"q": "What does this clue point to?",
"piles": [
"Employee",
"Contractor"
],
"cards": [
[
"The company sets the hours",
0
],
[
"She brings her own tools",
1
],
[
"He gets paid vacation",
0
],
[
"She could lose money on the job",
1
],
[
"The company trains him in its way",
0
],
[
"He works for many customers at once",
1
],
[
"She can hire her own helpers",
1
],
[
"It's steady work with no end date",
0
]
],
"tip": "Ask who's in control. No single clue decides it, so look at all of them together."
},
"writing-off-big-purchases": {
"q": "Which way of deducting is it?",
"piles": [
"Section 179",
"Bonus",
"Regular"
],
"cards": [
[
"You choose how much to deduct now",
0
],
[
"It can't be more than business income",
0
],
[
"It happens unless you choose out",
1
],
[
"It can create a loss",
1
],
[
"A bit each year for 7 years",
2
],
[
"A store building, over 39 years",
2
]
],
"tip": "Section 179 is a choice with an income limit. Bonus is automatic and has none. Regular takes years."
},
"start-up-costs-and-repairs": {
"q": "Which bucket does it go in?",
"piles": [
"Start-up cost",
"Repair",
"Improvement"
],
"cards": [
[
"Ads before opening day",
0
],
[
"Training workers before you open",
0
],
[
"Fixing one broken window",
1
],
[
"Patching a small leak",
1
],
[
"Adding a second floor",
2
],
[
"Replacing the whole roof",
2
]
],
"tip": "Before opening is start-up. Keeping it running is a repair. Better, restored or a new use is an improvement."
},
"cars-travel-meals-and-gifts": {
"q": "How much of the cost is deductible?",
"piles": [
"All of it",
"Half",
"None"
],
"cards": [
[
"The flight to a week of work meetings",
0
],
[
"Tolls on a business drive",
0
],
[
"Dinner with a customer",
1
],
[
"Your own meals on a work trip",
1
],
[
"Ball game tickets for a customer",
2
],
[
"Driving from home to your main job",
2
],
[
"A $20 gift to a customer",
0
]
],
"tip": "Meals are half, and fun and commuting are zero. Gifts count up to $25 a person each year."
},
"interest-taxes-insurance-and-bad-debts": {
"q": "The business uses the cash method. Deduct it?",
"piles": [
"Deduct it",
"Whack it"
],
"cards": [
[
"Fire insurance on the store",
0
],
[
"A parking fine",
1
],
[
"Interest on a loan for new ovens",
0
],
[
"A customer's bill that was never paid",
1
],
[
"The boss's share of payroll tax",
0
],
[
"Federal income tax",
1
],
[
"Life insurance that pays the business",
1
],
[
"Property tax on the store",
0
]
],
"tip": "Fines and federal income tax are out. So is a bill you never counted as income."
},
"home-office-and-rent": {
"q": "Is it a home office for tax?",
"piles": [
"Yes",
"No"
],
"cards": [
[
"A room used only for your business, daily",
0
],
[
"The kitchen table where you also eat",
1
],
[
"A studio in the yard, used only for business",
0
],
[
"A den for work and movie nights",
1
],
[
"A room where a W-2 employee works",
1
],
[
"A desk used for business twice a year",
1
],
[
"An office used only to meet your clients",
0
]
],
"tip": "It has to be your own business, only for business, and regular. A W-2 job doesn't count."
},
"the-qbi-deduction-for-businesses": {
"q": "At a very high income, does the type of work kill it?",
"piles": [
"Yes, it gets $0",
"No, check wages next"
],
"cards": [
[
"A law office",
0
],
[
"A bakery",
1
],
[
"A doctor's practice",
0
],
[
"A plumbing company",
1
],
[
"A consulting business",
0
],
[
"An architect's office",
1
],
[
"An accounting office",
0
]
],
"tip": "Law, health, accounting and consulting are service businesses. Architects and engineers got left off the list."
},
"business-credits-and-health-coverage": {
"q": "Is it a credit, a deduction or neither?",
"piles": [
"Credit",
"Deduction",
"Neither"
],
"cards": [
[
"Half of a $6,000 ramp cost, after $250",
0
],
[
"Part of the cost of a new retirement plan",
0
],
[
"Rent for the store",
1
],
[
"Ads for a sale",
1
],
[
"A parking fine",
2
],
[
"Tickets to a concert with a client",
2
]
],
"tip": "A credit cuts the tax itself. A deduction only cuts the income you're taxed on."
},
"when-a-business-loses-money": {
"q": "Which gate stops this loss?",
"piles": [
"Basis",
"At-risk",
"Passive"
],
"cards": [
[
"A partner's loss is over his basis",
0
],
[
"An S corporation owner's basis is zero",
0
],
[
"Nobody has to repay the loan",
1
],
[
"The money is protected against loss",
1
],
[
"The owner never works there",
2
],
[
"A silent partner only put in money",
2
]
],
"tip": "Go in order. Basis is what you put in, at-risk is what you could lose, and passive is about your work."
},
"selling-trading-or-losing-property": {
"q": "Can the gain wait, or is it taxed now?",
"piles": [
"It can wait",
"Taxed now"
],
"cards": [
[
"An office building swapped for a store",
0
],
[
"A truck traded for a newer truck",
1
],
[
"Condemned land, replaced in a year",
0
],
[
"A machine sold for cash",
1
],
[
"Cash you get in a building swap",
1
],
[
"Fire insurance money spent on a like machine",
0
],
[
"A swap finished after 200 days",
1
]
],
"tip": "Only real estate can be swapped. When property is taken or destroyed, buying a similar one in time lets the gain wait."
},
"reading-the-books": {
"q": "Going from book profit to taxable income, what do you do?",
"piles": [
"Add it back",
"Subtract it"
],
"cards": [
[
"Federal income tax in the books",
0
],
[
"Tax-free city bond interest",
1
],
[
"A fine the books subtracted",
0
],
[
"Extra tax depreciation",
1
],
[
"Half of the business meals",
0
],
[
"Life insurance money the company got",
1
],
[
"Entertainment costs",
0
]
],
"tip": "If the books took a cost that the return won't, add it back. If income isn't taxed, subtract it."
},
"your-money-or-the-companys": {
"q": "Does it look like a real loan?",
"piles": [
"Looks like a loan",
"Doesn't"
],
"cards": [
[
"A signed note",
0
],
[
"No date to pay it back",
1
],
[
"Interest a bank would charge",
0
],
[
"Nothing was ever paid back",
1
],
[
"Payments made every month",
0
],
[
"It pays for the owner's groceries",
1
],
[
"The owner just calls it a loan",
1
]
],
"tip": "Look for a note, interest, dates and real payments. The name by itself means nothing."
},
"kinds-of-trusts": {
"q": "Who pays tax on the trust's income?",
"piles": [
"The person who set it up",
"Someone else"
],
"cards": [
[
"You can cancel it any time",
0
],
[
"You gave up all control of it",
1
],
[
"Its income pays your own bills",
0
],
[
"The property comes back to you in a year",
0
],
[
"The kids get all the income, and you have no say",
1
],
[
"You can pick who gets the money each year",
0
],
[
"A bank runs it, and you can't change it",
1
]
],
"tip": "Keep the control, and you keep the tax. Give it all up, and the trust or the people it helps will pay."
},
"who-pays-the-trusts-tax": {
"q": "Who pays the tax?",
"piles": [
"The trust",
"The beneficiary"
],
"cards": [
[
"Interest the trust keeps",
0
],
[
"Rent paid out to a daughter, within DNI",
1
],
[
"A stock gain that stays in corpus",
0
],
[
"All the income of a simple trust",
1
],
[
"Dividends saved up for later",
0
],
[
"Income paid by day 65, if the trustee chooses",
1
],
[
"Income a complex trust pays out, within DNI",
1
]
],
"tip": "Money that stays in is taxed to the trust. Money that flows out is taxed to the person who gets it, up to DNI."
},
"running-a-charity": {
"q": "Is this money taxed for a charity?",
"piles": [
"Usually not taxed",
"Usually taxed"
],
"cards": [
[
"A cookie sale run by volunteers",
0
],
[
"A coffee shop with paid staff, open every day",
1
],
[
"A thrift shop that sells donated clothes",
0
],
[
"Interest from the bank",
0
],
[
"Tickets to a school's own play",
0
],
[
"A car wash business with paid workers",
1
],
[
"Selling ads all year in a magazine",
1
]
],
"tip": "Taxed money comes from a real business, run regularly, that doesn't help the group's purpose."
},
"retirement-plans-at-work": {
"q": "Is it allowed?",
"piles": [
"Allowed",
"Foul"
],
"cards": [
[
"The same percent for the boss and workers in a SEP",
0
],
[
"A loan from your SEP-IRA",
1
],
[
"A loan from a 401(k) that permits loans",
0
],
[
"Selling your old truck to the plan",
1
],
[
"Leaving a 5-year worker out of the SEP",
1
],
[
"Starting a SEP before the extended due date",
0
],
[
"Using the plan's cash to fix your house",
1
]
],
"tip": "Include the people who qualify, and never make deals with the plan's money."
},
"a-farmers-income": {
"q": "When is it taxed, or is it?",
"piles": [
"Taxed now",
"Can wait a year",
"Not income"
],
"cards": [
[
"A normal year's cows, sold as usual",
0
],
[
"Extra cows sold in an official drought area",
1
],
[
"A government subsidy for crops",
0
],
[
"Crop insurance, for corn usually sold next year",
1
],
[
"A crop loan he doesn't choose to count",
2
],
[
"A co-op's refund on the family's groceries",
2
],
[
"Yearly pay for letting land rest",
0
]
],
"tip": "Bad weather can move income to next year for a cash-method farmer. Subsidies are usually taxed right away."
},
"a-farmers-tax-bill": {
"q": "Which form does it go on?",
"piles": [
"Schedule E",
"Form 4835",
"Schedule F"
],
"cards": [
[
"Cash rent for a field",
0
],
[
"A crop share, and you never help",
1
],
[
"A crop share, and you help run the farm",
2
],
[
"Selling corn you grew",
2
],
[
"Renting a house in town to a family",
0
],
[
"A third of the crop, while you live far away",
1
],
[
"Feed and seed for your own farm",
2
]
],
"tip": "Cash rent is like any other rent. For a crop share, ask if the owner really takes part."
},
"landlords-and-stuck-losses": {
"q": "Can the rental loss come off their pay?",
"piles": [
"Yes, at least some",
"No, it's stuck"
],
"cards": [
[
"Helps run it, income of $80,000",
0
],
[
"Helps run it, income of $200,000",
1
],
[
"Full-time real estate pro who runs the rentals",
0
],
[
"Limited partner in a rental, income of $60,000",
1
],
[
"Helps run it, income of $140,000",
0
],
[
"Nurse with 300 hours of rentals, income of $190,000",
1
],
[
"Sold the whole rental to a stranger this year",
0
]
],
"tip": "Look for a real estate professional, a full sale, or someone who helps run it with income under $150,000."
},
"the-vacation-cabin": {
"q": "What kind of day is it?",
"piles": [
"Rented day",
"Personal day",
"Doesn't count"
],
"cards": [
[
"A stranger pays full price",
0
],
[
"Your brother stays for free",
1
],
[
"You spend the whole day fixing the roof",
2
],
[
"A friend pays half price",
1
],
[
"The cabin sits empty",
2
],
[
"You relax by the lake",
1
],
[
"You swap houses with a friend for the night",
1
],
[
"A couple rents it at a fair price",
0
]
],
"tip": "Full price from a stranger is a rented day. You, your family and cheap stays are personal days."
},
"exam-day": {
"q": "Does it save you time or cost you time?",
"piles": [
"Saves time",
"Costs time"
],
"cards": [
[
"Reading the last line first",
0
],
[
"Staying on one question for 20 minutes",
1
],
[
"Checking the clock after question 34",
0
],
[
"Adding up every number in the story",
1
],
[
"Writing down the number of a hard question",
0
],
[
"Taking an extra break in the middle of a part",
1
],
[
"Crossing out answers you know are wrong",
0
],
[
"Coming back 5 minutes late from a break",
1
]
],
"tip": "About 2 minutes a question. If you're stuck, pick one, write down its number, and move on."
}
},
"steps": {},
"mail": {},
"play": {
"pick-your-business-type": "sort",
"the-new-business-calendar": "sort",
"hobby-or-business": "sort",
"starting-a-partnership": "sort",
"taxed-on-money-you-never-got": "sort",
"a-partners-basis": "sort",
"leaving-a-partnership": "sort",
"the-partnership-return": "sort",
"starting-a-corporation": "sort",
"the-corporations-own-tax-bill": "sort",
"getting-money-out": "sort",
"owning-an-s-corporation": "sort",
"one-share-too-many": "sort",
"what-counts-as-business-income": "sort",
"the-cost-of-what-you-sell": "sort",
"cash-or-accrual": "sort",
"paying-your-team": "sort",
"employee-or-contractor": "sort",
"writing-off-big-purchases": "sort",
"start-up-costs-and-repairs": "sort",
"cars-travel-meals-and-gifts": "sort",
"interest-taxes-insurance-and-bad-debts": "sort",
"home-office-and-rent": "sort",
"the-qbi-deduction-for-businesses": "sort",
"business-credits-and-health-coverage": "sort",
"when-a-business-loses-money": "sort",
"selling-trading-or-losing-property": "sort",
"reading-the-books": "sort",
"your-money-or-the-companys": "sort",
"kinds-of-trusts": "sort",
"who-pays-the-trusts-tax": "sort",
"running-a-charity": "sort",
"retirement-plans-at-work": "sort",
"a-farmers-income": "sort",
"a-farmers-tax-bill": "sort",
"landlords-and-stuck-losses": "sort",
"the-vacation-cabin": "sort",
"exam-day": "sort"
}
};
