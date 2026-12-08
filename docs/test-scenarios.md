# Test Scenarios — E-commerce Website QA Automation Testing

## 1. Authentication (UI — SauceDemo)
- **TS-AUTH-01:** Verify successful login using valid `standard_user` credentials.
- **TS-AUTH-02:** Verify login failure when submitting an invalid username.
- **TS-AUTH-03:** Verify login failure when submitting an invalid password.
- **TS-AUTH-04:** Verify required-field validation when username or password is empty.
- **TS-AUTH-05:** Verify locked-out account (`locked_out_user`) is blocked with an explicit error banner.
- **TS-AUTH-06:** Verify error banner dismissal and re-submission with valid credentials.

## 2. Products Catalog (UI — SauceDemo)
- **TS-PROD-01:** Verify all catalog products render with visible titles, descriptions, images, and positive prices.
- **TS-PROD-02:** Verify product sorting by Price (Low to High) and Price (High to Low).
- **TS-PROD-03:** Verify product sorting by Name (A to Z) and Name (Z to A).
- **TS-PROD-04:** Verify navigation to individual product detail pages and returning to the catalog.

## 3. Shopping Cart (UI — SauceDemo)
- **TS-CART-01:** Verify adding a single item updates button state and displays cart badge `1`.
- **TS-CART-02:** Verify adding multiple items updates cart badge accurately and lists all items in `/cart.html`.
- **TS-CART-03:** Verify removing items from both the catalog page and cart page updates badge and cart contents.
- **TS-CART-04:** Verify Continue Shopping returns to `/inventory.html` while preserving current cart state.

## 4. Checkout Flow (UI — SauceDemo)
- **TS-CHK-01:** Verify navigating from shopping cart to Checkout Step One (`/checkout-step-one.html`).
- **TS-CHK-02:** Verify mandatory field validation for First Name, Last Name, and Postal Code.
- **TS-CHK-03:** Verify submitting valid customer information proceeds to Checkout Overview (`/checkout-step-two.html`).
- **TS-CHK-04:** Verify item subtotal matches the sum of item prices and grand total equals subtotal plus tax.
- **TS-CHK-05:** Verify finishing an order navigates to `/checkout-complete.html`, shows confirmation, and clears the cart.

## 5. Navigation & Session (UI — SauceDemo)
- **TS-NAV-01:** Verify opening and closing the sidebar navigation menu.
- **TS-NAV-02:** Verify logging out returns the user to the login page.
- **TS-NAV-03:** Verify direct navigation to protected routes (`/inventory.html`, `/cart.html`) is blocked when logged out.

## 6. REST API Testing (DummyJSON)
- **TS-API-01:** Verify `GET /products`, `GET /products/:id`, invalid product ID (`404`), and `/products/search`.
- **TS-API-02:** Verify simulated write operations (`POST /products/add`, `PUT /products/1`, `DELETE /products/1`) return documented response structures.
- **TS-API-03:** Verify `GET /users`, `GET /users/:id`, and invalid user ID (`404`).
- **TS-API-04:** Verify `POST /auth/login` with valid and invalid demo credentials, plus authenticated `GET /auth/me` with Bearer token.
