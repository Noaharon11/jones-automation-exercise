# Jones Automation Exercise – Written Answers

## A. Issues Found

1. The payment amount is displayed without a currency.
2. The "Continue" button is unclear - it is not obvious whether it submits the payment or moves to the next step.
3. There is no Country field, although the form requires State/Province and Postal Code.
4. The form does not include a CVV field.
5. The card number requires the user to remove spaces and dashes instead of formatting the input automatically.
6. The abbreviation "MI" is unclear and may confuse users.
7. The second address field has no label or explanation.
8. Additional scenarios to verify: server-side validation, duplicate submissions, and invalid payment scenarios.


## B. Test Cases

### Test Case 1 – Valid Payment Details

**Steps:** Enter a valid card number, future expiration date, cardholder name, billing address, state/province, and postal code. Click `Continue`.

**Expected Result:** All values are accepted, the form proceeds to the next step, and no validation errors are displayed.

### Test Case 2 – Invalid Card Details

**Steps:** Enter an invalid card number and an expired date, complete the remaining required fields, and click `Continue`.

**Expected Result:** The form does not proceed, clear validation messages are displayed next to the invalid fields, and the valid data remains populated.

### Test Case 3 – Duplicate Submission

**Steps:** Enter valid details and click `Continue` several times quickly.

**Expected Result:** Only one request is submitted, the button is disabled after the first click, and the user receives one clear result.


## C. Product Solution

The most significant issue is that the payment action is unclear. The screen shows a payment form but the primary button is labeled "Continue", making it unclear whether the payment will be processed immediately or whether there is another review step.

I would rename the button according to the actual flow (for example, "Continue to Review" or "Pay $30.00 USD"), and display the payment currency together with a short payment summary before the user confirms the transaction.