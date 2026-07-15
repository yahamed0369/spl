import NextAuth, { DefaultSession } from "next-auth";
import { DefaultJWT } from "next-auth/jwt";

/**
 * Extend NextAuth Session
 */
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "CUSTOMER";
    } & DefaultSession["user"];
  }

  /**
   * Extend User model
   */
  interface User {
    id: string;
    role: "ADMIN" | "CUSTOMER";
  }
}

/**
 * Extend JWT
 */
declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    role: "ADMIN" | "CUSTOMER";
  }
}
