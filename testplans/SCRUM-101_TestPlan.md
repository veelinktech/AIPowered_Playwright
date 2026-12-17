# SCRUM-101 E-commerce Checkout Test Plan

## Application Overview

SCRUM-101 covers the logged-in SauceDemo cart review and checkout flow, including mandatory checkout fields, order review, completion, cancellation, and validation. Application and locators must be validated against the live application; local Chromium execution is currently blocked by application-control policy.

## Test Scenarios

### 1. SCRUM-101 Checkout

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC-SCRUM-101-001 - Review cart items and totals

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Log in with the configured standard_user account and add a product to the cart.
    - expect: Inventory page opens.
    - expect: Cart contains the selected item with name, description, price, and quantity.
  2. Open the cart and inspect total calculation and navigation actions.
    - expect: Item details and total are displayed.
    - expect: Continue Shopping and Checkout actions are available.

#### 1.2. TC-SCRUM-101-002 - Checkout with valid information

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Log in, add a product, open cart, and start checkout.
    - expect: Checkout Information page displays mandatory fields.
  2. Enter valid first name, last name, and postal code and continue.
    - expect: Checkout Overview opens.
    - expect: Item summary, payment/shipping information, subtotal, tax, and total are shown.

#### 1.3. TC-SCRUM-101-003 - Mandatory field validation

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Start checkout and continue with empty fields.
    - expect: A required-field error is displayed and checkout does not proceed.
  2. Enter values one field at a time and continue.
    - expect: Validation identifies the next missing field until all required fields are populated.

#### 1.4. TC-SCRUM-101-004 - Complete order

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Complete valid checkout and Finish.
    - expect: Order confirmation page is shown.
    - expect: Success message and Back Home action are displayed.
  2. Return Home.
    - expect: Inventory page is displayed.

#### 1.5. TC-SCRUM-101-005 - Cancel checkout and return to cart

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Start checkout and select Cancel.
    - expect: User returns to the cart.

#### 1.6. TC-SCRUM-101-006 - Invalid checkout data handling

**File:** `tests/scrum-101-checkout.spec.js`

**Steps:**
  1. Enter special-character or otherwise invalid values and continue.
    - expect: The application's validation behavior is asserted exactly; no expected behavior is fabricated.

## Review and Traceability

| Acceptance criterion | Test cases |
|---|---|
| AC1 Cart Review | TC-SCRUM-101-001 |
| AC2 Checkout Information Entry | TC-SCRUM-101-002, 003 |
| AC3 Order Overview | TC-SCRUM-101-002 |
| AC4 Order Completion | TC-SCRUM-101-004 |
| AC5 Error Handling | TC-SCRUM-101-006 |

### Preconditions and test data
- Browser: Chromium (Microsoft Edge channel for local validation)
- Application: https://www.saucedemo.com
- Username: standard_user
- Password: secret_sauce (from the user story)
- Valid checkout data: Alex, Tester, 12345
- Invalid checkout data: special-character values for the fields

### Review findings and ambiguities
- The SauceDemo cart presents item name, description, price, and quantity, but the cart page does not clearly expose the aggregate cart total described in AC1. The automation should verify item details and prices without fabricating a cart-total element.
- AC5 requires validation errors for special characters, but SauceDemo's known checkout behavior appears to require only non-empty fields. Live validation remains blocked locally, so this must be treated as an application/requirement discrepancy rather than assumed.
- The application URL and credentials come from SCRUM-101. The implementation reads optional environment overrides and does not commit secrets.

### Out of scope
- Real payment processing
- Mobile-native application behavior
- Firefox/Safari execution until browser policy permits those runners
- Source modifications to SauceDemo
