import mongoose, { Document, Schema } from 'mongoose';

export enum TransactionType {
    INCOME = 'INCOME',
    EXPENSE = 'EXPENSE'
}

export interface ITransaction extends Document {
    amount: number;
    type: TransactionType;
    category: string;
    date: Date;
    description: string;
    createdBy: mongoose.Types.ObjectId;
}

const TransactionSchema = new Schema<ITransaction>({
    amount: { type: Number, required: true },
    type: { type: String, enum: Object.values(TransactionType), required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    description: { type: String, default: '' },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
    timestamps: true
});

export const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);
