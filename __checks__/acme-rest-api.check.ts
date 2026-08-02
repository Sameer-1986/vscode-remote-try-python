import { MultiStepCheck } from 'checkly/constructs'

new MultiStepCheck('acme-rest-api-auth-customers-invoices', {
  name: 'Acme REST API - Auth + Customers + Invoices',
  frequency: 5,
  locations: ['us-east-1', 'eu-central-1'],
  code: { entrypoint: './acme-rest-api.spec.ts' },
})
