# SwiftLogix: User flows (D1)

Persona: **Ahmed, the Operator.** He works at the SwiftLogix hub in Cairo. Every day he registers new customers, creates shipments, moves them through their statuses, and records the money collected. At the end of the week he checks the reports. He uses a laptop at the hub and sometimes his phone on the road.

Each flow lists the screens it uses (names match the design canvas), the happy path, and the failure paths. A failure path says what goes wrong and what the user sees.

---

## Flow 1: Log in

Goal: get into the app to start working.
Screens: Login, Shipments list.

Happy path:
1. Opens any SwiftLogix URL, for example `/customers`.
2. Is redirected to the Login page, because he is not logged in.
3. Types his email and password.
4. Clicks "Log in". The button shows a spinner and cannot be clicked again.
5. Lands on the page he first asked for (`/customers`), or on Shipments if he opened the Login page directly.

Failure paths:
- Leaves the email or password empty → a message appears under that field ("Email is required"), and nothing is sent.
- Types an email in the wrong format → "Enter a valid email" appears under the field.
- The email or the password is wrong → one general message: "Invalid email or password". It never says which one was wrong.
- The server or network fails → "Something went wrong. Try again." (different from the wrong-password message).
- Is already logged in and opens `/login` → is sent straight to Shipments.

## Flow 2: Add a customer

Goal: register a new customer so shipments can be created for them.
Screens: Customers list, Customer form (dialog), Customer details.

Happy path:
1. Clicks "Customers" in the sidebar.
2. Clicks "New customer".
3. The customer form opens.
4. Fills in name, phone, area (select), address, and optionally an email.
5. Clicks "Save customer".
6. The form closes, a toast says "Customer added", and the new customer appears in the list.
7. Optional: clicks the customer's name to open Customer details.

Failure paths:
- Name, phone or area is empty → a message under each empty field; the form stays open.
- Phone is not a valid Egyptian mobile number (11 digits starting with 010, 011, 012 or 015) → "Enter a valid mobile number".
- Email is filled but invalid → "Enter a valid email".
- The phone already belongs to another customer → the server refuses (409) and the form shows "A customer with this phone already exists" under the phone field.
- The chosen area was turned off meanwhile → "This area is not active. Choose another one."
- Clicks Cancel or presses Esc → the form closes and nothing is saved.

## Flow 3: Create a shipment

Goal: register a parcel that needs to be delivered.
Screens: Shipments list, New shipment, Shipment details.

Happy path:
1. Clicks "Shipments" in the sidebar.
2. Clicks "New shipment".
3. Chooses the customer. The destination area fills in from the customer's area.
4. Types a description and the weight.
5. Sees the price suggested from the area's delivery fee, and changes it if needed.
6. Clicks "Create shipment".
7. Lands on Shipment details. The shipment has a tracking number (for example SL-000232), status Pending, payment status Unpaid, and a toast says "Shipment created".

Alternative: he can start from Customer details and click "New shipment for <name>". The customer is then already chosen.

Failure paths:
- No customer chosen → "Choose a customer".
- Weight is 0, negative or not a number → "Weight must be more than 0".
- Price is negative or not a number → "Enter a price of 0 or more".
- The chosen area is inactive → "Choose an active area".
- The customer he needs does not exist yet → he must first finish Flow 2 (link "Add a new customer" under the select).
- Clicks Cancel → goes back to Shipments; nothing is saved.

## Flow 4: Move a shipment through its statuses

Goal: keep the shipment's status true to where the parcel is.
Screens: Shipments list, Shipment details.

Happy path:
1. Finds the shipment in the list (search by tracking number or customer name, or filter by status).
2. Opens Shipment details.
3. Sees the route with the current stop highlighted.
4. Clicks the only next step offered, for example "Mark as picked up".
5. The route moves one stop forward, the time is recorded under that stop, and a toast confirms.
6. Repeats later for "In transit" and "Delivered".

Failure paths:
- Tries to cancel a shipment that is already In transit → the Cancel button is not offered. If the request is sent anyway (for example from Postman), the server refuses with 409: "Only pending or picked-up shipments can be cancelled".
- Shipment is Delivered or Cancelled → no status buttons, no Edit, no Delete; the page is read-only.
- Two people change the status at the same time → the second gets "This shipment changed. Reload to see its current status."

## Flow 5: Record a payment

Goal: register money received for a shipment.
Screens: Shipment details, Add payment form (dialog), Payments list.

Happy path:
1. Opens the shipment's details (from Shipments or from Customer details).
2. Reads the payment card: price, paid, remaining, and the badge (Unpaid, Partial or Paid).
3. Clicks "Add payment".
4. Types the amount, chooses the method (Cash, Card, Transfer) and the date; the date defaults to today. Optional note.
5. Clicks "Save payment".
6. The payment appears in the list on the card. Paid, remaining and the badge update. A toast says "Payment added".
7. Optional: opens "Payments" in the sidebar to see it with all other payments.

Failure paths:
- Amount is empty, 0 or negative → "Amount must be more than 0".
- Amount is more than the remaining balance → "The amount is more than the 50.00 EGP still owed" (the real remaining value).
- The shipment is Cancelled → "Add payment" is not shown. If sent anyway, the server refuses with 409.
- The shipment is already fully paid → "Add payment" is disabled with the hint "Fully paid".
- A payment was entered by mistake → he deletes it from the Payments list after a confirmation; the shipment's balance goes back up.

## Flow 6: Read the reports

Goal: understand how the business went over a period.
Screens: Reports.

Happy path:
1. Clicks "Reports" in the sidebar.
2. Sees the last 30 days by default: number of shipments, delivered rate, revenue, and what is still owed.
3. Reads the charts: shipments by status, and revenue over time.
4. Reads the top areas table.
5. Switches the range to "Last 7 days" or "Today"; everything reloads.
6. Optional: chooses "Custom" and picks a start and end date.

Failure paths:
- No shipments in the range → an empty state ("No shipments in this period") instead of empty charts or "NaN".
- The start date is after the end date → "Start date must be before the end date"; the report is not loaded.
- The report fails to load → the error state with "Try again".

## Flow 7: Log out

Goal: end the session on a shared computer.
Screens: any protected page, Login.

Happy path:
1. Clicks the log-out icon at the bottom of the sidebar (next to his name).
2. Lands on the Login page.

Failure paths:
- Clicks the browser's Back button after logging out → he does not see the old page; he is sent to Login.
- His session expires while he works (for example after a day) → the next action sends him to Login with "Your session ended. Log in again." and, after logging in, back to the same page.

---

## Rules found while writing the flows

These become business rules in P2 and server checks in the code.

1. Customer phone is unique and must be a valid Egyptian mobile number.
2. A customer and a shipment can only use an active area.
3. Status moves only forward: Pending → Picked up → In transit → Delivered. Cancel only from Pending or Picked up.
4. Delivered and Cancelled shipments are read-only.
5. A payment is more than 0 and not more than the remaining balance.
6. No payments on a Cancelled shipment.
7. Payment status (Unpaid, Partial, Paid) is calculated from the payments, never typed in.
8. An area with customers cannot be deleted; a customer with shipments cannot be deleted; a shipment can only be deleted while it is Pending and has no payments.

## Gaps: screens the flows needed (all six are now on the design canvas)

- Customer form (New and Edit customer dialog). Flow 2.
- Add payment dialog. Flow 5.
- Status buttons for the other steps ("Mark as picked up", "Mark as in transit", "Cancel shipment"); the canvas shows only "Mark as delivered". Flow 4.
- Custom date range picker on Reports. Flow 6.
- "Session ended" message on the Login page. Flow 7.
- Reports empty state for a period with no shipments. Flow 6.
