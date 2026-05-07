'use client';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

const xValues = [60, 70, 80, 90, 100, 110, 120, 130, 140];

const callData = xValues.map((x) => ({
  price: x,
  'CALL Buyer': Math.max(0, x - 100) - 10,
  'CALL Seller': -(Math.max(0, x - 100) - 10),
}));

const putData = xValues.map((x) => ({
  price: x,
  'PUT Buyer': Math.max(0, 100 - x) - 10,
  'PUT Seller': -(Math.max(0, 100 - x) - 10),
}));

function Chart({
  data,
  line1,
  line2,
  title,
}: {
  data: object[];
  line1: string;
  line2: string;
  title: string;
}) {
  return (
    <div className="flex-1 min-w-0">
      <p className="text-xs uppercase tracking-widest text-[#6B7894] mb-4 font-semibold">
        {title}
      </p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" />
          <XAxis
            dataKey="price"
            label={{ value: 'Price at expiry', position: 'insideBottom', offset: -12, fontSize: 11 }}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            tickFormatter={(v: number) => String(Math.round(v))}
            label={{ value: 'P&L', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11 }}
            tick={{ fontSize: 11 }}
          />
          <Tooltip formatter={(v: number) => Math.round(v)} />
          <ReferenceLine y={0} stroke="#6B7894" strokeDasharray="4 4" />
          <Legend verticalAlign="bottom" height={36} wrapperStyle={{ paddingTop: 16 }} />
          <Line
            type="monotone"
            dataKey={line1}
            stroke="#F7931A"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey={line2}
            stroke="#3C4A66"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function PayoutCharts() {
  return (
    <section className="bg-[#F4F6FB] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          The Product
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Four payouts. Every option contract.
        </h2>
        <p className="text-[#3C4A66] text-lg max-w-2xl mb-12">
          PUT and CALL × buy and sell. The coordinator builds the payout curve, generates the CETs,
          and serves the contract terms to both sides.
        </p>

        <div className="flex flex-col md:flex-row gap-10">
          <Chart
            data={callData}
            line1="CALL Buyer"
            line2="CALL Seller"
            title="CALL option, buyer vs. seller"
          />
          <Chart
            data={putData}
            line1="PUT Buyer"
            line2="PUT Seller"
            title="PUT option, buyer vs. seller"
          />
        </div>

        <p className="mt-8 text-sm text-[#6B7894] italic">
          Strike = 100, premium = 10 (illustrative). Coordinator generates the full CET set from
          these high-level parameters.
        </p>
      </div>
    </section>
  );
}
