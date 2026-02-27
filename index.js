import { useState } from "react";

export default function Home() {
  const [balance, setBalance] = useState(0);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>MineStable Dashboard</h1>
      <p>Ваш баланс: {balance} MST</p>
      <button>Mint</button>
      <button>Redeem</button>
    </div>
  );
}
