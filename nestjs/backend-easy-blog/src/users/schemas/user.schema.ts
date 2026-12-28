import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { UserRole, UserStatus } from '../interfaces';
import { hash } from 'bcrypt';

export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true,
})
export class User {
  @Prop({ type: String, required: true })
  firstName: string;
  @Prop({ type: String, required: true })
  lastName: string;
  @Prop({ type: String, required: true, unique: true })
  email: string;
  @Prop({ type: Number, required: true })
  phone: number;
  @Prop({ type: Date, required: true })
  birthDate: Date;
  @Prop({ type: String, required: true, select: false })
  password: string;
  @Prop({ type: String, default: null, select: false })
  refreshToken: string | null;
  @Prop({
    type: String,
    enum: Object.values(UserRole), // Restricts DB values to: ['admin', 'user']
    default: UserRole.USER, // Sets a default value if none is provided
  })
  role: UserRole;
  @Prop({
    type: String,
    enum: Object.values(UserStatus), // Restricts DB values to: ['admin', 'user']
    default: UserStatus.ACTIVE, // Sets a default value if none is provided
  })
  status: UserStatus;
}

const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({
  email: 1,
  role: 1,
  status: 1,
});
// 1. Remove 'next' completely from the arguments
UserSchema.pre('save', async function (this: HydratedDocument<User>) {
  // 2. 'this' is correctly typed, and isModified() is fully callable
  if (!this.isModified('password')) {
    return; // Just return to continue the save pipeline
  }
  this.password = await hash(this.password, 10);
});
export default UserSchema;
