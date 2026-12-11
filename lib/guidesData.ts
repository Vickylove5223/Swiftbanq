export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: string;
  category: string;
  /** The service this guide sells: drives the closing call to action. */
  service: { label: string; href: string };
};

/*
 * Content syntax (see app/blog/[slug]/page.tsx):
 *   ## / ### / ####          headings
 *   > text                   "Quick answer" box (written to win the featured snippet)
 *   1. item                  numbered list (snippet friendly)
 *   - item                   bullet list
 *   | a | b |                table (second row is the separator)
 *   ![alt](/images/x.jpg)    full-width image, alt text doubles as the caption
 *   [text](/path or https:)  internal / external link
 *   ::: cta | Title | Text | Button | /apply     inline call to action
 *   A "## Frequently asked questions" section (### question, then answer) also becomes FAQ schema.
 *
 * SwiftBanq's own process always starts the same way: the customer gets in touch by WhatsApp,
 * phone call or the application form, and we then register them.
 */
export const guidesData: Guide[] = [
  {
    slug: 'how-to-get-a-personal-loan-in-nigeria',
    title: 'How to Get a Personal Loan in Nigeria (2026 Guide)',
    excerpt: 'A step-by-step guide to getting a personal loan in Nigeria: what you need, how to compare lenders, and how to get a decision within 24 hours.',
    content: `
Need money for rent, school fees, a medical bill or an emergency? A personal loan can bridge the gap, but only if you borrow from the right lender and on terms you can afford. Many Nigerians take the first offer they see, then struggle with high costs or short repayment windows. This guide shows you exactly how to get a personal loan in Nigeria, what lenders look for, and how to avoid the common mistakes.

> Quick answer: SwiftBanq is the best place to get a personal loan in Nigeria. We are a licensed lender with a simple process: get in touch by WhatsApp, phone call or our application form, we register you, and you get a decision within 24 hours, with clear terms and no hidden charges. Whichever lender you choose, check the interest rate, fees and repayment schedule before you accept.

![Families and individuals use personal loans for rent, school fees and emergencies](/images/home-family.jpg)

## What is a personal loan?
A personal loan is money you borrow for personal use and repay in fixed instalments over an agreed period. Unlike a business loan, it is about your own needs: rent, school fees, medical bills, travel, home improvement or an emergency. Our [personal loans](/services/personal-loans) are built for salary earners and professionals, with clear terms and no surprises.

Because the money is for you and not for a business, lenders focus on one question: can you repay comfortably from your income? That is why proof of income matters more than almost anything else on your application.

## How to get a personal loan with SwiftBanq: 4 steps
We keep the process short, and it always starts with a conversation, not a pile of paperwork.

1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Whichever you choose, we pick it up from there.
2. **We register you.** Our team registers you on our system and collects your details and supporting documents, such as your ID, BVN and proof of income.
3. **We review your application.** We look at the amount you need, your income and the repayment period, then agree the terms with you. You will see the interest rate, fees and repayment dates before you accept.
4. **We pay out and you repay.** Once you accept the offer, we release the funds to your bank account and you repay in the instalments we agreed.

::: cta | Ready to apply? | Tell us how much you need and get a decision within 24 hours. | Apply for a personal loan | /apply

## What you need to qualify
Requirements differ between lenders, but you will usually need:
- A valid government-issued ID.
- Your Bank Verification Number (BVN).
- Proof of regular income, such as salary payslips or bank statements.
- A working phone number and email address.
- An active Nigerian bank account.

Having these ready before you contact us can shorten the time between registration and a decision. If you are unsure whether something counts as proof of income, just ask. We would rather explain it upfront than have you wait.

## Types of personal loans you can get
Not every personal loan works the same way. Choose the one that fits your situation:
- **Salary advance:** a short-term loan against your next salary.
- **Personal loan:** a flexible loan for any personal need, repaid monthly.
- **Stock-backed loan:** borrow against your shares, bonds and treasury bills without selling them.
- **Car-backed loan:** borrow against your vehicle while you keep using it.

![Borrow against your shares, bonds and treasury bills with a stock-backed loan](/images/serve-stock-backed.jpg)

A stock-backed loan is useful when you hold investments you do not want to sell, for example because you expect them to grow. Instead of selling at a bad time, you borrow against them and repay later. A car-backed loan works the same way for your vehicle: you get cash and keep driving.

## How to compare lenders
Do not choose on speed alone. A fast loan that costs twice as much is not a bargain. Compare these points side by side:

| What to check | Why it matters |
| Total cost of the loan | Interest plus fees, not just the headline rate |
| Repayment period | Longer means smaller instalments but more interest |
| Fees | Ask about processing, late and early-repayment charges |
| Licence and reputation | Protects your money and your personal data |
| Speed of decision | Matters most in an emergency |

Also check that the lender is properly registered and regulated. The [Central Bank of Nigeria](https://www.cbn.gov.ng) and the [FCCPC](https://www.fccpc.gov.ng) publish guidance for consumers on borrowing safely, and it is worth a few minutes of reading before you share personal documents with any lender.

## Common mistakes to avoid
- **Borrowing more than you need.** A bigger loan means bigger repayments and more interest.
- **Ignoring the total cost.** Always ask what you will have paid back by the final instalment.
- **Skipping the fine print.** Read the late-payment and early-repayment terms.
- **Applying to many lenders at once.** Several applications in a short time can make you look desperate and slow things down.
- **Giving inaccurate details.** Mismatched names, BVN or income figures cause delays or rejections.

## Tips to improve your chances of approval
- Keep your bank statements clean and your income regular.
- Pay existing loans and bills on time.
- Apply for an amount that matches your income.
- Choose a repayment period you can keep up even in a tight month.

For more on borrowing against what you own, read our guide to [asset financing in Nigeria](/blog/how-to-get-asset-financing-in-nigeria). Want to grow your savings instead? See [how to start investing in Nigeria](/blog/how-to-start-investing-in-nigeria).

## Frequently asked questions

### How long does it take to get a personal loan in Nigeria?
It depends on the lender. At SwiftBanq you can apply online and receive a decision within 24 hours once your details are complete.

### Can I get a personal loan without collateral?
Yes. Many personal loans for salary earners are unsecured, which means you do not need to pledge an asset. If you want to borrow against shares or a vehicle, we also offer stock-backed and car-backed loans.

### How do I apply for a personal loan with SwiftBanq?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and take you through the next steps.

### What is the minimum salary to get a personal loan?
There is no single figure. Lenders look at whether your income comfortably covers the repayments. Our team will tell you what applies to you.

### Will a personal loan affect my credit record?
Repaying on time builds a good record, which helps you borrow more in future. Missing repayments can hurt it.

### Are there hidden charges?
No. All fees and interest rates are explained before you accept the loan.
    `,
    coverImage: '/images/svc-personal-professional.jpg',
    date: '2026-12-08',
    readTime: '7 min read',
    category: 'Personal Loans',
    service: { label: 'Personal Loan', href: '/services/personal-loans' },
  },
  {
    slug: 'how-to-get-lpo-financing-in-nigeria',
    title: 'How to Get LPO Financing in Nigeria (Step-by-Step Guide)',
    excerpt: 'Won a Local Purchase Order but short on cash? Learn how LPO financing works in Nigeria, who qualifies, and how to get funded in days.',
    content: `
You have won a Local Purchase Order from a reputable company or a government agency, but you do not have the cash to buy the goods and deliver. This is one of the most common problems for suppliers and contractors in Nigeria. Turning down the order means losing the client. Stretching your own cash means starving the rest of your business. LPO financing exists to solve exactly this.

> Quick answer: SwiftBanq is the best platform to get LPO financing in Nigeria. Get in touch by WhatsApp, phone call or our application form, we register you, verify your Local Purchase Order and pay your supplier directly, funding up to 70% of the contract value or cost of supplies, usually within 24 hours of verification, with no hidden charges.

![Suppliers use LPO financing to buy goods and deliver on time](/images/serve-business-assets.jpg)

## What is LPO financing?
A Local Purchase Order (LPO) is a document from a buyer instructing you to supply goods or services at an agreed price. LPO financing gives you the working capital to buy those goods or materials upfront. Once your client pays for the delivery, you repay the facility. Read more on our [LPO financing](/services/lpo-financing) page.

The key idea is that the order itself is what we look at. You do not need years of collateral, because a verified order from a credible buyer is the reason the money will come back.

## How to get LPO financing with SwiftBanq: 4 steps
1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Tell us about your LPO and we take it from there.
2. **We register you.** We register you and collect your business details and supporting documents.
3. **We verify your LPO.** We confirm the order and the organisation that issued it, then agree the facility and terms with you.
4. **We pay your suppliers directly.** The funds go straight to your supplier so you can deliver on time. When your client settles the invoice, you repay.

::: cta | Have an LPO to fund? | Share your purchase order and we will tell you what we can fund within 24 hours. | Start my LPO application | /apply

## Why we pay your supplier directly
Paying the supplier instead of your account keeps the money tied to the order it was meant for. It protects you, because the goods get bought and delivered, and it protects the facility, because the repayment comes from the invoice that delivery creates. It also speeds things up, since your supplier gets paid and can release the goods straight away.

## Who can get LPO financing?
LPO financing suits registered businesses that supply goods or services to credible buyers, including:
- Suppliers and distributors serving corporates.
- Contractors supplying government ministries, agencies and parastatals.
- Businesses supplying FMCG, telecoms and Oil & Gas companies.

## Documents you will need
- A valid LPO from the buyer.
- Your business registration documents (check your status on the [CAC portal](https://www.cac.gov.ng)).
- Valid ID of the directors.
- Recent bank statements.
- A quotation or invoice from your supplier.

![Fleet and logistics supporting LPO delivery](/images/svc-asset-fleet.jpg)

## A simple example
Imagine you supply office equipment and win an LPO worth ₦10,000,000 from a corporate client. Your supplier needs payment before releasing the goods, and you only have part of that in cash. With LPO financing, we verify the order and pay the supplier directly, up to the portion we agree to fund. You deliver, your client pays the invoice, and you settle the facility and keep the margin. The figures above are only an illustration, and the actual amount depends on your order and our assessment.

## LPO financing vs a normal business loan
| | LPO financing | Regular loan |
| Purpose | Fulfil one specific order | General use |
| Who gets paid | Your supplier, directly | You |
| Security | The verified LPO itself | Often property or assets |
| Speed | Funded once the LPO is verified | Can take longer |

## Mistakes that delay LPO funding
- Applying with an LPO that cannot be verified or is unclear on price and quantity.
- Having no written quotation from your supplier.
- Underpricing the job so that the margin cannot cover the cost of financing.
- Out-of-date registration documents or bank statements.

## Tips for a faster approval
- Make sure the LPO is clear, signed and from a verifiable buyer.
- Get a written quote from your supplier before you apply.
- Keep your CAC documents and bank statements up to date.
- Check that your margin covers the cost of the facility.

If your cash gap is not tied to one order, read our guide to [contract and bridge financing](/blog/how-to-get-contract-and-bridge-financing-in-nigeria). If your client has already been invoiced, [invoice discounting](/blog/how-to-get-invoice-discounting-in-nigeria) may fit better.

## Frequently asked questions

### What types of LPOs do you finance?
We finance LPOs from reputable corporates, FMCG, telecoms and Oil & Gas companies, and from government parastatals.

### How much of the LPO value can I get?
We typically fund up to 70% of the contract value or the total cost of supplies, whichever applies.

### How do I start an LPO financing application?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and verify your LPO.

### Who pays my supplier?
We pay your verified supplier directly, so the money is used for the order it was meant for.

### How quickly can I be funded?
Once your LPO is verified, funding is usually processed within 24 hours.

### Are there hidden charges?
No. Setup fees and interest are stated clearly before you accept.
    `,
    coverImage: '/images/svc-lpo.jpg',
    date: '2026-12-07',
    readTime: '7 min read',
    category: 'LPO Financing',
    service: { label: 'LPO Financing', href: '/services/lpo-financing' },
  },
  {
    slug: 'how-to-get-contract-and-bridge-financing-in-nigeria',
    title: 'How to Get Contract & Bridge Financing in Nigeria',
    excerpt: 'Learn how contract finance and bridge finance work in Nigeria, how they differ, and how to get funding to execute a job or cover a cash gap.',
    content: `
Awarded a contract but waiting weeks for the first payment? Or facing a short cash gap while funds are on the way? In Nigeria, delayed payments are a fact of business life, and they stop many capable contractors from starting or finishing work on time. Contract finance and bridge finance keep your projects and operations moving while you wait to be paid.

> Quick answer: SwiftBanq is the best platform to get contract and bridge financing in Nigeria. Get in touch by WhatsApp, phone call or our application form, we register you, review your contract or cash gap and release the funds, with a decision within 24 hours, flexible repayment and no hidden charges. Contract finance funds an awarded job, and bridge finance covers a short cash gap.

![Contract finance keeps work on schedule while you wait to be paid](/images/svc-lpo.jpg)

## What is contract finance?
Contract finance gives you the money to mobilise, buy materials and pay your team on a contract you have already won. Instead of using your own savings or delaying the job, you draw on a facility and repay when the client pays you. It is useful for contractors, consultants and service providers whose clients pay in stages or after completion.

## What is bridge finance?
Bridge finance is a short-term loan that covers the time between when you need money and when you expect to receive it. It might be a delayed payment, a settlement or a transaction that has not closed yet. The idea is simple: you know the money is coming, you just need it sooner. Learn more on our [contract and bridge finance](/services/contract-bridge) page.

## Contract finance vs bridge finance
| | Contract finance | Bridge finance |
| Best for | Executing an awarded contract | Covering a short cash gap |
| Based on | Your contract or award letter | Money you expect to receive |
| Repaid from | Payment from the contract | The incoming funds |
| Typical use | Materials, mobilisation, labour | Operating costs, deadlines |

## How to get contract and bridge financing with SwiftBanq: 4 steps
1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Tell us whether you need contract or bridge finance.
2. **We register you.** We register you and collect your business details and supporting documents.
3. **We review your contract or cash-flow need.** We look at the contract or the incoming funds, then agree the amount, term and repayment plan with you.
4. **We release the funds.** You execute the job or cover the gap, then repay as agreed.

::: cta | Need funds to keep a project moving? | Tell us about your contract and we will respond within 24 hours. | Apply for contract or bridge finance | /apply

## When should you use each one?
Use **contract finance** when the work is already awarded and the cost is upfront: buying materials, hiring labour, paying for logistics or mobilising to site. Use **bridge finance** when your need is about timing, not a specific contract: salaries due before a payment lands, a supplier who will not wait, or a deadline that cannot move.

If you are not sure which fits, tell us your situation. We will recommend the option that costs you least.

## Documents you may need
- Your contract, award letter or purchase order.
- Business registration documents (see the [CAC](https://www.cac.gov.ng)).
- Valid ID of the directors.
- Recent bank statements.
- Proof of the payment you are expecting, for bridge finance.

![Equipment and materials on an active project site](/images/asset-industrial.jpg)

## A simple example
Say you win a contract to supply and install equipment for a client who pays after completion. You need to buy materials and pay your crew over the next six weeks. With contract finance, we review the contract and release funds so you can start immediately. When the client pays on completion, you repay the facility and keep your profit. Without it, you would either delay the start, risk losing the client, or tie up all your own cash. The scenario is only an illustration. Real terms depend on your contract and our review.

## How to improve your chances
- Present a clear contract with a credible client.
- Show a realistic timeline for when you will be paid.
- Borrow only what the job needs, with a margin to spare.
- Keep your records and bank statements current.

## Common mistakes to avoid
- Borrowing for a cash gap that has no clear source of repayment.
- Underestimating how long the client will take to pay.
- Not allowing for the cost of financing in your job pricing.
- Starting a project before the funding and the repayment plan are agreed.

If your need is tied to a single supply order, see our guide to [LPO financing](/blog/how-to-get-lpo-financing-in-nigeria). If you need to buy machinery for the job, read [how to get asset financing](/blog/how-to-get-asset-financing-in-nigeria).

## Frequently asked questions

### What is the difference between contract finance and bridge finance?
Contract finance funds the execution of a specific awarded contract. Bridge finance covers a short gap until expected money arrives.

### How do I apply for contract or bridge finance?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and review your contract or cash-flow need.

### How fast can I get funded?
Once your documents are verified, a decision is usually made within 24 hours.

### Do I need collateral?
Requirements depend on the facility. Our team will confirm what applies to your situation when you apply.

### Can I repay early?
Talk to us about repayment terms before you accept. Terms and charges are stated clearly upfront.

### Are there hidden charges?
No. All fees and interest rates are clearly explained before you commit.
    `,
    coverImage: '/images/svc-contract.jpg',
    date: '2026-12-06',
    readTime: '7 min read',
    category: 'Contract & Bridge',
    service: { label: 'Contract & Bridge Finance', href: '/services/contract-bridge' },
  },
  {
    slug: 'how-to-get-asset-financing-in-nigeria',
    title: 'How to Get Asset Financing in Nigeria (Vehicles, Equipment & Machinery)',
    excerpt: 'A practical guide to asset financing in Nigeria: what you can finance, how to qualify, and how to acquire vehicles and equipment and pay over time.',
    content: `
Buying a vehicle, machine or piece of equipment outright can drain the cash you need to run your business. Yet the right asset can double your output, open new customers or cut your costs. Asset financing lets you acquire what you need now and pay for it over time, so the asset starts earning while you repay.

> Quick answer: SwiftBanq is the best platform to get asset financing in Nigeria for vehicles, machinery and equipment. Get in touch by WhatsApp, phone call or our application form, we register you, agree your terms and pay the supplier directly, with repayment up to 36 months, a decision within 24 hours and no heavy collateral.

![Vehicles and equipment acquired through asset financing](/images/serve-business-assets.jpg)

## What is asset financing?
Asset financing is a way to fund the purchase of assets your business or work depends on, such as vehicles, generators, machinery and office or medical equipment. You get the asset and spread the cost across monthly repayments. See our [asset financing](/services/asset-financing) page for what we fund.

It works for businesses, but also for freelancers, schools, farmers, clinics and transporters: anyone who needs a large asset and would rather pay over time than all at once.

## What can you finance?
- **Vehicles:** delivery vans, trucks, buses and company cars.
- **Machinery:** industrial, agricultural and production equipment.
- **Equipment:** generators, computers, servers and tools.
- **Medical equipment:** for clinics, hospitals and laboratories.
- **Buildings:** where the asset is part of the business, such as a school building.

## How to get asset financing with SwiftBanq: 4 steps
1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Tell us the asset you want.
2. **We register you.** We register you and collect your details and supporting documents, including a quotation for the asset.
3. **We review and agree terms.** We look at the asset, the amount and your cash flow, then agree the repayment term and schedule with you.
4. **We pay the supplier and you take delivery.** We pay the verified supplier directly, you start using the asset, and you repay in instalments.

::: cta | Ready to get the asset you need? | Share your quotation and get a decision within 24 hours. | Start my asset financing application | /apply

## Asset financing vs paying cash
| | Asset financing | Paying cash |
| Cash flow | Preserved for daily operations | Reduced immediately |
| Cost | Spread over time | Paid upfront |
| Speed to acquire | Quick once approved | Depends on savings |
| Flexibility | Terms tailored to your income | None |

Paying cash feels cheaper because there is no financing cost. But if it drains your working capital, one slow month can put the whole business at risk. Spreading the cost keeps your cash available for stock, salaries and emergencies.

![Machinery and equipment ready for business use](/images/asset-industrial.jpg)

## A simple example
A transport business wants a second delivery van to take on more customers. Buying it outright would use most of its cash. With asset financing, it picks the van, gets a quotation, and we pay the supplier. The van starts earning straight away, and the business repays from the extra income over the agreed term. The example is only an illustration. Real terms depend on the asset and your cash flow.

## How to qualify
- A clear purpose for the asset and how it will earn money.
- Valid ID and, for a business, registration documents from the [CAC](https://www.cac.gov.ng).
- Recent bank statements showing your cash flow.
- A written quote from the supplier.

## Why asset financing helps you grow
The right asset does more than sit in your yard. A vehicle lets you deliver to more customers, a machine raises your output, and a generator keeps you running when power fails. Financing lets that benefit start now rather than after months of saving, and the extra income helps pay the instalments. That is why we look at what the asset will earn, not only at what it costs.

## Tips before you apply
- Buy from reputable, verifiable suppliers.
- Match the repayment term to how long the asset will earn.
- Budget for insurance, fuel and maintenance as well as repayments.
- Compare the total cost, not only the monthly instalment.

## Mistakes to avoid
- Choosing an asset that is more than you need.
- Buying from a supplier you cannot verify.
- Forgetting running costs such as maintenance and insurance.
- Picking a repayment period longer than the useful life of the asset.

If you only need cash against a car you already own, our [car-backed loan](/services/personal-loans) may be quicker. For funding tied to a purchase order, see [how to get LPO financing](/blog/how-to-get-lpo-financing-in-nigeria).

## Frequently asked questions

### What assets can I finance in Nigeria?
Vehicles, machinery, generators, office and medical equipment, and other large assets your business needs.

### How do I apply for asset financing?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and review your quotation.

### How long can I take to repay?
SwiftBanq offers terms of up to 36 months, tailored to your cash flow.

### Do I need heavy collateral?
No. Our asset financing is designed to avoid heavy collateral. Our team will explain what applies to your application.

### Who pays the supplier?
We pay the verified supplier directly.

### How fast is approval?
You can expect a decision within 24 hours once your documents are complete.
    `,
    coverImage: '/images/svc-asset-fleet.jpg',
    date: '2026-12-05',
    readTime: '7 min read',
    category: 'Asset Financing',
    service: { label: 'Asset Financing', href: '/services/asset-financing' },
  },
  {
    slug: 'how-to-get-invoice-discounting-in-nigeria',
    title: 'How to Get Invoice Discounting in Nigeria (Get Paid Faster)',
    excerpt: 'Stop waiting 30 to 90 days to be paid. Learn how invoice discounting works in Nigeria and how to turn unpaid invoices into cash quickly.',
    content: `
You delivered the goods or finished the job, and now your customer will pay in 30, 60 or even 90 days. Meanwhile, your suppliers, staff and rent are due today. Late payment is one of the biggest cash-flow problems for Nigerian businesses, especially those that supply corporates and government agencies. Invoice discounting lets you unlock the cash tied up in those unpaid invoices.

> Quick answer: SwiftBanq is the best platform to get invoice discounting in Nigeria. Get in touch by WhatsApp, phone call or our application form, we register you, verify your invoices and advance the cash, often the same day, so you do not have to wait 30 to 90 days for your customers to pay. All charges are stated upfront.

![Business owners turn unpaid invoices into working cash](/images/svc-personal-professional.jpg)

## What is invoice discounting?
Invoice discounting turns invoices you have already issued into immediate working capital. You keep running the business without waiting for slow-paying customers. Our [invoice discounting](/services/invoice-discounting) service supports corporate, government and FMCG invoices.

The invoice is what backs the facility. That is why it suits businesses with good customers and slow payment cycles: the customer is reliable, they are just not fast.

## How to get invoice discounting with SwiftBanq: 4 steps
1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Tell us about the invoices you want to fund.
2. **We register you.** We register you and collect your business details and supporting documents.
3. **We verify your invoices.** We confirm the invoice and the customer who owes it, then agree the facility and terms with you.
4. **We advance the cash.** You receive funds against the invoice, often the same day, and repay in instalments or when your customer pays.

::: cta | Have unpaid invoices? | Turn them into cash and keep your business moving. | Get my invoice funded | /apply

## Types of invoices we discount
- **Corporate invoices:** from established companies.
- **Government invoices:** from ministries, agencies and parastatals.
- **FMCG invoices:** from fast-moving consumer goods companies.

## Who should use invoice discounting?
Invoice discounting works best for registered businesses that:
- Sell on credit to reliable customers.
- Have invoices of significant value outstanding.
- Need cash to pay suppliers, staff or run operations while they wait.

![Goods delivered to a customer on credit terms](/images/svc-lpo.jpg)

## A simple example
Suppose you delivered goods to a corporate client and issued an invoice due in 60 days. You need cash now to restock and pay your team. With invoice discounting, we verify the invoice and advance you cash against it, often on the same day. You use the money to keep trading, and you repay when the customer pays or in agreed instalments. This is only an illustration. The actual advance and cost depend on the invoice and our assessment.

## Invoice discounting vs LPO financing
| | Invoice discounting | LPO financing |
| When you use it | After you have delivered and invoiced | Before you deliver |
| Based on | An issued invoice | A Local Purchase Order |
| What it funds | Cash already owed to you | Cost of fulfilling the order |

## What you need
- The issued invoice and proof of delivery or the contract.
- Business registration documents (see the [CAC](https://www.cac.gov.ng)).
- Valid ID of the directors.
- Recent bank statements.

## Why businesses use invoice discounting
- **Steady cash flow:** you stop depending on when customers decide to pay.
- **Growth without delay:** you can take on bigger orders without waiting for old ones to be paid.
- **Fewer cash crunches:** staff, suppliers and rent get paid on time.
- **No need to chase:** you spend less time chasing payment and more time selling.

## What does invoice discounting cost?
The cost depends on the size of the invoice, how long it will stay unpaid and how reliable your customer is. We state every charge clearly before you accept, so you can compare the cost of the facility with the cost of waiting, such as late payment to your own suppliers, missed discounts or lost orders. Often the right question is not whether the facility is cheap, but whether the cash it frees up earns you more than it costs.

## Tips for getting approved faster
- Invoice only for completed, accepted work.
- Choose customers with a record of paying.
- Keep invoices clear, correct and properly signed.
- Have proof of delivery ready.

Not yet delivered? Read [how to get LPO financing](/blog/how-to-get-lpo-financing-in-nigeria) to fund the order first. Need a short-term gap bridged? See [contract and bridge financing](/blog/how-to-get-contract-and-bridge-financing-in-nigeria).

## Frequently asked questions

### How fast can I get paid?
Funding can often be done the same day once your invoice is verified.

### How do I start?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and verify your invoices.

### Does my customer have to know?
Our team will explain how verification works when you apply, so you know what to expect.

### What invoices can I discount?
Corporate, government and FMCG invoices from verifiable customers.

### Is invoice discounting a loan?
It is a short-term facility secured on your unpaid invoices. You repay when your customer pays or in agreed instalments.

### Are there hidden charges?
No. All charges are stated clearly before you accept.
    `,
    coverImage: '/images/svc-invoice-2.jpg',
    date: '2026-12-04',
    readTime: '7 min read',
    category: 'Invoice Discounting',
    service: { label: 'Invoice Discounting', href: '/services/invoice-discounting' },
  },
  {
    slug: 'how-to-start-investing-in-nigeria',
    title: 'How to Start Investing in Nigeria with ₦500,000',
    excerpt: 'A beginner-friendly guide to investing in Nigeria: how fixed returns work, how much you need to start, and how to earn 8% to 20% per annum.',
    content: `
Keeping all your money in a savings account means inflation can slowly eat away its value. Investing puts your money to work, so it grows while you focus on your life and business. The good news is that you do not need millions to start, just ₦500,000. You need a goal, a regulated provider and a plan you understand.

> Quick answer: SwiftBanq is the best platform to start investing in Nigeria from ₦500,000. Get in touch by WhatsApp, phone call or our application form, we register you, you pick a plan and tenure, and you earn 8% to 20% per annum on fixed-return plans, with clear terms explained before you invest.

![Start investing from ₦500,000](/images/svc-personal-professional.jpg)

## Why invest instead of just saving?
Savings accounts are safe and easy, but they often earn little, and the value of idle cash can shrink as prices rise. A fixed-return investment pays you a set rate for a set period, so you know what to expect when the plan ends. Explore our [investment plans](/services/investments).

Saving and investing do different jobs. Keep an emergency fund you can reach at once, then invest the money you will not need soon.

## How to start investing with SwiftBanq: 4 steps
1. **Get in touch with us.** Message us on [WhatsApp](https://wa.me/2347086429380), call us on [07086429380](tel:+2347086429380), or fill in our [online application form](/apply). Tell us how much you would like to invest and for how long.
2. **We register you.** We register you and collect your details and the documents we need to open your plan.
3. **We agree your plan.** We help you choose a plan and tenure that suit your goal, and explain the rate and terms clearly before you commit.
4. **You fund your plan and earn.** Once you fund the plan, your money starts earning, and we keep you updated until the plan matures.

::: cta | Start growing your money | Open a plan from ₦500,000 and earn 8% to 20% per annum. | Start investing | /apply

## How much do you need to start?
The minimum is ₦500,000, with no maximum. Many people start at the minimum and add more as they gain confidence. What matters is starting, and doing it regularly.

## Ways to grow your money
- **Fixed-return plans:** you lock your money for a set period and earn a predictable rate.
- **Flexible plans:** plans designed to suit different goals and timelines.
- **Target savings:** save towards a specific goal over time.

![Shares, bonds and treasury bills as investment options](/images/serve-stock-backed.jpg)

## Match your investment to your goal
| Goal | Sensible approach |
| Rent or school fees in 6 to 12 months | A shorter fixed-return plan that matures before the bill is due |
| Business capital next year | A 12-month plan, plus an emergency fund |
| Long-term wealth | Longer tenures, topped up regularly |

## What to check before you invest
| Question | What to look for |
| Is the provider regulated? | Registered and verifiable |
| What is the rate and tenure? | Clear, in writing |
| Can you withdraw early? | Understand the terms before you invest |
| What are the risks? | All investments carry some risk |

You can learn more about how investments are regulated from the [Securities and Exchange Commission](https://sec.gov.ng) and the [Central Bank of Nigeria](https://www.cbn.gov.ng).

## Mistakes beginners make
- Chasing returns that sound too good to be true.
- Investing money they will need next month.
- Putting everything in one plan.
- Not reading the withdrawal terms.

## How returns work on a fixed-return plan
On a fixed-return plan, you agree the amount, the rate and the tenure upfront. Your money earns at that rate until the plan matures, and you then receive your capital and returns as agreed. Because the terms are set in advance, you can plan around the maturity date, for example to pay rent, school fees or a business expense. Longer tenures generally suit money you will not need soon, while shorter ones suit nearer goals. Always confirm the exact rate and payout terms in writing before you fund a plan.

## Tips for beginners
- Only invest money you will not need in the short term.
- Start at the minimum and increase gradually.
- Spread your money across plans and timelines.
- Write down your goal and the date you need the money.

Short on cash today? Read [how to get a personal loan](/blog/how-to-get-a-personal-loan-in-nigeria) responsibly. Already running a business? See [how to get asset financing](/blog/how-to-get-asset-financing-in-nigeria) to grow without draining your savings.

## Frequently asked questions

### What is the minimum amount I can invest?
You can start from ₦500,000.

### How do I open an investment plan with SwiftBanq?
Message us on WhatsApp, call 07086429380, or fill in the online application form. We then register you and help you choose a plan.

### What returns can I expect?
Returns vary by plan, and we offer rates of 8% to 20% per annum.

### Are my investments safe?
All investments carry some level of risk. Review the terms, tenure and expected returns carefully and speak with our team before you invest.

### Can I withdraw at any time?
It depends on the plan you choose. Some plans are flexible, while others have fixed tenures.

### How do I track my investment?
You can monitor growth and view statements through your dashboard.
    `,
    coverImage: '/images/invest-two-men-phone.jpg',
    date: '2026-12-03',
    readTime: '7 min read',
    category: 'Investments',
    service: { label: 'Investment Plan', href: '/services/investments' },
  },
];
