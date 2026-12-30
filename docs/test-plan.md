# Test plan

Manual checks for every user flow in [user-flows.md](user-flows.md). The steps use the same customer and shipment, so do them in order, from top to bottom.

Tick a box only after a run showed the expected result.

Last full run: 30 Dec 2026, on localhost with a local test database. An AI assistant (Claude) ran it with a browser script, and 33 of 34 checks passed. The open one needs the live site.

## 1. Log in

- [x] While logged out, open `/customers` → you land on the Login page
- [x] Click "Log in" with empty fields → a message under each field
- [x] Right email, wrong password → "Invalid email or password"
- [x] Right email and password → you land on `/customers`, the page you asked for first
- [x] Open `/login` while logged in → you go to Shipments

## 2. Add a customer

- [x] Customers → New customer → Save with empty fields → a message under each required field
- [x] Mobile number `01312345678` → "Enter a valid mobile number"
- [x] Name `Test Customer`, a valid number, an area and an address → "Customer added", and the customer is in the list
- [x] Add another customer with the same number → "Test Customer already uses this number"
- [x] Press Esc → the window closes and nothing is saved

## 3. Create a shipment

- [x] Shipments → New shipment → Create with empty fields → a message under each field
- [x] Choose `Test Customer` → the area and the price fill in
- [x] Weight `0` → "Weight must be more than 0"
- [x] Weight `2.5`, price `100` → "Shipment created", and the new shipment opens as Pending and Unpaid

## 4. Record a payment

- [x] Add payment, amount `0` → "Enter an amount more than 0"
- [x] Amount `150` → "Only 100.00 EGP remaining", and the window stays open
- [x] Amount `40` → "Payment added", the badge becomes Partial and 60.00 EGP is left
- [x] Amount `60` → the badge becomes Paid, and the button says "Fully paid"

## 5. Move the shipment

- [x] Mark as picked up → the route moves one stop and shows the time
- [x] Mark as in transit → the Cancel button is gone
- [x] Mark as delivered → no status, edit or cancel buttons are left
- [x] Create another shipment and cancel it with a reason → the reason is in the history, and Add payment is gone

## 6. Delete

- [x] Delete `Test Customer` → refused: "Customer has shipments."
- [x] Delete an area that has customers → refused, and it offers to turn the area off
- [x] Payments → delete the 60.00 payment → the shipment goes back to Partial

## 7. Reports

- [x] Open Reports → the last 30 days, with 4 cards, "Revenue over time", "By status" and "Top areas"
- [x] Last 7 days → the page reloads for those days, and the dates are in the URL
- [x] Open `/reports?from=2020-01-01&to=2020-01-05`, a period before the first shipment → "No shipments in this period"

## 8. Log out

- [x] Log out → you land on the Login page
- [x] Press Back → you are still on the Login page

## 9. Security

- [x] While logged out, open `/api/customers` → "You need to log in"
- [x] DevTools → Application → Cookies → `session` has HttpOnly ticked and SameSite set to Lax
- [ ] On the live site only: `session` also has Secure ticked
- [x] Do this one last: 5 wrong passwords, then the right one → "Too many attempts. Try again in 15 minutes."
