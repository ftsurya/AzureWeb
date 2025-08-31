import React, { useEffect, useState } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [apiMessage, setApiMessage] = useState("");

  // read SWA auth session
  useEffect(() => {
    fetch("/.auth/me")
      .then((r) => (r.ok ? r.json() : { clientPrincipal: null }))
      .then((data) => setUser(data.clientPrincipal))
      .catch(() => setUser(null));
  }, []);

  const login = () => {
    // Entra ID (Azure AD) provider
    window.location.href = "/.auth/login/aad?post_login_redirect_uri=/";
  };

  const logout = () => {
    window.location.href = "/.auth/logout?post_logout_redirect_uri=/";
  };

  const callApi = async () => {
    const r = await fetch("/api/hello");
    const t = await r.text();
    setApiMessage(t);
  };

  return (
    <div style={{ fontFamily: "system-ui", margin: "2rem" }}>
      <h1>Azure Static Web Apps – Login Demo</h1>

      {user ? (
        <>
          <p>Signed in as <b>{user.userDetails}</b> ({user.identityProvider})</p>
          <button onClick={logout}>Sign out</button>
          <hr />
          <h2>Protected API call</h2>
          <p>This endpoint requires authentication.</p>
          <button onClick={callApi}>Call /api/hello</button>
          {apiMessage && <pre>{apiMessage}</pre>}
          <hr />
          <h2>Dashboard (protected route)</h2>
          <p>
            Try visiting <a href="/dashboard">/dashboard</a> — SWA will force login
            and then redirect you back.
          </p>
        </>
      ) : (
        <>
          <p>You are not signed in.</p>
          <button onClick={login}>Sign in with Microsoft Entra ID</button>
        </>
      )}
    </div>
  );
}
