// app/api/auth/[...nextauth]/route.ts

import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { compare } from "bcryptjs";
import { connectToDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

const hash = "$2b$12$RMrdc7SMyyCRhP1n2isBPODRcFcBTHYGyKhr3MzEAc6HraHyGtg6K";
const match = await bcrypt.compare("asd", hash);
console.log("✅ Password matches:", match);

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        try {
          console.log("🧪 Attempting login:", credentials);

          if (!credentials?.email || !credentials?.password) {
            console.log("❌ Missing email or password");
            throw new Error("Missing credentials");
          }

          await connectToDB();

          const user = await User.findOne({
            email: { $regex: new RegExp(`^${credentials.email}$`, "i") }, // case-insensitive
          });

          console.log("🔍 DB User:", user);

          if (!user || !user.password) {
            console.log("❌ User not found or no password");
            throw new Error("Invalid credentials");
          }

          const isValid = await compare(credentials.password, user.password);
          console.log("🔐 Password match:", isValid);

          if (!isValid) {
            console.log("❌ Incorrect password");
            throw new Error("Invalid credentials");
          }

          console.log("✅ Login success for:", user.email);

          return {
            _id: user._id.toString(),
            email: user.email,
            role: user.role,
            name: user.name || "",
            bio: user.bio || "",
          };
        } catch (err) {
          console.error("🔥 Login error:", err);
          throw new Error("Invalid credentials");
        }
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // 1 hour
  },

  useSecureCookies: process.env.NODE_ENV === "production",

  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === "production"
          ? "__Secure-next-auth.session-token"
          : "next-auth.session-token",
      options: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      },
    },
  },

  callbacks: {
    async jwt({ token, user }) {
      await connectToDB();

      if (user?.email) {
        let dbUser = await User.findOne({ email: user.email });

        if (!dbUser) {
          dbUser = await User.create({
            email: user.email,
            role: user.email === "zokaygo@gmail.com" ? "admin" : "user",
          });
        }

        token.id = dbUser._id.toString();
        token.role = dbUser.role;
        token.name = dbUser.name || "";
        token.bio = dbUser.bio || "";
      } else if (token?.id) {
        const dbUser = await User.findById(token.id).lean();
        token.role = dbUser?.role || "user";
        token.name = dbUser?.name || "";
        token.bio = dbUser?.bio || "";
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.user.name = token.name || "";
      session.user.bio = token.bio || "";
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
});

export { handler as GET, handler as POST };
