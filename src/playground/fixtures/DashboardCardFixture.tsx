export function DashboardCardFixture() {
  return (
    <div className="rounded-xl border border-[#e5e4e7] bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#08060d]">Create Project</h2>
      <p className="mt-1 text-sm text-[#6b6375]">Start a new project.</p>

      <div className="mt-4 flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-xs font-medium text-[#6b6375]">
          Project Name
          <input type="text" name="projectName" className="rounded-md border border-[#e5e4e7] px-2 py-1.5 text-sm" />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-[#6b6375]">
          Framework
          <select name="framework" className="rounded-md border border-[#e5e4e7] px-2 py-1.5 text-sm">
            <option>React</option>
            <option>Next.js</option>
            <option>Vue</option>
          </select>
        </label>
        <fieldset className="flex flex-col gap-1 text-xs text-[#6b6375]">
          <legend className="font-medium">Visibility</legend>
          <label className="flex items-center gap-2">
            <input type="radio" name="visibility" defaultChecked /> Private
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="visibility" /> Public
          </label>
        </fieldset>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button type="button" className="rounded-md border border-[#e5e4e7] px-3 py-1.5 text-sm">
          Cancel
        </button>
        <button type="button" className="rounded-md bg-[#aa3bff] px-3 py-1.5 text-sm font-semibold text-white">
          Create Project
        </button>
      </div>
    </div>
  );
}
