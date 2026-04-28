import Head from "next/head";
import { LoginLink, RegisterLink, LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";

export default function Home() {
  const { isLoading, isAuthenticated, user } = useKindeBrowserClient();
  const authed = Boolean(isAuthenticated);
  return (
    <>
      <Head>
        <title>Kinde + Next.js (Pages Router)</title>
        <meta name="description" content="Kinde auth with Next.js Pages Router" />
      </Head>

      <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, Arial" }}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Kinde + Next.js (Pages Router)</h1>
        <p style={{ marginTop: 0, color: "#555" }}>
          This starter has two simple states: logged out and logged in.
        </p>

        {isLoading ? (
          <section style={{ marginTop: 24, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
            <h2 style={{ fontSize: 20, marginTop: 0 }}>Loading session...</h2>
            <p style={{ color: "#555" }}>
              Checking your authentication status.
            </p>
          </section>
        ) : !authed ? (
          <section style={{ marginTop: 24, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
            <h2 style={{ fontSize: 20, marginTop: 0 }}>Logged out</h2>
            <p style={{ color: "#555" }}>
              Use the buttons below to sign in or sign up.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <LoginLink style={btnStyle}>Sign in</LoginLink>
              <RegisterLink style={{ ...btnStyle, background: "#111", color: "#fff" }}>Sign up</RegisterLink>
            </div>

            <p style={{ marginTop: 16, color: "#777", fontSize: 14 }}>
              After login, you’ll be redirected to <code>/dashboard</code>.
            </p>
          </section>
        ) : (
          <section style={{ marginTop: 24, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
            <h2 style={{ fontSize: 20, marginTop: 0 }}>Logged in</h2>
            <p style={{ color: "#555" }}>
              Welcome{user?.given_name ? `, ${user.given_name}` : ""} 👋
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="/dashboard" style={btnStyle}>Go to dashboard</a>
              <LogoutLink style={{ ...btnStyle, background: "#b91c1c", color: "#fff" }}>Log out</LogoutLink>
            </div>

            <details style={{ marginTop: 16 }}>
              <summary style={{ cursor: "pointer" }}>View user JSON</summary>
              <pre style={{ marginTop: 12, padding: 12, background: "#0b1020", color: "#c7f9cc", borderRadius: 12, overflowX: "auto" }}>
                {JSON.stringify(user, null, 2)}
              </pre>
            </details>
          </section>
        )}
      </main>
    </>
  );
}

const btnStyle = {
  display: "inline-block",
  padding: "10px 14px",
  borderRadius: 10,
  border: "1px solid #111",
  textDecoration: "none",
  color: "#111",
  background: "#fff",
  fontWeight: 600,
};
