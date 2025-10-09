import jwt from 'jsonwebtoken';
import { db, users } from '@/lib/db';
import { eq } from 'drizzle-orm';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

export interface JWTPayload {
  userId: number;
  telegramId: string;
  plan: string;
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
}

export async function authenticateUser(telegramId: string) {
  const [user] = await db.select().from(users).where(eq(users.telegramId, telegramId)).limit(1);
  
  if (!user) {
    return null;
  }
  
  const token = generateToken({
    userId: user.id,
    telegramId: user.telegramId,
    plan: user.plan || 'free',
  });
  
  return { user, token };
}

export async function createOrUpdateUser(telegramData: {
  telegramId: string;
  username?: string;
  firstName?: string;
  lastName?: string;
}) {
  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.telegramId, telegramData.telegramId))
    .limit(1);
  
  if (existingUser) {
    // Update existing user
    const [updatedUser] = await db
      .update(users)
      .set({
        username: telegramData.username,
        firstName: telegramData.firstName,
        lastName: telegramData.lastName,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existingUser.id))
      .returning();
    
    return updatedUser;
  }
  
  // Create new user
  const [newUser] = await db
    .insert(users)
    .values({
      telegramId: telegramData.telegramId,
      username: telegramData.username,
      firstName: telegramData.firstName,
      lastName: telegramData.lastName,
      plan: 'free',
      videosUsed: 0,
      videosLimit: 5,
      subscriptionStatus: 'active',
    })
    .returning();
  
  return newUser;
}
