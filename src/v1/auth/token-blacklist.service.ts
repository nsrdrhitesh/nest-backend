import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenBlacklistService {
  // In-memory blacklist. For production, use Redis with TTL matching JWT expiry.
  private readonly blacklistedTokens = new Set<string>();

  blacklist(token: string): void {
    this.blacklistedTokens.add(token);
  }

  isBlacklisted(token: string): boolean {
    return this.blacklistedTokens.has(token);
  }

  // Optional: cleanup old tokens (call periodically)
  cleanup(): void {
    // In production with Redis, TTL handles this automatically.
    // For in-memory, we keep it simple for now.
    // You can extend this with token expiry tracking.
    this.blacklistedTokens.clear();
  }
}