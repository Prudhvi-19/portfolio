export const experienceData = [
  {
    company: 'Oracle America',
    location: 'San Francisco Bay Area',
    title: 'Applications Software Engineer',
    period: 'Jun 2025 – Present',
    current: true,
    technologies: ['Python', 'MCP', 'REST APIs'],
    description:
      'In a test, an AI agent reported a failure after a payment request had already moved forward. I traced the background job, checked the payment records and verified the reporting fix in a replay without repeating the action.',
    projects: [
      {
        name: 'An AI agent for stalled supplier payments',
        details: [
          'I’m developing an agent that helps payment specialists distinguish missing setup from validation failures and processing errors. It checks transaction records, configuration and job logs before suggesting a next step.',
          'I implemented REST actions with permission checks and tracked background jobs through completion. I also batched related inquiries and verified that fewer backend calls returned the same set of exceptions.',
        ],
      },
      {
        name: 'Catching false failures in agent evaluations',
        details: [
          'In a virtual card test, the agent selected the right records but the evaluator rejected them because it expected different display labels. Comparing the underlying records exposed the mismatch.',
          'I built a read-only replay harness and an evaluator that checks record selection, permissions and the final answer. I automated setup and cleanup so I could distinguish a product defect from a problem with the test data.',
        ],
      },
      {
        name: 'A Python MCP server for checking API results',
        details: [
          'Developers needed to compare API responses with the underlying database records. I built a Model Context Protocol server in Python with pooled connections, controlled reads and limits on the results shown.',
          'I also published reusable instructions for coding agents. They help developers trace a screen action to its Oracle ADF business logic, implement a REST endpoint and test access for authorized and unauthorized users.',
        ],
      },
      {
        name: 'Keeping the right installment in a conversation',
        details: [
          'A supplier can accept a virtual card offer for one installment of a larger invoice. I extended the assistant’s inquiry and scheduling workflows so follow-up questions stayed tied to that installment.',
        ],
      },
      {
        name: 'Matching bank records when amounts repeat',
        details: [
          'Several payments can share the same amount. I built a read-only reconciliation prototype that used references, dates and transaction groups to suggest matches. It left ambiguous cases for a person to review.',
          'For incoming payments, I wrote PL/SQL rules to extract invoice references from remittance text and a comparison tool to surface missed invoices and false matches.',
        ],
      },
    ],
  },
  {
    company: 'Oracle India',
    location: 'Hyderabad, India',
    title: 'Senior Applications Engineer',
    progression: 'Promoted from Applications Engineer',
    period: 'Sep 2020 – Dec 2023',
    technologies: ['Java', 'PL/SQL', 'Oracle ADF'],
    description:
      'A gateway can accept a card payment just before the connection drops. I built a transaction status API so operators could check the original charge before retrying and avoid charging a customer twice.',
    projects: [
      {
        name: 'Reserving funds for supplier payments',
        details: [
          'Two payment requests can compete for the same budget. I integrated fund reservation and release across Payments, Payables and Budgetary Control, including cancellation paths.',
          'When a user removed an invoice from a batch, the workflow released the original reservation and reserved only the remaining amount. I added a history view so users could trace those changes.',
        ],
      },
      {
        name: 'Routing card payments across providers',
        details: [
          'I implemented routing and fallback rules for card tokenization. When a provider returned the same token after an update, the workflow updated the existing card record.',
          'For virtual cards, I built configuration tables and audit history linking buyers, issuing banks, card programs and funding accounts.',
        ],
      },
      {
        name: 'Bank account validation and document access',
        details: [
          'I wrote PL/SQL tests for country-specific account numbers, IBANs and check digits, covering valid and invalid inputs. I also implemented access checks for documents attached to bank accounts.',
        ],
      },
      {
        name: 'Code analysis for a microservices migration',
        details: [
          'I built a reusable tool that extracted information from an Oracle ADF codebase to help engineers plan which parts of the application to migrate.',
        ],
      },
    ],
  },
];
