import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { DEMO_USER_ID, isAdminUser, parseAdminEmails } from "@/lib/access"

const adminEmails = parseAdminEmails(process.env.ADMIN_EMAILS)

// Public demo login shown on the sign-in page. Off unless both values are set.
const demoEmail = process.env.NEXT_PUBLIC_DEMO_EMAIL
const demoPassword = process.env.NEXT_PUBLIC_DEMO_PASSWORD

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        if (demoEmail && demoPassword && credentials.email === demoEmail && credentials.password === demoPassword) {
          return {
            id: DEMO_USER_ID,
            email: demoEmail,
            name: "Demo User",
            image: null,
          }
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          })

          if (user && user.password) {
            const isPasswordValid = await bcrypt.compare(credentials.password, user.password)
            if (isPasswordValid) {
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                image: user.image,
              }
            }
          }
        } catch (error) {
          console.error("Auth error:", error)
        }

        return null
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    session: async ({ session, token }) => {
      if (session?.user) {
        session.user.id = token.sub
        session.user.isAdmin = isAdminUser({ id: token.sub, email: session.user.email }, adminEmails)
      }
      return session
    },
    jwt: async ({ user, token }) => {
      if (user) {
        token.uid = user.id
      }
      return token
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
  },
}