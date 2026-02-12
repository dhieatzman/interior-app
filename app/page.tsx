export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Upload Project Image</h1>
        <p className="text-slate-600">Create a project by submitting a name and image.</p>
      </div>

      <form
        className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        action="/api/projects"
        method="post"
      >
        <label className="block text-sm font-medium" htmlFor="name">
          Project Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Kitchen Renovation"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
          required
        />

        <label className="block text-sm font-medium" htmlFor="imageUrl">
          Image URL
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          placeholder="https://example.com/image.jpg"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
        />

        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Create Project
        </button>
      </form>
    </section>
  );
}
