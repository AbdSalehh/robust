---
title: "A Common Pattern on the Ground: Project Margin Only Shows Up a Month After the Project Ends"
description: "At many factories and heavy-equipment transport companies, project margin only gets discussed at the monthly meeting, after the finance team finishes its recap."
publishedAt: 2026-11-05T07:24:33+00:00
topic: "Proyek & Margin"
cover: { src: "/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/sampul.webp", width: 1600, height: 893 }
cta: "You should be able to see project margin while the project is still running, not a month after it ends. Tell us how projects flow through your company, and we will look together at where the leaks are."
---

**Jakarta, 6 November 2026** – At many fabrication plants and heavy-equipment transport companies, a project's profit only gets discussed at the monthly meeting, after the finance team has finished collecting POs, field receipts, and overtime recaps from several departments. A project that wraps up early in the month may not have its final numbers discussed until the following month's meeting.

This year that kind of gap is getting riskier. The [September 2026 PMI survey](https://id.tradingeconomics.com/indonesia/manufacturing-pmi) recorded the fastest rise in work backlogs at Indonesian factories in the past five years. Meanwhile, national logistics costs are still around 14.5% of GDP, and the government wants to bring that down to 12.5%. In other words, orders are growing, but leaking costs are also hurting more.

### Key points

- Two project stories, one from a factory and one from a logistics company, show almost the same margin leak points.
- No department was careless. The warehouse, purchasing, and HR all recorded things correctly, but their records were not tied to the same project.
- You should be able to see project margin while the project is running, not a month after it ends.

## Orders Rise, and Cost Leaks Hurt More

<dl class="article-figures">
<div><dt>factory work backlogs rose at the fastest pace in the past five years</dt><dd class="article-figure-value">5 years</dd><dd class="article-figure-source">S&P Global PMI, Sep 2026, via Katadata</dd></div>
<div><dt>national logistics costs as a share of GDP, targeted to fall to 12.5%</dt><dd class="article-figure-value">14.5%</dd><dd class="article-figure-source">Coordinating Minister for Economic Affairs, July 2025, via Republika</dd></div>
</dl>

Below are two project stories, one from a factory and one from a logistics company. These are simulated cases based on patterns that commonly occur in the field. Some of it may feel familiar.

## Simulation 1, manufacturing: a custom-built conveyor system

<dl class="article-facts">
<div><dt>Company</dt><dd>Machine fabrication plant, make-to-order production</dd></div>
<div><dt>Scope</dt><dd>Design, fabrication, installation, <em>commissioning</em>, operator training</dd></div>
<div><dt>Duration</dt><dd>± 12 weeks</dd></div>
</dl>

![Industrial Conveyor System](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-1.webp)

The sales team put the quotation together in Excel, complete with material calculations, labor hours, and an 18% target margin. After two rounds of negotiation, the customer asked for a discount, and the margin on paper dropped to 15%. The PO was issued. The Excel file stayed on the salesperson's laptop.

<ol class="article-timeline">
<li><p class="article-timeline-when">Week 2 · Planning</p><p><strong>The budget gets rebuilt.</strong> The estimate file is on one salesperson's laptop. The project team ends up drawing up its own budget, and some of the cost assumptions from the quotation do not make it in.</p></li>
<li><p class="article-timeline-when">Week 4 · Execution</p><p><strong>The steel plates get “borrowed”.</strong> Another order is more urgent, and the steel plates for this conveyor happen to be in the warehouse. The promise is to replace them later. By the time they are bought again, the price has gone up and the purchase has to be rushed.</p></li>
<li><p class="article-timeline-when">Week 7 · Change</p><p><strong>“Sir, add two meters to the track, okay?”</strong> The request comes in over WhatsApp to the workshop head. The customer is a long-standing one, so it feels awkward to say “let us cost it first”. The work goes ahead right away, with no one calculating the cost, let alone billing for it.</p></li>
<li><p class="article-timeline-when">Week 11 · Execution</p><p><strong>Technicians work overtime on site.</strong> The overtime is paid through payroll as usual. The only problem is that nothing in the system says those hours belong to the conveyor project.</p></li>
<li><p class="article-timeline-when">Week 16 · Finance</p><p><strong>Closing the books.</strong> The finance team collects data from the warehouse, purchasing, and HR one by one. The project margin only becomes known a month after the machine starts running, and the figure is far below the original calculation.</p></li>
</ol>

### With robustapp Project-Based Solution

- **Planning:** the quotation is built from the project estimate. Once approved, it carries on into a sales order and a project without being retyped, and the per-activity budget uses the same numbers.
- **Execution:** the steel plates bought for the conveyor are reserved under this project. That material cannot be used by another order.
- **Change:** additional customer requests are recorded as a new activity in the same project, with its own budget. The cost is visible, and the finance team knows there is something to bill.
- **Finance:** the _manufacturing order_, the installation _service order_, and material usage all carry the project and activity code. Project profit and loss can be seen directly from the _General Ledger_, with no manual recap at the end.

## Simulation 2, project logistics: moving a production line to a new plant

<dl class="article-facts">
<div><dt>Company</dt><dd>Project logistics and heavy-equipment transport provider</dd></div>
<div><dt>Scope</dt><dd>Route survey, mobilization, transport, unloading and machine <em>positioning</em></dd></div>
<div><dt>Duration</dt><dd>± 6 weeks</dd></div>
</dl>

![Heavy Duty Construction Machinery Transportation](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-2.webp)

At a heavy-equipment logistics company, no two machine moves are exactly alike. The route is different, the equipment is different, and the site conditions are different too. Oddly enough, the way costs drop off the radar is often the same.

<ol class="article-timeline">
<li><p class="article-timeline-when">Week 1 · Planning</p><p><strong>Pricing by gut feel.</strong> The customer wants a quick quote. The price is taken from a similar project last year, plus a little extra. There is no breakdown of crew, equipment, and other costs for each stage.</p></li>
<li><p class="article-timeline-when">Week 3 · Change</p><p><strong>Two days of waiting.</strong> The destination site is not ready to receive. The crew and trailers keep running up costs. In the books, this cost goes into general operating expenses, not to the project.</p></li>
<li><p class="article-timeline-when">Week 4 · Execution</p><p><strong>An extra crane.</strong> The field supervisor calls his boss, and an extra <em>crane</em> is hired on the spot. Purchasing creates the PO afterwards, with no note of which project it is for.</p></li>
<li><p class="article-timeline-when">Week 6 · Finance</p><p><strong>Waiting for the handover report.</strong> The machine is installed. But the invoice cannot be issued yet because the handover report, signed and stamped by the customer, is still with the field team.</p></li>
<li><p class="article-timeline-when">Week 9 · Finance</p><p><strong>Closing the books.</strong> The waiting costs and crane rental are finally traced back to this project. The margin left is very thin compared with the estimate at quoting time.</p></li>
</ol>

### With robustapp Project-Based Solution

- **Planning:** the project is broken into activities such as survey, mobilization, transport, _standby_, and _positioning_, with budgets for personnel, equipment, materials, and other costs. This structure can be saved as a template, so the next quotation does not start from scratch.
- **Planning:** the estimate is calculated before the price goes out, and the target margin can be simulated.
- **Execution:** crane rental and resource usage in the field are recorded with the project and activity code. Waiting costs and extra rentals go straight to the right project.
- **Finance:** billing can be done per activity, and project profit and loss can be read from the _General Ledger_ with a project dimension.

## Different industries, one problem

A fabrication workshop and a trailer fleet are industries with different operating patterns. But look closely and the margin leak points are in almost the same places.

| Stage | Manufacturing | Project logistics | What connects them |
| --- | --- | --- | --- |
| **Planning** | Budget rebuilt from scratch | Price taken from last year's project | Estimate → quotation → sales order with no retyping |
| **Execution** | Material borrowed by another project | Crane rental with no project code | Material reservation and a project code on every transaction |
| **Change** | Additional requests via WhatsApp | Waiting days that were not budgeted | Per-activity budget, plan vs actual on the _S-curve_ |
| **Finance** | Margin known a month after completion | Invoice waiting for the handover report | Per-activity billing, project P&L from the GL |

> No one was careless here. The project records were simply never linked to the same project.

If you look closely, the warehouse records, purchasing records, and HR records. Everyone does their own part correctly. The records were just never tied to the same project, so they could only be pieced together after it was too late.

## Try asking these at your next board meeting

1. Of the projects completed last month, how many still have the same margin as when the quotation was sent?
2. If an extra cost comes up in the field today, when will it show up in the project report?
3. Are additional customer requests always billed? Who makes sure of it?

![](/images/kabar/kisah-dua-proyek-kenapa-margin-baru-ketahuan-sebulan-setelah-proyek-selesai/gambar-3.webp)

Data sources: S&P Global Indonesia manufacturing PMI survey, September 2026; statement by the Coordinating Minister for Economic Affairs, July 2025 (via Republika). Both project stories are composite illustrations of patterns common in the field.
