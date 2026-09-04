# 🧠 MerchantMind

## AI-Powered Commerce Intelligence Platform

MerchantMind is an AI-powered platform that helps merchants recommend the right products to buyers.

A buyer can simply describe what they need in normal language. MerchantMind understands the requirement, finds suitable products, and checks whether those products follow the merchant's business rules.

The main goal of MerchantMind is simple:

> **Give buyers useful recommendations while also protecting the merchant's business interests.**

---

# 🚀 The Problem

When a customer looks for a product, a normal recommendation system may only focus on:

> **"What product does the customer want?"**

But for a merchant, there are more things to consider.

For example, a product may:

- Match the customer's needs
- Give very low profit to the merchant
- Require a very large discount
- Be unavailable
- Go above the customer's budget

So, a good recommendation system should consider both the buyer and the merchant.

This is the problem MerchantMind tries to solve.

---

# 💡 Our Solution

MerchantMind combines two important ideas:

## 🧠 Buyer Intelligence

The system understands what the buyer wants from a natural language request.

For example:

> **"I need a laptop for coding under ₹70,000 with good performance."**

MerchantMind identifies:

- **Product Category**
- **Purpose**
- **Budget**
- **Important Features**
- **Confidence Score**

---

## 🏪 Merchant Intelligence

The merchant can control important business rules such as:

- Minimum profit margin
- Maximum discount
- Product availability
- Buyer budget protection
- Policy strictness

MerchantMind uses these rules before recommending products.

---

# ✨ Key Features

## 🧠 AI Buyer Intelligence

The buyer does not need to fill out a complicated form.

They can simply type what they need in normal language.

Example:

> "I need wireless headphones for gaming under ₹6,500. Low latency and comfort are very important."

MerchantMind analyzes the request and understands the buyer's needs.

---

## 🎯 Smart Product Matching

MerchantMind checks the available products and finds products that match the buyer's requirements.

The system considers:

- Product category
- Buyer purpose
- Budget
- Important features
- Product suitability

Each suitable product receives a **match score**.

---

## 🏪 Merchant Control Center

The Merchant Control Center allows the merchant to control how products are recommended.

### 💰 Minimum Profit Margin

The merchant can choose the minimum profit margin they want to maintain.

Products that do not meet this requirement can be excluded.

### 🏷️ Maximum Discount

The merchant can set the maximum discount allowed.

This helps protect the business from giving too much discount.

### 📦 Only Available Products

When this option is enabled, MerchantMind recommends only products that are currently available.

### 💳 Budget Protection

When enabled, MerchantMind prevents products outside the buyer's allowed budget from being recommended.

### ⚖️ Policy Strictness

The merchant can choose how strictly the system follows business policies.

---

# 🛡️ Policy Compliance

MerchantMind does not just show recommendations.

It also checks whether the recommendation follows the merchant's rules.

The system verifies:

- ✅ Buyer budget is respected
- ✅ Product availability is checked
- ✅ Merchant profit margin is protected
- ✅ Discount rules are respected

The platform clearly shows the policy compliance result.

---

# ❌ Excluded Products

If a product is not recommended, MerchantMind explains why.

For example:

> **Lenovo LOQ 15 — Outside allowed buyer budget**

or:

> **HP Victus 15 — Below minimum merchant profit margin**

This makes the recommendation system transparent and easy to understand.

---

# 📊 Explainable Recommendations

MerchantMind does not simply display a product list.

For every recommendation, the user can see:

- Product name
- Product price
- Match percentage
- Important features
- Recommendation ranking

The user can also click:

> **View Why →**

to understand why a product was recommended.

---

# 🔄 How MerchantMind Works

```text
Buyer enters a product requirement
            ↓
MerchantMind analyzes the request
            ↓
Buyer requirements are extracted
            ↓
Merchant policies are applied
            ↓
Products are checked and matched
            ↓
Invalid products are excluded
            ↓
Eligible products are ranked
            ↓
Recommendations are displayed
            ↓
Policy compliance is shown
````

---

# 🖥️ How to Use MerchantMind

## Step 1 — Open MerchantMind

Start the application and open it in your browser.

You will see the MerchantMind dashboard.

---

## Step 2 — Enter What the Buyer Wants

Type a product requirement in the input box.

For example:

> **I need a laptop for coding under ₹70,000 with good performance.**

You can also use the sample buyer profiles available in the interface.

---

## Step 3 — Click "Ask MerchantMind"

Click:

> **Ask MerchantMind →**

MerchantMind will analyze the buyer's request.

---

## Step 4 — Check Buyer Intelligence

MerchantMind displays the information extracted from the buyer's request.

You can see:

* Product category
* Purpose
* Budget
* Important features
* Confidence score

This shows how MerchantMind understood the buyer's requirements.

---

## Step 5 — Configure Merchant Rules

On the right side of the interface, you will find the:

> **Merchant Control Center**

Here you can change the business rules.

You can adjust:

* Minimum profit margin
* Maximum discount

You can also enable or disable:

* Only available products
* Budget protection

You can select:

* Policy strictness

---

## Step 6 — View Product Recommendations

MerchantMind checks products based on:

1. What the buyer wants
2. The buyer's budget
3. Product features
4. Merchant business rules

Eligible products are displayed as recommendations.

---

## Step 7 — Check the Match Score

Every recommended product has a match percentage.

For example:

> **86% Match**

A higher score means the product is more suitable for the buyer's requirements.

---

## Step 8 — Understand Why a Product Was Recommended

Click:

> **View Why →**

to understand why the product was selected.

This makes the recommendation process transparent.

---

## Step 9 — Check Policy Compliance

Look at the:

> **Policy Compliance**

section.

This confirms whether the recommendations follow the merchant's business rules.

It also shows excluded products and explains why they were excluded.

---

# 🎯 Example User Journey

### Buyer Request

> "I need a laptop for coding under ₹70,000 with good performance."

### MerchantMind Understands

```text
Category: Laptop
Purpose: Coding
Budget: ₹70,000
Important Feature: Performance
Confidence: 88%
```

### Merchant Rules

```text
Minimum Profit Margin: 15%
Maximum Discount: 10%
Only Available Products: Enabled
Budget Protection: Enabled
Policy Strictness: Balanced
```

### Result

MerchantMind:

1. Finds matching laptops
2. Checks the buyer's budget
3. Checks product availability
4. Checks merchant rules
5. Excludes products that violate policies
6. Ranks eligible products
7. Shows the best recommendations

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │    Buyer Request    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │  AI Buyer Analysis  │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Buyer Intelligence  │
                    │ Category            │
                    │ Purpose             │
                    │ Budget              │
                    │ Features            │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Recommendation      │
                    │ Engine              │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Merchant Policies   │
                    │ Budget              │
                    │ Availability        │
                    │ Profit Margin       │
                    │ Discount Rules      │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Eligible Products   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Ranked Results +    │
                    │ Explanations        │
                    └─────────────────────┘
```

---

# 🛠️ Technologies Used

MerchantMind is built using:

* **Next.js**
* **React**
* **TypeScript**
* **CSS**
* **REST API**
* **AI-powered natural language analysis**
* **Custom recommendation engine**

---

# 📁 Project Structure

```text
merchantmind/
│
├── frontend/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze/
│   │   │       └── route.ts
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── data/
│   │   └── products.ts
│   │
│   ├── lib/
│   │   └── recommendationEngine.ts
│   │
│   ├── types.ts
│   │
│   ├── package.json
│   └── .env.local
│
└── README.md
```

---

# ⚙️ How to Run the Project

## 1. Clone the Repository

```bash
git clone https://github.com/Abhinav4484/merchantmind.git
```

## 2. Go to the Project Folder

```bash
cd merchantmind
```

## 3. Go to the Frontend Folder

```bash
cd frontend
```

## 4. Install Dependencies

Run:

```bash
npm install
```

This installs all the required packages.

---

## 5. Add Environment Variables

Create a file named:

```text
.env.local
```

inside the `frontend` folder.

Add the required API key using the environment variable name expected by your application.

Example:

```env
YOUR_API_KEY=your_api_key_here
```
---

## 6. Start the Application

Run:

```bash
npm run dev
```

You should see a local development URL.

---

## 7. Open MerchantMind

Open your browser and go to:

```text
http://localhost:3000
```

MerchantMind should now be running. 🚀

---

# 🧪 Production Build

To check whether the project builds successfully for production, run:

```bash
npm run build
```

A successful build confirms that the application can be compiled for production.

---

# 🔐 Security

MerchantMind uses environment variables to protect sensitive information such as API keys.

Important security rules:

* ❌ Do not upload `.env.local`
* ❌ Do not upload API keys
* ❌ Do not hardcode secret keys in source code
* ✅ Use environment variables
* ✅ Keep `.env*` inside `.gitignore`

---

# 🎯 Why MerchantMind Is Different

Many recommendation systems only focus on the customer.

MerchantMind considers both sides.

## 👤 The Buyer

> What does the customer need?

## 🏪 The Merchant

> Does this recommendation also make business sense?

MerchantMind brings both together.

This creates recommendations that are:

* Useful for buyers
* Safe for merchants
* Transparent
* Explainable
* Business-aware

---

# 🔮 Future Improvements

MerchantMind can be expanded in the future with:

* 📦 Real-time inventory integration
* 💰 Dynamic product pricing
* 📊 Merchant analytics dashboard
* 👤 Customer purchase history
* 🎯 Personalized recommendations
* 🛍️ More product categories
* 🔔 Smart merchant alerts
* 💳 Razorpay payment integration
* 📈 Advanced business analytics

---

# 🏆 Built For

## Razorpay AI Buildathon 🚀

MerchantMind demonstrates how AI can create smarter and more business-aware commerce experiences.

The project combines:

🧠 **AI Buyer Intelligence**

🎯 **Smart Product Matching**

🏪 **Merchant Business Controls**

🛡️ **Policy Compliance**

---

# 🚀 MerchantMind

> **Smarter recommendations for buyers. Better decisions for merchants.**

---

# 👨‍💻 Author

**Abhinav Aswin**

Built with ❤️ for the **Razorpay AI Buildathon**.

````

