
import { randomUUID } from 'crypto';

export class DataGenerator {

  static randomString(length: number = 8): string {
    return randomUUID()
      .replace(/-/g, '')
      .substring(0, length);
  }

  static randomEmail(): string {
    return `test_${this.randomString()}@example.com`;
  }

  static randomUsername(): string {
    return `user_${this.randomString()}`;
  }

  static randomPhone(): string {
    return `9${Math.floor(100000000 + Math.random() * 900000000)}`;
  }

  static randomPassword(): string {
    return `Test@${this.randomString(8)}1`;
  }

  static randomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
