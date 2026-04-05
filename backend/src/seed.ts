import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User, Role } from './models/User';
import { Transaction, TransactionType } from './models/Transaction';
import { connectDB } from './db';

const seed = async () => {
    await connectDB();

    console.log('Clearing database...');
    await User.deleteMany({});
    await Transaction.deleteMany({});

    console.log('Creating users...');
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    const admin = await User.create({ name: 'Admin User', email: 'admin@finance.com', passwordHash, role: Role.ADMIN });
    const analyst = await User.create({ name: 'Analyst User', email: 'analyst@finance.com', passwordHash, role: Role.ANALYST });
    const viewer = await User.create({ name: 'Viewer User', email: 'viewer@finance.com', passwordHash, role: Role.VIEWER });

    console.log('Creating transactions...');
    await Transaction.create([
        { amount: 5000, type: TransactionType.INCOME, category: 'Salary', date: new Date('2023-01-01'), description: 'Monthly Salary', createdBy: admin._id },
        { amount: 150, type: TransactionType.EXPENSE, category: 'Groceries', date: new Date('2023-01-05'), description: 'Walmart', createdBy: admin._id },
        { amount: 1000, type: TransactionType.INCOME, category: 'Bonus', date: new Date('2023-01-15'), description: 'Year-end bonus', createdBy: admin._id },
        { amount: 200, type: TransactionType.EXPENSE, category: 'Utilities', date: new Date('2023-01-20'), description: 'Electricity bill', createdBy: admin._id },
    ]);

    console.log('Seed completed successfully.');
    console.log(`
Test Accounts (password: password123):
- admin@finance.com
- analyst@finance.com
- viewer@finance.com
    `);

    mongoose.disconnect();
};

seed().catch(err => {
    console.error(err);
    mongoose.disconnect();
});
