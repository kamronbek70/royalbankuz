import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getUserAccounts,
  createAccount,
  getUserCards,
  createCard,
  getTransactions,
  createTransaction,
  getUserLoans,
  createLoan,
  getUserInvestments,
  createInvestment,
  getUserBills,
  createBill,
  getUserDeposits,
  createDeposit,
  getUserNotifications,
  createNotification,
  getUserById,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Account management
  account: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserAccounts(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        accountType: z.enum(["checking", "savings", "investment", "business"]),
        currency: z.string().default("UZS"),
      }))
      .mutation(async ({ ctx, input }) => {
        const accountNumber = `ACC${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
        return createAccount({
          userId: ctx.user.id,
          accountNumber,
          accountType: input.accountType,
          currency: input.currency,
          balance: "0",
        });
      }),
  }),

  // Card management
  card: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserCards(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        accountId: z.number(),
        cardType: z.enum(["debit", "credit", "prepaid"]),
        cardBrand: z.enum(["visa", "mastercard", "uzcard", "humo"]),
        cardholderName: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const cardNumber = Math.random().toString().slice(2, 18).padEnd(16, '0');
        const expiryDate = new Date(Date.now() + 5 * 365 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' });
        const cvv = Math.random().toString().slice(2, 5);

        return createCard({
          accountId: input.accountId,
          userId: ctx.user.id,
          cardNumber,
          cardType: input.cardType,
          cardBrand: input.cardBrand,
          expiryDate,
          cvv,
          cardholderName: input.cardholderName,
          isVirtual: false,
        });
      }),
  }),

  // Transactions
  transaction: router({
    list: protectedProcedure
      .input(z.object({ limit: z.number().default(20) }))
      .query(async ({ ctx, input }) => {
        return getTransactions(ctx.user.id, input.limit);
      }),
    create: protectedProcedure
      .input(z.object({
        toUserId: z.number(),
        amount: z.string(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createTransaction({
          fromUserId: ctx.user.id,
          toUserId: input.toUserId,
          amount: input.amount,
          transactionType: "transfer",
          description: input.description,
          status: "completed",
        });
      }),
  }),

  // Loans
  loan: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserLoans(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        loanAmount: z.string(),
        interestRate: z.string(),
        loanTerm: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const principal = parseFloat(input.loanAmount);
        const rate = parseFloat(input.interestRate) / 100 / 12;
        const monthlyPayment = (principal * rate * Math.pow(1 + rate, input.loanTerm)) / (Math.pow(1 + rate, input.loanTerm) - 1);
        const totalPayment = monthlyPayment * input.loanTerm;

        return createLoan({
          userId: ctx.user.id,
          loanAmount: input.loanAmount,
          principalAmount: input.loanAmount,
          interestRate: input.interestRate,
          loanTerm: input.loanTerm,
          monthlyPayment: monthlyPayment.toString(),
          totalPayment: totalPayment.toString(),
          loanStatus: "pending",
        });
      }),
  }),

  // Investments
  investment: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserInvestments(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        investmentType: z.enum(["stocks", "bonds", "mutual_funds", "crypto", "gold"]),
        symbol: z.string(),
        quantity: z.string(),
        purchasePrice: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const totalInvested = (parseFloat(input.quantity) * parseFloat(input.purchasePrice)).toString();
        return createInvestment({
          userId: ctx.user.id,
          investmentType: input.investmentType,
          symbol: input.symbol,
          quantity: input.quantity,
          purchasePrice: input.purchasePrice,
          currentPrice: input.purchasePrice,
          totalInvested,
          currentValue: totalInvested,
          gainLoss: "0",
          gainLossPercent: "0",
        });
      }),
  }),

  // Bills
  bill: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserBills(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        billType: z.enum(["electricity", "water", "internet", "mobile", "insurance", "other"]),
        provider: z.string(),
        billAmount: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        return createBill({
          userId: ctx.user.id,
          billType: input.billType,
          provider: input.provider,
          billAmount: input.billAmount,
          billStatus: "pending",
        });
      }),
  }),

  // Deposits
  deposit: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserDeposits(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        accountId: z.number(),
        depositAmount: z.string(),
        interestRate: z.string(),
        depositTerm: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const totalReturn = (parseFloat(input.depositAmount) * parseFloat(input.interestRate) / 100 * input.depositTerm / 12).toString();
        return createDeposit({
          userId: ctx.user.id,
          accountId: input.accountId,
          depositAmount: input.depositAmount,
          interestRate: input.interestRate,
          depositTerm: input.depositTerm,
          totalReturn,
          depositStatus: "active",
        });
      }),
  }),

  // Notifications
  notification: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return getUserNotifications(ctx.user.id);
    }),
  }),

  // User profile
  profile: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return getUserById(ctx.user.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
