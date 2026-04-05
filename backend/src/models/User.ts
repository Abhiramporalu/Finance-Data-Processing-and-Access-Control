import mongoose, { Document, Schema } from 'mongoose';

export enum Role {
    VIEWER = 'VIEWER',
    ANALYST = 'ANALYST',
    ADMIN = 'ADMIN'
}

export interface IUser extends Document {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
    active: boolean;
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(Role), default: Role.VIEWER },
    active: { type: Boolean, default: true }
}, {
    timestamps: true
});

export const User = mongoose.model<IUser>('User', UserSchema);
