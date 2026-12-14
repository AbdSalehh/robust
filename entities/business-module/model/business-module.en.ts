import type { BusinessModule } from './business-module.model'

/** English edition of the module pages; slugs stay Indonesian so both share one URL tree. */
export const businessModulesEn: BusinessModule[] = [
  {
    slug: 'keuangan-akuntansi',
    seoTitle: 'Finance & Accounting Module – robustapp',
    seoDescription:
      'Transactions from every division post straight to the ledger. Multi-entity, consolidation, and Indonesian tax in one system.',
    keywords: [
      'accounting software Indonesia',
      'finance ERP',
      'multi-entity consolidation',
      'e-Faktur',
      'PSAK',
    ],
    heroTitle: 'Close the books without chasing data.',
    heroLead:
      'Purchasing, sales, project, and payroll transactions post straight to the general ledger. Finance no longer waits for each division to hand over its numbers.',
    whatsappMessage:
      'Hello robustapp team, I would like to know more about the Finance & Accounting module.',
    processTitle: 'The finance flow it covers',
    processLead: 'Everything ends up in one general ledger, without switching applications.',
    processHub: {
      title: 'General ledger',
      body: 'Every transaction on the left and right lands here, in real time.',
    },
    processSteps: [
      {
        title: 'Accounts payable',
        body: 'Supplier bills, due dates, and tiered payment approval.',
      },
      {
        title: 'Accounts receivable',
        body: 'Invoices, receivable ageing, and customer credit limits.',
      },
      { title: 'Cash & bank', body: 'Bank statements and petty cash, ready to reconcile.' },
      { title: 'Fixed assets', body: 'From acquisition to depreciation, linked to purchasing.' },
      {
        title: 'Tax (VAT, income tax, e-Faktur)',
        body: 'VAT, income tax, and e-Faktur from the same transactions.',
      },
      {
        title: 'Financial statements & consolidation',
        body: 'Statements per entity and for the whole group.',
      },
    ],
    featuresTitle: 'A general ledger that fills itself.',
    featuresLead: 'The core of the finance module, from automatic posting to group consolidation.',
    features: [
      'Automatic posting from other modules, with no re-entry.',
      'Faster bank reconciliation.',
      'Multi-entity, multi-currency, and group consolidation.',
      'Budget versus actual per division and per project.',
    ],
    report: {
      title: 'Every figure traces back to the transaction behind it.',
      body: 'Balance sheet, profit and loss, cash flow, payable and receivable ageing, and management reports. Click a figure, drop to the account, then to its source document.',
    },
    banner: {
      label: 'Compliance',
      body: 'Follows PSAK and Indonesian tax rules, and is updated when regulations change.',
      tags: ['PSAK', 'VAT', 'Income tax', 'e-Faktur'],
    },
    closingTitle: 'See your month-end close run in robustapp.',
  },
  {
    slug: 'rantai-pasok',
    seoTitle: 'Supply Chain Management Module – robustapp',
    seoDescription:
      'Purchasing, inventory, and warehousing in one traceable flow that shows up in finance straight away.',
    keywords: [
      'supply chain software',
      'inventory system',
      'warehouse management',
      'purchase order',
      'purchasing ERP',
    ],
    heroTitle: 'Know where the goods are, how many, and what they are worth.',
    heroLead:
      'From purchase request to goods leaving the warehouse, every movement is recorded and read by finance straight away.',
    whatsappMessage:
      'Hello robustapp team, I would like to know more about the Supply Chain Management module.',
    processTitle: 'The supply chain flow it covers',
    processLead: 'From purchase request to stock take, everything ends up in one inventory record.',
    processHub: {
      title: 'Inventory & warehouse',
      body: 'Every item received, moved, and issued is recorded here, together with its value.',
    },
    processSteps: [
      { title: 'Purchase request', body: 'Any division can request the goods it needs.' },
      { title: 'Approval', body: 'Tiered to match your structure, and possible from a phone.' },
      { title: 'Purchase order', body: 'POs to suppliers at the agreed price and terms.' },
      { title: 'Goods receipt', body: 'Goods are matched against the PO before entering stock.' },
      { title: 'Inter-location transfer', body: 'Stock moves between warehouses and branches.' },
      {
        title: 'Stock take',
        body: 'Physical counts against the records, with the gap visible at once.',
      },
    ],
    featuresTitle: 'Stock you can always account for.',
    featuresLead: 'The core of the supply chain module, from approvals to supplier reviews.',
    features: [
      'Tiered approvals that follow your structure, possible from a phone.',
      'Multi-warehouse stock with real-time inventory value.',
      'Minimum stock levels and automatic purchase suggestions.',
      'Supplier reviews on price, punctuality, and quality.',
    ],
    report: {
      title: 'Goods movement you can read without waiting for a recap.',
      body: 'Stock cards, inventory movement, stock turnover, and slow-moving items.',
    },
    closingTitle: 'See your supply chain run in robustapp.',
  },
  {
    slug: 'sdm',
    seoTitle: 'Human Capital Management Module – robustapp',
    seoDescription:
      'Attendance, payroll, PPh21, and BPJS that comply with regulation and follow your own company policy.',
    keywords: ['HRIS software', 'payroll application', 'mobile attendance', 'PPh21', 'BPJS'],
    heroTitle: 'Your HR policy is unique. The system has to keep up.',
    heroLead:
      'Pay components, overtime rules, shift patterns, and approval levels are set to fit your company, so HR stops patching the system with manual sums at every month end.',
    whatsappMessage:
      'Hello robustapp team, I would like to know more about the Human Capital Management module.',
    processTitle: 'The employee cycle it covers',
    processLead: 'The whole employee cycle ends up in one payroll run.',
    processHub: {
      title: 'Payroll',
      body: 'Attendance, overtime, and pay components are calculated here every period, with no manual sums.',
    },
    processSteps: [
      { title: 'Recruitment', body: 'Openings, applicants, and selection through to contract.' },
      {
        title: 'Employee records',
        body: 'One profile per employee, from contract to job history.',
      },
      { title: 'Attendance & shifts', body: 'Mobile attendance with location and shift patterns.' },
      { title: 'Leave & overtime', body: 'Requests and approvals that follow company rules.' },
      {
        title: 'PPh21 & BPJS',
        body: 'Calculated under the latest rules from the same payroll data.',
      },
      { title: 'Performance reviews', body: 'Targets and periodic reviews per employee.' },
      { title: 'Development', body: 'Training and career paths on record.' },
    ],
    featuresTitle: 'Your HR policy, run by the system.',
    featuresLead: 'The core of the HR module, from attendance to employee self-service.',
    features: [
      'Mobile attendance with location and flexible shift patterns.',
      'Automatic payroll with pay components you can adjust.',
      'PPh21 and BPJS calculated under the latest rules.',
      'Employee self-service for payslips, leave, and claims.',
      'General Affairs: office assets and facilities.',
    ],
    testimonialTitle: 'From the teams already running it',
    closingTitle: 'See your HR cycle run in robustapp.',
  },
  {
    slug: 'manufaktur',
    seoTitle: 'Manufacturing Module – robustapp',
    seoDescription:
      'Work orders, material usage, and production cost recorded clearly and linked straight to finance.',
    keywords: [
      'manufacturing software',
      'make-to-order ERP',
      'bill of materials',
      'work order',
      'production cost',
    ],
    heroTitle: 'The shop floor on record, production cost in plain view.',
    heroLead:
      'Planning, materials, and work orders connect to inventory and finance in a single flow.',
    heroCta: { label: 'See the Make-to-Order Solution', href: '/make-to-order' },
    whatsappMessage:
      'Hello robustapp team, I would like to know more about the Manufacturing module.',
    processTitle: 'The production flow it covers',
    processLead: 'From BOM to production cost, everything ends up in the work order.',
    processHub: {
      title: 'Work order',
      body: 'Every order becomes a work order that carries its own materials, labour hours, and cost.',
    },
    processSteps: [
      { title: 'BOM & routing', body: 'Material structure and process sequence per product.' },
      {
        title: 'Material requirements planning',
        body: 'Material needs calculated from orders and stock.',
      },
      { title: 'Material usage', body: 'Actual materials compared with the BOM standard.' },
      { title: 'Finished goods', body: 'Output enters inventory together with its value.' },
      { title: 'Production cost', body: 'Cost per work order, straight to finance.' },
    ],
    featuresTitle: 'Production cost you can read per order.',
    featuresLead: 'The core of the manufacturing module for order-based production.',
    features: [
      'Multi-level BOM and production routing.',
      'Actual material usage compared with standard.',
      'Production cost per work order.',
    ],
    banner: {
      label: 'For order-based production',
      body: 'Built for discrete and make-to-order manufacturing, where every order has its own specification, materials, and cost.',
    },
    closingTitle: 'See your production flow run in robustapp.',
  },
]
