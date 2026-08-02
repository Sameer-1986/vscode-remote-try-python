import { test, expect } from '@playwright/test'

const BASE_URL = process.env.ENVIRONMENT_URL ?? 'https://api.acme.com'

test('Authenticate and fetch customers + invoices', async ({ request }) => {
  // Step 1: Obtain a token from the auth endpoint
  const authStart = Date.now()
  const authResponse = await request.post(`${BASE_URL}/v1/auth/token`, {
    data: {
      client_id: process.env.ACME_CLIENT_ID,
      client_secret: process.env.ACME_CLIENT_SECRET,
    },
  })
  const authDuration = Date.now() - authStart
  expect(authResponse.status()).toBeGreaterThanOrEqual(200)
  expect(authResponse.status()).toBeLessThan(300)
  expect(authDuration).toBeLessThan(500)

  const { access_token } = await authResponse.json()
  expect(access_token).toBeTruthy()

  // Step 2: GET /v1/customers
  const customersStart = Date.now()
  const customersResponse = await request.get(`${BASE_URL}/v1/customers`, {
    headers: { Authorization: `Bearer ${access_token}` },
  })
  const customersDuration = Date.now() - customersStart
  expect(customersResponse.status()).toBeGreaterThanOrEqual(200)
  expect(customersResponse.status()).toBeLessThan(300)
  expect(customersDuration).toBeLessThan(500)

  // Step 3: GET /v1/invoices
  const invoicesStart = Date.now()
  const invoicesResponse = await request.get(`${BASE_URL}/v1/invoices`, {
    headers: { Authorization: `Bearer ${access_token}` },
  })
  const invoicesDuration = Date.now() - invoicesStart
  expect(invoicesResponse.status()).toBeGreaterThanOrEqual(200)
  expect(invoicesResponse.status()).toBeLessThan(300)
  expect(invoicesDuration).toBeLessThan(500)
})
