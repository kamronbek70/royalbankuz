import { 
  int, 
  mysqlEnum, 
  mysqlTable, 
  text, 
  timestamp, 
  varchar,
  decimal,
  boolean,
  datetime,
  json
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  phone: varchar("phone", { length: 20 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  avatar: text("avatar"),
  address: text("address"),
  city: varchar("city", { length: 100 }),
  country: varchar("country", { length: 100 }),
  dateOfBirth: datetime("dateOfBirth"),
  accountStatus: mysqlEnum("accountStatus", ["active", "suspended", "closed"]).default("active"),
  kycStatus: mysqlEnum("kycStatus", ["pending", "verified", "rejected"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Bank accounts table
 */
export const accounts = mysqlTable("accounts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  accountNumber: varchar("accountNumber", { length: 20 }).notNull().unique(),
  accountType: mysqlEnum("accountType", ["checking", "savings", "investment", "business"]).default("checking"),
  currency: varchar("currency", { length: 3 }).default("UZS"),
  balance: decimal("balance", { precision: 15, scale: 2 }).default("0"),
  accountStatus: mysqlEnum("accountStatus", ["active", "frozen", "closed"]).default("active"),
  interestRate: decimal("interestRate", { precision: 5, scale: 2 }).default("0"),
  monthlyFee: decimal("monthlyFee", { precision: 8, scale: 2 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Account = typeof accounts.$inferSelect;
export type InsertAccount = typeof accounts.$inferInsert;

/**
 * Bank cards table
 */
export const cards = mysqlTable("cards", {
  id: int("id").autoincrement().primaryKey(),
  accountId: int("accountId").notNull(),
  userId: int("userId").notNull(),
  cardNumber: varchar("cardNumber", { length: 16 }).notNull().unique(),
  cardType: mysqlEnum("cardType", ["debit", "credit", "prepaid"]).default("debit"),
  cardBrand: mysqlEnum("cardBrand", ["visa", "mastercard", "uzcard", "humo"]).default("visa"),
  expiryDate: varchar("expiryDate", { length: 5 }).notNull(),
  cvv: varchar("cvv", { length: 4 }).notNull(),
  cardholderName: varchar("cardholderName", { length: 100 }).notNull(),
  isVirtual: boolean("isVirtual").default(false),
  cardStatus: mysqlEnum("cardStatus", ["active", "blocked", "expired", "closed"]).default("active"),
  dailyLimit: decimal("dailyLimit", { precision: 15, scale: 2 }).default("5000000"),
  monthlyLimit: decimal("monthlyLimit", { precision: 15, scale: 2 }).default("50000000"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Card = typeof cards.$inferSelect;
export type InsertCard = typeof cards.$inferInsert;

/**
 * Transactions table
 */
export const transactions = mysqlTable("transactions", {
  id: int("id").autoincrement().primaryKey(),
  fromAccountId: int("fromAccountId"),
  toAccountId: int("toAccountId"),
  fromUserId: int("fromUserId"),
  toUserId: int("toUserId"),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("UZS"),
  transactionType: mysqlEnum("transactionType", [
    "transfer", 
    "deposit", 
    "withdrawal", 
    "payment", 
    "refund",
    "fee",
    "interest"
  ]).default("transfer"),
  description: text("description"),
  status: mysqlEnum("status", ["pending", "completed", "failed", "cancelled"]).default("pending"),
  reference: varchar("reference", { length: 50 }).unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;

/**
 * Loans table
 */
export const loans = mysqlTable("loans", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  loanAmount: decimal("loanAmount", { precision: 15, scale: 2 }).notNull(),
  principalAmount: decimal("principalAmount", { precision: 15, scale: 2 }).notNull(),
  interestRate: decimal("interestRate", { precision: 5, scale: 2 }).notNull(),
  loanTerm: int("loanTerm").notNull(),
  monthlyPayment: decimal("monthlyPayment", { precision: 15, scale: 2 }).notNull(),
  totalPayment: decimal("totalPayment", { precision: 15, scale: 2 }).notNull(),
  paidAmount: decimal("paidAmount", { precision: 15, scale: 2 }).default("0"),
  loanStatus: mysqlEnum("loanStatus", ["pending", "approved", "active", "completed", "defaulted"]).default("pending"),
  startDate: datetime("startDate"),
  endDate: datetime("endDate"),
  nextPaymentDate: datetime("nextPaymentDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Loan = typeof loans.$inferSelect;
export type InsertLoan = typeof loans.$inferInsert;

/**
 * Loan payments table
 */
export const loanPayments = mysqlTable("loanPayments", {
  id: int("id").autoincrement().primaryKey(),
  loanId: int("loanId").notNull(),
  paymentAmount: decimal("paymentAmount", { precision: 15, scale: 2 }).notNull(),
  principalPaid: decimal("principalPaid", { precision: 15, scale: 2 }).notNull(),
  interestPaid: decimal("interestPaid", { precision: 15, scale: 2 }).notNull(),
  paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed"]).default("pending"),
  paymentDate: datetime("paymentDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LoanPayment = typeof loanPayments.$inferSelect;
export type InsertLoanPayment = typeof loanPayments.$inferInsert;

/**
 * Investments table
 */
export const investments = mysqlTable("investments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  investmentType: mysqlEnum("investmentType", ["stocks", "bonds", "mutual_funds", "crypto", "gold"]).default("stocks"),
  symbol: varchar("symbol", { length: 20 }).notNull(),
  quantity: decimal("quantity", { precision: 15, scale: 4 }).notNull(),
  purchasePrice: decimal("purchasePrice", { precision: 15, scale: 2 }).notNull(),
  currentPrice: decimal("currentPrice", { precision: 15, scale: 2 }).notNull(),
  totalInvested: decimal("totalInvested", { precision: 15, scale: 2 }).notNull(),
  currentValue: decimal("currentValue", { precision: 15, scale: 2 }).notNull(),
  gainLoss: decimal("gainLoss", { precision: 15, scale: 2 }).notNull(),
  gainLossPercent: decimal("gainLossPercent", { precision: 5, scale: 2 }).notNull(),
  purchaseDate: datetime("purchaseDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Investment = typeof investments.$inferSelect;
export type InsertInvestment = typeof investments.$inferInsert;

/**
 * Bills and payments table
 */
export const bills = mysqlTable("bills", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  billType: mysqlEnum("billType", ["electricity", "water", "internet", "mobile", "insurance", "other"]).default("other"),
  provider: varchar("provider", { length: 100 }).notNull(),
  billAmount: decimal("billAmount", { precision: 15, scale: 2 }).notNull(),
  dueDate: datetime("dueDate"),
  billStatus: mysqlEnum("billStatus", ["pending", "paid", "overdue", "cancelled"]).default("pending"),
  reference: varchar("reference", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Bill = typeof bills.$inferSelect;
export type InsertBill = typeof bills.$inferInsert;

/**
 * Deposits table
 */
export const deposits = mysqlTable("deposits", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  accountId: int("accountId").notNull(),
  depositAmount: decimal("depositAmount", { precision: 15, scale: 2 }).notNull(),
  interestRate: decimal("interestRate", { precision: 5, scale: 2 }).notNull(),
  depositTerm: int("depositTerm").notNull(),
  maturityDate: datetime("maturityDate"),
  totalReturn: decimal("totalReturn", { precision: 15, scale: 2 }).notNull(),
  depositStatus: mysqlEnum("depositStatus", ["active", "matured", "withdrawn", "cancelled"]).default("active"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Deposit = typeof deposits.$inferSelect;
export type InsertDeposit = typeof deposits.$inferInsert;

/**
 * Beneficiaries table
 */
export const beneficiaries = mysqlTable("beneficiaries", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  accountNumber: varchar("accountNumber", { length: 20 }).notNull(),
  bankName: varchar("bankName", { length: 100 }),
  relationship: varchar("relationship", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Beneficiary = typeof beneficiaries.$inferSelect;
export type InsertBeneficiary = typeof beneficiaries.$inferInsert;

/**
 * Notifications table
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  message: text("message"),
  type: mysqlEnum("type", ["transaction", "alert", "offer", "security", "system"]).default("system"),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Login history table
 */
export const loginHistory = mysqlTable("loginHistory", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  ipAddress: varchar("ipAddress", { length: 45 }),
  deviceInfo: text("deviceInfo"),
  loginStatus: mysqlEnum("loginStatus", ["success", "failed"]).default("success"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LoginHistory = typeof loginHistory.$inferSelect;
export type InsertLoginHistory = typeof loginHistory.$inferInsert;
