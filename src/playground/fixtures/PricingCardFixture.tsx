export function PricingCardFixture() {
  return (
    <div className="rounded-xl border-2 border-[#aa3bff] bg-white p-6 shadow-md">
      <h2 className="text-lg font-semibold text-[#08060d]">Pro</h2>
      <p className="mt-1 text-2xl font-bold text-[#08060d]">
        $29<span className="text-sm font-normal text-[#6b6375]">/month</span>
      </p>
      <ul className="mt-4 flex flex-col gap-2 text-sm text-[#6b6375]">
        <li>Unlimited projects</li>
        <li>Advanced analytics</li>
        <li>Priority support</li>
      </ul>
      <button type="button" className="mt-4 w-full rounded-md bg-[#aa3bff] px-3 py-2 text-sm font-semibold text-white">
        Start Free Trial
      </button>
    </div>
  );
}
