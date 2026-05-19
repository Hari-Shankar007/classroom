import bcrypt from "bcryptjs";
import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const authConfig = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(rawCredentials) {
        const credentials = loginSchema.safeParse(rawCredentials);
        if (!credentials.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.data.email }
        });
        if (!user || !user.isActive) return null;

        const valid = await bcrypt.compare(credentials.data.password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        };
      }
    })
  ],
  callbacks: {
    authorized({ auth, request }) {
      const pathname = request.nextUrl.pathname;
      if (pathname === "/login") return true;
      if (!auth?.user) return false;
      const role = auth.user.role ?? "";
      if (pathname.startsWith("/admin")) return role === "SUPER_ADMIN";
      if (pathname.startsWith("/coach")) return ["SUPER_ADMIN", "COACH"].includes(role);
      if (pathname.startsWith("/student")) return ["STUDENT", "SUPER_ADMIN", "COACH"].includes(role);
      if (pathname.startsWith("/parent")) return ["PARENT", "SUPER_ADMIN", "COACH"].includes(role);
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role: string }).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    }
  }
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
