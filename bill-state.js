// bill-state.js
// Single source of truth. Update only when a new episode is published.

var BILL_STATE = {
  episode: "EP.37",
  fy:      "FY 2026",
  date:    "17 Dec 2026",
  concept: "Contingent Asset",

  // Drives the "Next entry" link on every episode page. Update this to the
  // new episode's own number/url/title each time a new episode is
  // published. Every past episode page compares its own number against
  // latestEpisode.number and resolves its "Next entry" link automatically:
  // no need to reopen and edit the previous episode's file by hand.
  latestEpisode: {
    number: 37,
    url:    "ep-37.html",
    title:  "Christmas Lottery: The Ledger Books the Cost Today. What About the Potential Winnings?"
  },

  // Homepage BillBoard "Insight" panel (index.html). Previously hardcoded in
  // the markup, which is how it drifted: it read "Lifestyle Inflation Impact /
  // EP.26", pairing EP.26's number with EP.19's concept. Now it lives here and
  // updates with everything else.
  insight: {
    label: "Contingent Asset / EP.37",
    html:  "Bill buys 2 lottery tickets at 5 euro each on 14 December. The ledger books the <strong>10</strong> euro as a cost the day he pays.<br><br>A possible prize is a contingent asset. It is recognised only when it is virtually certain, and the draw is on 6 January, after the year closes.<br><br>Cash goes from 2,922 to 2,912. Net assets stand at <strong>7,382</strong>.<br><br><strong>The ledger moves on the day he pays and waits for the day of the draw.</strong>"
  },




  // Employment and monthly-statement labels (added 9 Oct 2026).
  // currentContract: Bill's contract in force (EP.31: permanent contract, 1,740 net
  // from 1 Oct 2026). Shown in Meet Bill (entity record) and About (at a glance).
  // cashFlowPeriod / cashFlowPriorPeriod are the months the monthly block and its
  // prior-year comparison represent; they drive the labels of the monthly statement.
  // Update them together with the block (EP.34: first closed month on the new structure).
  currentContract: { since: "Oct 2026", net: 1740 },
  cashFlowPeriod:  "Nov 2026",
  cashFlowPriorPeriod: "Oct 2025",

  // FY2026 is the only open fiscal year. Update this by 1 each time a new
  // episode is published. FY2024 (9 EP) and FY2025 (11 EP) are closed and
  // stay static everywhere else in the site.
  fy2026EpisodeCount: 17,
  fy2024EpisodeCount: 9,
  fy2025EpisodeCount: 11,

  // Current period: monthly (EP.28, Aug 2026). EP.28 splits housing to make the
  // energy variance readable. Rent 600 was "bills included" (EP.16); the ~90
  // utilities share is now shown as its own line. Rent 510 + utilities 90 still
  // equals the 600 lease payment (EP.17 obligation 7,200 unchanged). The price
  // variance (+25, structural, market-driven) lifts utilities to 115 and drops
  // the typical monthly surplus permanently from 185 to 160. The consumption
  // variance (+17, one-off) is not baselined: it hits August only.
  //
  // EP.31 (22 Sep 2026) does NOT touch this block. The new contract runs from
  // 1 Oct 2026: 1,740 net and rent 750 (rent only, utilities excluded, so it
  // stays comparable with the 510 split out in EP.28). Nothing is earned or
  // owed until October, so the current period stays on the September numbers
  // and is rewritten when the first month in the new configuration is closed.
  // 9 Oct 2026, editorial decision: the current block now shows the new contract
  // structure instead of waiting for the October close. Income 1,740 and rent 750
  // (rent only) come from EP.31; every other line is held at the September value,
  // as EP.31 states ("other costs held constant until they can be measured in the
  // new city"). Surplus is derived: 1,740 - 750 - 115 - 250 - 80 - 25 - 30 - 150
  // - 80 = 260 (160 + 340 - 240). It was a run rate until EP.34.
  // EP.34 (3 Nov 2026): October is now a closed month on the new structure. Every
  // line except rent and income was held at the September value (canon continuity
  // rule, confirmed 31 Oct 2026), so the cash surplus stays 260.
  // EP.35 (17 Nov 2026): the block moves to November on the current run rate (decision of
  // 12 Nov 2026). Subscriptions 30 -> 36: the annual plan of a video streaming service
  // (70, 12 months, 6 a month) joins the recurring costs from November. Surplus 260 -> 254.
  // The prior-year column stays Oct 2025 (cashFlowPriorPeriod).
  income:     1740,
  rent:       -750,
  utilities:  -115,
  food:       -250,
  transport:  -80,
  phone:      -25,
  subs:       -36,
  social:     -150,
  misc:       -80,

  // Prior period: monthly, same month prior year = Oct 2025 (set 10 Oct 2026).
  // Not a closed episode month: derived from Sep 2025 (EP.18 actual, -90) plus
  // EP.18/EP.19. Canon totals: base surplus 105 (EP.18), new recurring costs 158
  // (EP.19: gym 35, coffee 50, streaming 13, train home 60), surplus -53. The
  // split of the 195 one-off first-month friction removed vs Sep 2025 (food -60,
  // transport -60, social -75) was agreed with Biagio on 10 Oct 2026.
  // Rule: with no significant event, Bill keeps earning and spending as before.
  prior_income:     1400,
  prior_rent:       -510,
  prior_utilities:  -90,
  prior_food:       -310,
  prior_transport:  -100,
  prior_phone:      -25,
  prior_subs:       -43,
  prior_social:     -230,
  prior_misc:       -145,

  // Homepage feature section (index.html). Rewritten at every publication so
  // the home reflects the latest entry instead of one fixed narrative. The
  // ledger card header (episode + concept) is filled from the fields above;
  // only eyebrow, headline, body and rows are written here.
  //   rows: label, val, tone ("pos" | "neg" | "" for neutral)
  //   divider: true inserts a rule above that row
  homeFeature: {
    eyebrow:  "Contingent asset",
    headline: "Christmas Lottery: The Ledger Books the Cost Today. What About the Potential Winnings?",
    body: [
      "On 14 December Bill buys 2 lottery tickets at 5 euro each. The 10 euro goes into the ledger as a cost the day he pays, a choice declared in the episode.",
      "The prize is another matter. A possible prize is a contingent asset, and it enters the ledger only when it is certain. The draw is on 6 January, after the year closes. Net assets go from 7,392 to 7,382, and cash from 2,922 to 2,912."
    ],
    rows: [
      { label: "Tickets bought (2 x 5)",           val: "-10",       tone: "neg" },
      { label: "Lottery tickets expense",          val: "10",        tone: "" },
      { label: "Prize recognised",                 val: "0",         tone: "" },
      { label: "Cash after purchase",              val: "2,912",     tone: "", divider: true },
      { label: "Net assets",                       val: "7,382",     tone: "", divider: true }
    ]
  },





  // Balance sheet - current (as at 11 Aug 2026). Updated on the solar month, not
  // per episode. Two effects run in parallel and both must be posted:
  //  - Cash: July's salary landed at month end and July's surplus (185, the old
  //    baseline; the utilities split takes effect from August) is banked, so
  //    savings rise 5,884 -> 6,069. Depreciation: smartphone amortises 11/month.
  // Net assets 11 Aug: 7,220 -> 7,394.
  //
  // EP.29 (25 Aug 2026): certification 1,500 capitalised under IAS 38, first
  // amortisation 62.50 booked at recognition -> intangible 1,437.50. Cash 6,069
  // -> 4,569. Net assets 7,394 -> 7,331.50.
  //
  // EP.30 (8 Sep 2026): new solar month, so the August accrual is posted, and
  // Bill's first liability is recognised.
  //  - Cash: August surplus (143, the actual figure, below the 160 baseline
  //    because August carried the one-off consumption variance) is banked:
  //    4,569 -> 4,712.
  //  - Depreciation: smartphone posts August, 125 -> 114. The intangible does
  //    NOT amortise here: its August rateo was already booked at recognition on
  //    25 Aug, so posting it now would double-count August. From October both
  //    assets amortise together each month.
  //  - Liability: 450 of work clothes bought on BNPL, 3 interest-free
  //    instalments of 150, first due 1 Nov. Booked in full now as clothing
  //    expense 450 and BNPL payable 450. No cash moves until November. Instalment
  //    schedule: 1 Nov / 1 Dec / 1 Jan, each -150, clearing the debt by January.
  // Net assets 7,331.50 -> 7,013.50 (cash +143, depreciation -11, clothes -450).
  //
  // EP.31 (22 Sep 2026): same solar month as EP.30, so no second monthly accrual
  // is posted, and signing the employment contract creates no entry at all: no
  // income is earned and nothing is owed until the job starts on 1 Oct.
  //  - Deposit: the new lease deposit, three months at 750, is transferred on
  //    22 Sep. Cash 4,712 -> 2,462, security deposits 1,200 -> 3,450. A deposit
  //    is recoverable, so this is asset to asset: total current assets stay at
  //    5,912 and net assets stay at 7,013.50. Only liquidity moves.
  //  - Bill therefore closes September holding two deposits. The old 1,200 is
  //    refunded on 1 Oct, when the keys go back, and is posted next time.
  // EP.36 (3 Dec 2026): November closed and the 1 Dec payments posted (BNPL 150, rent 750), then the first ETF
  // (2 Dec, 10 units at 30.00 = 300, no commission, TER 0.20% inside the fund, no entry). See the update log.
  // EP.37 (14 Dec 2026): 2 lottery tickets at 5 = 10 paid, expensed when paid (declared policy choice). The prize is a
  // contingent asset (IAS 37.31, 33, 89), not recognised: the draw is on 6 Jan 2027, after year end. Cash 2,922 -> 2,912.
  savings:    2912,
  deposit:    2250,
  intangible: 1249,
  phoneBookValue: 81,
  bnplPayable: 150,
  // EP.35 (17 Nov 2026): annual plan of a video streaming service, 70 paid on 17 Nov, 12 months
  // (Nov 2026 to Oct 2027), 6 a month, the last month 4. Prepaid expense, current asset. Cash 3,182 -> 3,112.
  // At 31 Dec 2026: 58 left (12 charged to FY 2026). Net assets unchanged at 7,247.
  prepaid:    64,

  // EP.36 (2 Dec 2026): units of a world index ETF, 10 at 30.00, measured at fair value through profit or loss
  // (IFRS 9, 4.1.4 and 5.7.1; IFRS 13 level 1). Carried at cost until the first adjustment, which falls at the
  // 31 Dec 2026 closing (FY 2026 annual closing episode). Shown as non-current in start.html (held as an investment).
  etf:        300,

  // Lease (EP.32, 1 Oct 2026). First time the running balance sheet carries a
  // lease. The previous lease (EP.17, 12 months at 600) used the IFRS 16 short-term
  // exemption: no right-of-use asset, no liability, rent expensed as it fell due.
  // A 48-month contract takes the new lease out of the exemption, and the two
  // lines enter here permanently.
  // Term 18 months (non-cancellable period; no extension is reasonably certain),
  // incremental borrowing rate 8.0%. Liability is the PV of the 17 payments
  // still outstanding after the 1 Oct payment; the ROU asset is that liability
  // plus the 750 paid at commencement. Split: 8,340 current, 3,676 non-current.
  // Monthly from October: depreciation 709 + interest on the liability.
  rouAsset:               11348,
  leaseLiability:         10672,
  leaseLiabCurrent:        8452,
  leaseLiabNonCurrent:     2220,

  // Balance sheet - prior year close (FY2025, Dec 2025)
  prior_savings: 4544,
  prior_deposit: 1200,
  prior_intangible: 0,
  prior_phoneBookValue: 213,
  prior_bnplPayable: 0,
  prior_prepaid: 0,
  prior_etf: 0,
  prior_rouAsset: 0,
  prior_leaseLiability: 0,

  // EP.33 (20 Oct 2026): same solar month as EP.32, so no monthly accrual is posted,
  // and the grant of 150 restricted stock units (20 euro a share on 1 Oct 2026, 3,000
  // at grant date, all vesting 1 Oct 2029, service condition only, equity-settled)
  // creates no entry in Bill's ledger. IFRS 2 is the company's accounting: 1,000 a
  // year, 83.33 a month, against equity. Every balance-sheet figure below is
  // unchanged from EP.32. Only vitals move (Future +2, see below).
  //
  // Vitals (EP.32). Cash 31 -> 36: the old 1,200 deposit is back and September's
  // surplus is banked, so the buffer rises 2,462 -> 3,072 against an income that
  // is now 1,740. Equity 56 -> 44 without Bill gaining or losing anything: net
  // assets move only +86.50, but recognising the lease adds 12,766 of assets and
  // 12,016 of liabilities, so the same net worth now sits on a balance sheet
  // almost three times the size. This is the IFRS 16 gross-up, and it is the number a
  // lender reads first. Stress 65 -> 64: rent goes 625 all-in to 750 rent-only
  // against 340 more income, so the ratio improves slightly, but the new city's
  // utilities are still unknown and 8,340 of the lease falls due within twelve
  // months. Future 66 -> 69: permanent contract, higher income, and a housing
  // horizon that is now measured rather than assumed.
  // EP.33: Cash 36, Equity 44 and Stress 64 hold, because nothing is posted. Future
  // 69 -> 71: a 3 year tie to the employer with a 3,000 grant behind it, conditional
  // on staying until 1 Oct 2029, so the horizon lengthens but nothing is banked.
  // EP.36: Cash 36 -> 33 (buffer 3,112 -> 2,922 after the 1 Dec payments and the purchase), Equity 45 -> 46,
  // Stress 66 unchanged, Future 71 -> 73 (Bill starts investing; decision of Biagio, 29 Nov 2026).
  cash:   33,
  equity: 46,
  stress: 66,
  future: 73,

  // Label for the homepage vitals panel. The comparison is always the close
  // of the last completed fiscal year against the current state. Change this
  // only when a fiscal year closes, never for an individual episode.
  priorFYLabel: "FY2025 close",

  // Prior vitals (FY2025 closing)
  prior_cash:   48,
  prior_equity: 55,
  prior_stress: 62,
  prior_future: 52
};

// Derived - current
BILL_STATE.surplus = BILL_STATE.income + BILL_STATE.rent + BILL_STATE.utilities +
                     BILL_STATE.food + BILL_STATE.transport + BILL_STATE.phone +
                     BILL_STATE.subs + BILL_STATE.social + BILL_STATE.misc;
BILL_STATE.totalAssets  = BILL_STATE.savings + BILL_STATE.deposit + BILL_STATE.prepaid + BILL_STATE.etf + BILL_STATE.intangible + BILL_STATE.phoneBookValue + BILL_STATE.rouAsset;
BILL_STATE.totalLiab    = BILL_STATE.bnplPayable + BILL_STATE.leaseLiability;
BILL_STATE.netAssets    = BILL_STATE.totalAssets - BILL_STATE.totalLiab;
BILL_STATE.totalEpisodes = BILL_STATE.fy2024EpisodeCount +
                           BILL_STATE.fy2025EpisodeCount +
                           BILL_STATE.fy2026EpisodeCount;

// Derived - prior
BILL_STATE.prior_surplus = BILL_STATE.prior_income + BILL_STATE.prior_rent +
                           BILL_STATE.prior_utilities + BILL_STATE.prior_food +
                           BILL_STATE.prior_transport + BILL_STATE.prior_phone +
                           BILL_STATE.prior_subs + BILL_STATE.prior_social +
                           BILL_STATE.prior_misc;
BILL_STATE.prior_totalAssets = BILL_STATE.prior_savings + BILL_STATE.prior_deposit + BILL_STATE.prior_prepaid + BILL_STATE.prior_etf + BILL_STATE.prior_intangible + BILL_STATE.prior_phoneBookValue + BILL_STATE.prior_rouAsset;
BILL_STATE.prior_totalLiab   = BILL_STATE.prior_bnplPayable + BILL_STATE.prior_leaseLiability;
BILL_STATE.prior_netAssets   = BILL_STATE.prior_totalAssets - BILL_STATE.prior_totalLiab;

// Update log
// EP.37 17 Dec 2026: Christmas lottery tickets (contingent asset, IAS 37). 2 tickets at 5 bought on 14 Dec 2026,
//   total 10: Dr Lottery tickets expense 10 / Cr Cash 10 (an expense when paid, declared policy choice: the ticket buys
//   a chance, not an asset that can be sold or recovered). The possible prize is a contingent asset, not recognised
//   (IAS 37.31), recognised only when virtually certain (IAS 37.33), disclosed only if probable (IAS 37.89).
//   Italian GAAP: art. 2423-bis c.c., OIC 11, OIC 31. The draw is on 6 Jan 2027, after the reporting date: the outcome
//   is not in the episode. IAS 10 is to be cited in the FY2026 closing episode (14 Jan 2027). Same solar month as
//   EP.36, so no monthly accrual. Cash 2,922 -> 2,912, assets 18,214 -> 18,204, liabilities 10,822 unchanged, net assets
//   7,392 -> 7,382. Vitals unchanged (Cash 33, Equity 46, Stress 66, Future 73). Monthly block stays on Nov 2026.
//   No new balance-sheet line. Files touched: ep-37.html, bill-state.js, ledger.html, sitemap.xml, plus about.html
//   (fallback net assets only).
// EP.36 3 Dec 2026: first ETF (IFRS 9 fair value through profit or loss). 10 units of a world index ETF bought
//   on 2 Dec at 30.00 = 300, no commission (bank offer until 31 Dec 2026, illustrative), TER 0.20% a year inside
//   the fund (0.60 a year on 300, about 5 a month), no entry: Dr Financial assets (ETF units) 300 / Cr Cash 300.
//   New solar month, so the November accrual is posted with this episode (same pattern as EP.34): salary 1,740
//   less recurring cash costs 730 = +1,010 (cash 3,112 -> 4,122); subscription expense 6 (prepaid 70 -> 64);
//   smartphone 11 (92 -> 81); certification 63 (1,312 -> 1,249); right-of-use depreciation 709 (12,057 -> 11,348);
//   lease interest 76 (11,346 x 8% / 12 = 75.64; liability 11,346 -> 11,422). November profit 1,740 - 730 - 6 - 11
//   - 63 - 709 - 76 = 145. Net assets 7,247 -> 7,392; at 30 Nov assets 19,114, liabilities 11,722 (BNPL 300, lease
//   11,422). 1 Dec payments posted as discrete entries (pattern of EP.32 and EP.34): BNPL instalment 150 (300 -> 150,
//   one instalment left, 1 Jan) and rent 750 (lease liability 11,422 -> 10,672: 8,452 current, 2,220 non-current,
//   PV of 15 payments at 8% / 12). Cash 4,122 -> 3,222 -> 2,922 after the ETF. After EP.36: assets 18,214 (cash
//   2,922, ETF 300, deposits 2,250, certification 1,249, smartphone 81, prepaid 64, right-of-use 11,348),
//   liabilities 10,822 (BNPL 150, lease 10,672), net assets 7,392. Vitals: Cash 36 -> 33, Equity 45 -> 46,
//   Stress 66 unchanged, Future 71 -> 73. The monthly block stays on Nov 2026 (surplus 254, prior column Oct 2025):
//   to be moved only on a decision. The first fair value adjustment falls at 31 Dec 2026 (closing episode).
//   New balance-sheet line (ETF), so start.html (buildSFP) gained a row. Files touched: ep-36.html, bill-state.js,
//   ledger.html (FY2026 archive), sitemap.xml, start.html, plus about.html (fallback net assets only).
// EP.35 17 Nov 2026: prepaid expense (annual plan of a video streaming service, Black Friday
//   offer). 70 paid on 17 Nov for 12 months (usual annual price 140, monthly plan 14, so 168
//   over 12 months): Dr Prepaid expense 70 / Cr Cash 70. Cash 3,182 -> 3,112, prepaid 0 -> 70,
//   total assets 18,893 and net assets 7,247 unchanged, liabilities 11,646 unchanged. Same
//   solar month as EP.34, so no monthly accrual is posted; November closes with the next
//   episode (6 to subscription expense, prepaid 70 -> 64). Cost 6 a month, last month 4
//   (70 / 12 = 5.83, whole euro, rounding in the last month). FY 2026 gets 12 (Nov, Dec), FY 2027
//   gets 58; at 31 Dec 2026 the 58 left is a current asset (IAS 1.66). Monthly block moved to
//   Nov 2026 on the current run rate: subs -30 -> -36, surplus 260 -> 254 (prior column
//   stays Oct 2025, -53). Vitals: Cash 37 -> 36, others unchanged. New balance-sheet line,
//   so start.html (buildSFP) gained a row; the home reads the state and needs no edit.
//   Files touched: ep-35.html, bill-state.js, ledger.html (FY2026 archive), sitemap.xml, plus
//   start.html for the new line and its note.
// Each new episode: bump fy2026EpisodeCount by 1, update latestEpisode to
// the new episode's own number/url/title, in addition to the usual figures.
// EP.34 3 Nov 2026: liability settlement (BNPL). First of 3 instalments, 150 on 1 Nov:
//   Dr BNPL payable 150 / Cr Cash 150. No expense: the 450 went to clothing expense on
//   8 Sep (EP.30). BNPL payable 450 -> 300. Instalments left: 1 Dec, 1 Jan.
//   New solar month, so the October accrual is posted with this episode. Whole euro from
//   here on (rule of 31 Oct 2026): entries are rounded and balances follow the posted entries.
//   October (salary 1,740 arrived at month end, before the 1 Nov payments; recurring costs
//   730 as in September: utilities 115, food 250, transport 80, phone 25, subs 30, social
//   150, misc 80): cash +1,010 (the 1 Oct rent of 750 was already posted at EP.32),
//   3,072 -> 4,082. Smartphone amortisation 11 (103 -> 92). Certification amortisation
//   63 (62.50 rounded, 1,375 -> 1,312; the last instalment absorbs the rounding).
//   Lease: right-of-use depreciation 709 (12,766 -> 12,057), interest 80 on the liability
//   (12,016 -> 12,096). October profit 1,740 - 730 - 11 - 63 - 789 = 147. Net assets
//   7,100 -> 7,247. Total assets 19,566 -> 19,793, liabilities 12,466 -> 12,546.
//   1 Nov payments: BNPL 150 and rent 750 (Dr Lease liability 750 / Cr Cash 750). The rent
//   is posted at EP.34 as a discrete payment, like the 1 Oct rent at EP.32, so the monthly
//   accruals bank only the non-rent flows. Lease liability 12,096 -> 11,346 (8,395 current,
//   2,951 non-current, same schedule method as EP.32). Cash 4,082 -> 3,182. Total assets
//   18,893, total liabilities 11,646, net assets 7,247.
//   Vitals: Cash 36 -> 37, Equity 44 -> 45, Stress 64 -> 66 (fixed monthly commitments
//   750 -> 900 until January), Future 71 unchanged.
//   Files touched: ep-34.html, bill-state.js, ledger.html (FY2026 archive), sitemap.xml.
// EP.33 20 Oct 2026: share-based payment (IFRS 2). Bill's grant letter: 150 restricted
//   stock units, granted 1 Oct 2026 at 20.00 a share, fair value at grant date 3,000.
//   Service condition only, all units vest 1 Oct 2029, equity-settled. Company cost
//   1,000 a year (83.33 a month) against equity, fixed at grant-date fair value.
//   Bill's ledger: no entry, nothing owned until the units vest. Same solar month as
//   EP.32, so no accrual. Net assets 7,100.00 unchanged, total assets 19,566, total
//   liabilities 12,466. Vitals: Future 69 -> 71, others unchanged. Tax on delivery
//   deliberately left out of the episode.
//   Files touched: ep-33.html, bill-state.js, and the FY2026 archive in ledger.html
//   (fy2026.html is now only a redirect to ledger.html#fy2026).
// EP.32 6 Oct 2026: lease liability measurement (IFRS 16). Bill has the keys and
//   the job has started. 48-month lease at 750, rent only. Lease term assessed at
//   18 months (cannot terminate before month 18, 6 months notice; furnished flat,
//   no penalty, nothing makes a longer stay reasonably certain). IBR 8.0%.
//   ROU 12,766 / lease liability 12,016 (8,340 current, 3,676 non-current), cash
//   -750 for the 1 Oct payment, which sits in the asset as rent paid in advance.
//   Gap to the 36,000 contract commitment: 22,500 from the term judgement, 734
//   from discounting. Monthly cost from October is 709 depreciation + interest,
//   789 in October against 750 of cash.
//   Also posted, September accrual (last complete month on the old structure):
//   cash +160, smartphone -11 (114 -> 103), certification -62.50 (1,437.50 ->
//   1,375.00). Old deposit refunded 1 Oct: cash +1,200, deposits 3,450 -> 2,250.
//   Net assets 7,013.50 -> 7,100.00. Total assets 7,463.50 -> 19,566, total
//   liabilities 450 -> 12,466.
//   Monthly blocks (current and prior) deliberately untouched: October is not
//   closed, so the current period still shows September on the old structure and
//   is rewritten at EP.34, the first close in the new configuration.
//   NOTE: this publication touched four files, not three. index.html gained two
//   balance-sheet rows (right-of-use asset, lease liability) because its rows are
//   hardcoded. From EP.33 the usual three-file rule applies again.
//   RESOLVED 31 Oct 2026: EP.17's text, tip and closing line all say the short-term
//   exemption applied (12 months, no right-of-use asset, no liability). Its BillBoard
//   had two stray rows (ROU 7,200 / lease liability -7,200); they were removed and the
//   Insight text rewritten. The editorial calendar was right.
// EP.31 22 Sep 2026: incremental analysis (job change). Permanent contract
//   signed, 1,740 net a month from 1 Oct against 1,400 today (+340). Rent rises
//   510 -> 750, rent only in both (+240). Incremental monthly result +100, other
//   costs held constant until they can be measured in the new city. No entry is
//   posted: signing is not a transaction, nothing is earned or owed until
//   October, and EP.30 is the same solar month so no second accrual either.
//   Same day, the new lease deposit is transferred: 3 x 750 = 2,250. Cash 4,712
//   -> 2,462, security deposits 1,200 -> 3,450. Asset to asset, so total current
//   assets hold at 5,912 and net assets hold at 7,013.50; only liquidity moves.
//   Cash 46 -> 31, stress 63 -> 65, future 61 -> 66. Bill closes September with
//   two deposits on the balance sheet. Pending for the next publication: old
//   deposit 1,200 refunded 1 Oct at the handover, and the 48-month lease running
//   from 1 Oct 2026 at 750 a month, rent only.
// EP.30 8 Sep 2026: recurring liability exposure (BNPL). Bill buys 450 of work
//   clothes on Buy Now, Pay Later, 3 x 150 interest-free, first instalment 1 Nov.
//   Booked in full: clothing expense 450, BNPL payable 450. No cash movement in
//   September. September update posts August: cash +143 (August actual surplus),
//   smartphone -11 (114); intangible unchanged (August already amortised at
//   EP.29). First liability on the balance sheet: net assets 7,331.50 -> 7,013.50.
//   Instalment schedule: 1 Nov / 1 Dec / 1 Jan, each -150 to cash and payable.
// EP.29 25 Aug 2026: intangible asset (IAS 38). Certification 1,500 capitalised,
//   amortised 62.50/month over 24 months. Cash 6,069 -> 4,569; intangible 1,437.50.
//   Same solar month as EP.28, so no second monthly accrual. Net assets 7,394 ->
//   7,331.50 (only the 62.50 first amortisation).
// EP.28 11 Aug 2026: budget variance (energy). Housing split into rent 510 +
//   utilities 90 (was 600 bills-included). Price variance +25 (structural)
//   lifts utilities to 115 and drops the typical surplus 185 -> 160. Consumption
//   variance +17 is one-off (August actual 143, not baselined). Prior block moves
//   to Aug 2025 (parents home, 900 in / 405 out / 495 surplus). Balance sheet
//   Cash +185 (July surplus banked), smartphone depreciation -11. Net assets 7,394.
// EP.27 28 Jul 2026: reallocation at delta zero. 3,000 (liquidated fund proceeds)
//   to a savings account at 2.10% nominal, 2,884 kept as operating buffer.
//   Net assets unchanged at 7,220.
//   Prior monthly block untouched: EP.26 and EP.27 are both July, so the YoY
//   reference stays Jul 2025.
// EP.26 14 Jul 2026: savings 5884, phone book value 136 (restated, see batch-3 audit). Prior period = Jul 2025 (900 income, parents home).
// EP.21 19 Jan 2026: FY2025 closing. savings 4544, deposit 1200 (restated, see audit).
// Sep 2025: relocation -1600. New job 1400/mo, rent 600. Surplus 185.
// Jun 2024 - Aug 2025: first job 900/mo, parents home. Surplus 495.
// Apr 2024: 1000 graduation gift.

// Visit counter (GoatCounter, no cookies). Lives here and in bill-state.js so
// every page that loads either file is counted; the flag avoids a double count
// on pages that load both. No external script: a single invisible request.
(function(){
  if (window.__delCounted) return;
  window.__delCounted = true;
  var h = location.hostname;
  if (h !== 'doubleentry.life' && h !== 'www.doubleentry.life') return;
  try {
    var q = 'p=' + encodeURIComponent(location.pathname) +
            '&t=' + encodeURIComponent(document.title) +
            '&r=' + encodeURIComponent(document.referrer) +
            '&s=' + screen.width + ',' + screen.height + ',' + (window.devicePixelRatio || 1) +
            '&rnd=' + Math.random().toString(36).slice(2);
    new Image().src = 'https://doubleentrylife.goatcounter.com/count?' + q;
  } catch (e) {}
})();
