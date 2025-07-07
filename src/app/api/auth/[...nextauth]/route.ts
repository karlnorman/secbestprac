import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { compare } from 'bcryptjs';
import { connectToDB } from '@/lib/mongodb';
import User from '@/models/User';


const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        await connectToDB();

        const user = await User.findOne({ email: credentials?.email });
        if (!user || !user.password) throw new Error('Invalid credentials');

        const isValid = await compare(credentials.password, user.password);
        if (!isValid) throw new Error('Invalid credentials');

        return {
          _id: user._id.toString(),
          email: user.email,
          role: user.role,
        };
      }
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

 
  
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60, 
  },

  useSecureCookies: process.env.NODE_ENV === 'production',

  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === 'production'
          ? '__Secure-next-auth.session-token'
          : 'next-auth.session-token',
      options: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'lax',
        path: '/',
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
              role: user.email === 'zokaygo@gmail.com' ? 'admin' : 'user',
            });
          }
      
          token.id = dbUser._id.toString();
          token.role = dbUser.role;
        } else if (token?.id) {
          const dbUser = await User.findById(token.id).lean();
          token.role = dbUser?.role || 'user';
        }
      
        return token;
      },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      return session;
    },
  },

  pages: {
    signIn: '/login',
  },
});

export { handler as GET, handler as POST };
