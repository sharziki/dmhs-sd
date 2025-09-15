import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Add your own authentication logic here
        if (credentials?.username === "member" && credentials?.password === "password") {
          return { id: "1", name: "Member" }
        }
        return null
      }
    })
  ],
  pages: {
    signIn: "/login"
  }
})

export { handler as GET, handler as POST }
