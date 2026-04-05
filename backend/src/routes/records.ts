import { Router } from 'express';
import { z } from 'zod';
import { Transaction, TransactionType } from '../models/Transaction';
import { authenticate, authorize } from '../middleware/auth';
import { Role } from '../models/User';

const router = Router();

const TransactionSchema = z.object({
    amount: z.number().positive(),
    type: z.nativeEnum(TransactionType),
    category: z.string().min(1),
    date: z.string().datetime(),
    description: z.string().optional()
});

router.use(authenticate);

// List Records (Admin, Analyst)
router.get('/', authorize(Role.ADMIN, Role.ANALYST), async (req, res) => {
    const { category, type, startDate, endDate } = req.query;
    const query: any = {};

    if (category) query.category = category;
    if (type) query.type = type;
    if (startDate || endDate) {
        query.date = {};
        if (startDate) query.date.$gte = new Date(startDate as string);
        if (endDate) query.date.$lte = new Date(endDate as string);
    }

    const records = await Transaction.find(query).sort({ date: -1 }).populate('createdBy', 'name email');
    res.json(records);
});

// Create Record (Admin)
router.post('/', authorize(Role.ADMIN), async (req, res) => {
    const data = TransactionSchema.parse(req.body);
    
    const record = new Transaction({
        ...data,
        createdBy: req.user!._id
    });

    await record.save();
    res.status(201).json(record);
});

// Delete Record (Admin)
router.delete('/:id', authorize(Role.ADMIN), async (req, res) => {
    const record = await Transaction.findByIdAndDelete(req.params.id);
    if (!record) {
        return res.status(404).json({ error: 'Record not found' });
    }
    res.status(204).send();
});

// Update Record (Admin)
router.put('/:id', authorize(Role.ADMIN), async (req, res) => {
    const data = TransactionSchema.parse(req.body);
    const record = await Transaction.findByIdAndUpdate(
        req.params.id, 
        data, 
        { new: true, runValidators: true }
    );
    
    if (!record) {
        return res.status(404).json({ error: 'Record not found' });
    }
    res.json(record);
});

export default router;
