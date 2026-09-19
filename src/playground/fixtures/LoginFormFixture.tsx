export function LoginFormFixture() {
  return (
    <div className="rounded-xl border border-[#e5e4e7] bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#08060d]">Create your account</h2>
      <p className="mt-1 text-sm text-[#6b6375]">Join thousands of developers.</p>

      <form className="mt-4 flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-xs font-medium text-[#6b6375]">
          Name
          <input type="text" name="name" placeholder="John Doe" className="rounded-md border border-[#e5e4e7] px-2 py-1.5 text-sm" />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-[#6b6375]">
          Email
          <input type="email" name="email" placeholder="john@example.com" required className="rounded-md border border-[#e5e4e7] px-2 py-1.5 text-sm" />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-[#6b6375]">
          Password
          <input type="password" name="password" placeholder="••••••••••" required className="rounded-md border border-[#e5e4e7] px-2 py-1.5 text-sm" />
        </label>
        <label className="flex items-center gap-2 text-xs text-[#6b6375]">
          <input type="checkbox" name="terms" />
          Accept terms
        </label>
        <button type="submit" className="mt-1 rounded-md bg-[#aa3bff] px-3 py-1.5 text-sm font-semibold text-white">
          Create Account
        </button>
      </form>
    </div>
  );
}
