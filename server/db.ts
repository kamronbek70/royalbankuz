import { eq, or, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  accounts,
  cards,
  transactions,
  loans,
  investments,
  bills,
  deposits,
  notifications,
  loginHistory
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// User functions
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "avatar", "address", "city", "country", "phone"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Account functions
export async function getUserAccounts(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(accounts).where(eq(accounts.userId, userId));
}

export async function createAccount(data: typeof accounts.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(accounts).values(data);
  return result;
}

// Card functions
export async function getUserCards(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(cards).where(eq(cards.userId, userId));
}

export async function createCard(data: typeof cards.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(cards).values(data);
}

// Transaction functions
export async function getTransactions(userId: number, limit_count: number = 20) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(transactions)
    .where(
      or(
        eq(transactions.fromUserId, userId),
        eq(transactions.toUserId, userId)
      )
    )
    .orderBy(desc(transactions.createdAt))
    .limit(limit_count);
}

export async function createTransaction(data: typeof transactions.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(transactions).values(data);
}

// Loan functions
export async function getUserLoans(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(loans).where(eq(loans.userId, userId));
}

export async function createLoan(data: typeof loans.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(loans).values(data);
}

// Investment functions
export async function getUserInvestments(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(investments).where(eq(investments.userId, userId));
}

export async function createInvestment(data: typeof investments.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(investments).values(data);
}

// Bill functions
export async function getUserBills(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(bills).where(eq(bills.userId, userId));
}

export async function createBill(data: typeof bills.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(bills).values(data);
}

// Deposit functions
export async function getUserDeposits(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(deposits).where(eq(deposits.userId, userId));
}

export async function createDeposit(data: typeof deposits.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(deposits).values(data);
}

// Notification functions
export async function getUserNotifications(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt))
    .limit(20);
}

export async function createNotification(data: typeof notifications.$inferInsert) {
  const db = await getDb();
  if (!db) return null;
  return db.insert(notifications).values(data);
}
