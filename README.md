# ⚔️ NexusStore: NestJS DI Practice

A beginner-friendly project exploring **Dependency Injection (DI)** in NestJS by building a modular Game Shop backend.

## 🏗️ The Architecture
This project demonstrates how to decouple logic using the NestJS IoC container:
1. **Controller**: The "Shop Counter" that handles HTTP requests.
2. **StoreService**: The "Manager" that coordinates the sale.
3. **PaymentService**: The "Wallet" (Injected Dependency) that handles the gold math.

## 📂 Project Structure
```text
.
├── src/
│   ├── main.ts              # Entry point (CORS enabled)
│   ├── store.module.ts      # The "Registry" connecting DI pieces
│   ├── store.controller.ts  # POST /store/buy
│   ├── store.service.ts     # Business logic
│   └── payment.service.ts   # Injected payment logic
└── index.html               # Pure HTML/JS Frontend
```

## 🚀 How to Run

### 1. Backend
Install dependencies and start the NestJS server:
```bash
npm install
npm run start:dev
```
*Note: Ensure `app.enableCors()` is added to `main.ts`.*

### 2. Frontend
Simply open the `index.html` file in any modern web browser.

## 🧪 Testing the DI
To see DI in action, try creating a `VipPaymentService.ts` and swapping it in the `store.module.ts` providers array. You'll notice the `StoreService` works perfectly without changing a single line of its own code!

---
*Created for learning NestJS Dependency Injection.*
