import { Router } from 'express';
import { Transaction, TransactionType } from '../models/Transaction';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// Viewers, Analysts, and Admins can all view the dashboard summary
router.get('/summary', async (req, res) => {
    const transactions = await Transaction.find({});

    let totalIncome = 0;
    let totalExpenses = 0;
    const categoryTotals: Record<string, number> = {};

    transactions.forEach(t => {
        if (t.type === TransactionType.INCOME) {
            totalIncome += t.amount;
        } else {
            totalExpenses += t.amount;
        }

        if (!categoryTotals[t.category]) {
            categoryTotals[t.category] = 0;
        }
        categoryTotals[t.category] += t.type === TransactionType.INCOME ? t.amount : -t.amount;
    });

    const netBalance = totalIncome - totalExpenses;

    res.json({
        totalIncome,
        totalExpenses,
        netBalance,
        categoryTotals
    });
});

export default router;
