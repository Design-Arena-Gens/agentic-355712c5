"use client";

import { useEffect, useMemo, useState } from "react";

type TopStock = {
  symbol: string;
  cumulativeMoneyFlowVolume: number;
  totalTradedValue: number;
  closeChangePct: number;
};

type ApiResponse = {
  usedTradingDates: string[];
  top: TopStock[];
  universeCount: number;
};

function formatNumber(n: number): string {
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (Math.abs(n) >= 1e7) return (n / 1e7).toFixed(2) + "Cr"; // INR crore
  if (Math.abs(n) >= 1e5) return (n / 1e5).toFixed(2) + "L"; // lakh
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function Page() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analyze", { cache: "no-store" });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      const json = (await res.json()) as ApiResponse;
      setData(json);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const rows = useMemo(() => data?.top ?? [], [data]);

  return (
    <main>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <button onClick={load} disabled={loading} style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #ccc', background: '#111', color: 'white', cursor: 'pointer' }}>
          {loading ? "Analyzing?" : "Re-run Analysis"}
        </button>
        {data?.usedTradingDates?.length ? (
          <div style={{ color: '#555' }}>Using last {data.usedTradingDates.length} sessions: {data.usedTradingDates.join(", ")}</div>
        ) : null}
      </div>

      {error && (
        <div style={{ color: "#b00020", background: "#fee", padding: 12, borderRadius: 8, marginBottom: 16 }}>
          {error}
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>#</th>
              <th style={{ textAlign: "left", borderBottom: "1px solid #ddd", padding: 8 }}>Symbol</th>
              <th style={{ textAlign: "right", borderBottom: "1px solid #ddd", padding: 8 }}>5D Money Flow</th>
              <th style={{ textAlign: "right", borderBottom: "1px solid #ddd", padding: 8 }}>5D Traded Value</th>
              <th style={{ textAlign: "right", borderBottom: "1px solid #ddd", padding: 8 }}>5D Close %</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.symbol}>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8 }}>{i + 1}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8, fontWeight: 600 }}>{row.symbol}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8, textAlign: 'right' }}>{formatNumber(row.cumulativeMoneyFlowVolume)}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8, textAlign: 'right' }}>{formatNumber(row.totalTradedValue)}</td>
                <td style={{ borderBottom: "1px solid #f0f0f0", padding: 8, textAlign: 'right', color: row.closeChangePct >= 0 ? '#0a7a29' : '#b00020' }}>
                  {row.closeChangePct.toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!loading && rows.length === 0 && !error && (
        <div style={{ color: '#555', marginTop: 12 }}>No results yet. Try rerunning analysis.</div>
      )}
    </main>
  );
}
