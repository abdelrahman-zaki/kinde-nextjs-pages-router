import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";

export default function Dashboard() {
  const router = useRouter();
  const { isLoading, isAuthenticated, user } = useKindeBrowserClient();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, Arial" }}>
        <p style={{ color: "#555" }}>Loading dashboard...</p>
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>Dashboard</title>
      </Head>

      <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px", fontFamily: "system-ui, Arial" }}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Dashboard</h1>
        <p style={{ marginTop: 0, color: "#555" }}>
          You’re logged in 🎉
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          <a href="/" style={btnStyle}>Back to home</a>
          <LogoutLink style={{ ...btnStyle, background: "#b91c1c", color: "#fff" }}>Log out</LogoutLink>
        </div>

        <h2 style={{ marginTop: 28, fontSize: 18 }}>User</h2>
        <pre style={{ marginTop: 12, padding: 12, background: "#0b1020", color: "#c7f9cc", borderRadius: 12, overflowX: "auto" }}>
          {JSON.stringify(user, null, 2)}
        </pre>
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
