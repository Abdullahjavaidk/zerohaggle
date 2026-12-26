# zerohaggle
Split group trips without the math: log editable restaurant stops, calculate fuel average (odometer or distance), track a shared kitty, and export WhatsApp-ready receipts.
# ZeroHaggle

**ZeroHaggle** is a dark-mode, charcoal-and-gold trip expense manager built with Vanilla HTML, CSS, and JavaScript. It helps groups plan realistic outings from Islamabad, log multi-payer restaurant bills, calculate fuel average and cost automatically, manage a shared cash kitty, and settle up in the minimum number of transfers—all saved locally in the browser with no backend required.

---

## Features & Functionality

### 1. Welcome Guide & Quick-Start Onboarding
- Shows an introductory modal on first launch explaining the app's workflow (with a **"Don't show again"** option saved in `localStorage`).
- Displays a compact inline banner after dismissing and can be reopened anytime via the **Welcome Guide** button in the header.

### 2. Trip Suggestions (From Islamabad)
- Includes pre-built outing ideas filtered by trip style:
  - **Student / Low Budget** (e.g., Trail 5 Hike + HeatBox I-8)
  - **Reasonable** (e.g., Khanpur Dam day trip)
  - **Bachelor / Adventure** (e.g., Kallar Kahar / Salt Range run)
  - **Family** (e.g., Nathia Gali retreat)
  - **Honeymoon / Couples** (e.g., Bhurban / PC escape)
- Clicking **Use Idea** pre-fills the trip title, destination, hotel/stay, duration, estimated distance/mileage, and restaurant stops—all of which remain freely editable afterward.

### 3. Trip Details & Editable Multi-Payer Stops
- Configure **Trip Type**, **Title**, **Destination**, **Hotel / Stay**, **Duration**, and **Currency** (`PKR`, `USD`, `EUR`, `GBP`).
- Add, edit, or delete individual **Restaurants & Stops** with itemized fields:
  - **Bill** (base amount)
  - **Discount** (subtracted)
  - **Tip** (added)
  - **Snacks** (added)
- **Net Stop Total Formula:**
  $$\text{Net Total} = \max(0, \text{Bill} - \text{Discount} + \text{Tip} + \text{Snacks})$$
- **Multi-Payer Support:** Select one or more friends who paid for a stop (if multiple payers are selected, the paid amount is split equally among them).
- **Custom Split Per Stop:** Toggle exact participant pills so only the people who shared a stop are charged for it.

### 4. Crew & Pooled Cash Kitty
- Starts with an empty crew list so you can add friends fresh for every trip.
- Removing a friend automatically removes them from payer and split selections across stops and expenses.
- **Kitty Deposits:** Track cash pooled upfront into a shared fund. Deposits count toward each contributor's **Paid** balance and show live **Kitty Pool** vs. **Kitty Left / Short** totals.

### 5. Fuel Average & Cost Calculator
Supports two calculation modes:
- **Odometer + Liters (Auto Avg):** Enter starting odometer, ending odometer, and liters refueled to automatically compute distance, fuel average ($\text{km/L}$), and total cost.
- **Distance + Average:** Enter total distance ($\text{km}$) and expected fuel average ($\text{km/L}$) to estimate liters needed and cost.
- Includes **Normal (Petrol)** and **High Octane** preset rates per currency, plus custom rate override and a **Use Preset Rate** reset button.
- Click **Log Fuel as Expense** to push the calculated fuel cost directly into the main expense ledger under the selected payer.

### 6. General Expenses ("Who Paid Where")
- Log non-restaurant expenses across categories: `Food`, `Fuel`, `Hotel`, `Tolls`, `Activities`, and `Other`.
- Filter expenses by category.
- Click participant pills on any expense to customize who splits that cost.

### 7. Live Receipt, Breakdown & Minimum-Transfer Settlements
- **Totals Panel:** Displays Total Spent, Fuel Cost, Kitty Pool, Kitty Left/Short, and Per-Person Average.
- **Category Breakdown Bars:** Visualizes percentage spending across each category.
- **Places & Stops Summary:** Lists trip type, destination, stay, stops with net totals, and fuel mileage stats.
- **Per-Person Breakdown:** Compares how much each friend **Paid** (deposits + stops + expenses) against their **Fair Share**.
- **Minimum Transfers Algorithm:** Matches net debtors to net creditors greedily to settle the entire trip in the fewest possible payments.
- **Rounding Modes:** Settle using `Exact`, `Round to 10`, or `Round to 50`.
- **Mark Paid Tracking:** Toggle individual settlement transfers between pending and **Paid**.
- **Share & Print:**
  - **Copy WhatsApp:** Copies a formatted summary (stops, fuel stats, totals, and settlements) to the clipboard.
  - **Print Receipt:** Uses `@media print` styles to output a clean, ink-friendly receipt.

### 8. Local Trip History
- Save snapshots of completed or ongoing trips via **Save Trip** (`localStorage` key: `zerohaggle_trips_v1`).
- **Load** any saved trip back into the editor, delete individual entries, or **Clear all** history.

---

## Tech Stack
- **HTML5** — Semantic structure and accessible form/modal markup
- **CSS3** — Charcoal, chrome, and gold glassmorphic UI, CSS Grid/Flexbox responsive layout, and print stylesheets
- **Vanilla JavaScript (ES6+)** — State management, dynamic DOM rendering, settlement algorithm, Clipboard API, and `localStorage` persistence
- **Fonts:** `Inter` & `JetBrains Mono` (Google Fonts)

---

## Project Structure
```text
zerohaggle/
├── index.html   # App layout, welcome modal, forms, and receipt panel
├── styles.css   # Charcoal & gold theme, responsive grids, print styles
├── app.js       # State, calculations, trip presets, DOM rendering, storage
└── README.md    # Documentation
