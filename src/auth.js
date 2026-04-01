//@/auth.js    
import NextAuth from "next-auth"    
import Google from "next-auth/providers/google"    
     
export const { handlers, auth, signIn, signOut } = NextAuth({    
  secret: process.env.AUTH_SECRET,    
  providers: [    
    Google({    
      clientId: process.env.AUTH_GOOGLE_ID,    
      clientSecret: process.env.AUTH_GOOGLE_SECRET,    
    })],    
        
    session: {    
    strategy: "jwt",    
    maxAge: 24 * 60 * 60 * 7,    
  },    
        
    callbacks: {    
    async jwt({ token, user, account }) {    
      if (user) {    
        token.id = user.id;    
        token.email = user.email; // Add email to token    
        token.name = user.name;    
      }    
      return token;    
    },    
    async session({ session, token }) {    
      if (token) {    
        session.user.id = token.id;    
        session.user.email = token.email; // Ensure email is in session    
        session.user.name = token.name;    
      }    
      return session;    
    },    
    authorized({ auth, request: { nextUrl } }) {    
      const isLoggedIn = !!auth?.user;    
          
      const protectedRoutes = [    
        '/admin',    
        '/stories/story/write',    
        '/updates/update/create',    
      ];    
          
      const isProtectedRoute = protectedRoutes.some(route =>     
        nextUrl.pathname.startsWith(route)    
      );    
          
      if (isProtectedRoute) {    
        return isLoggedIn;    
      }    
          
      return true;    
    }    
  },    
  pages: {    
    signIn: "/auth/signin",    
  }    
});