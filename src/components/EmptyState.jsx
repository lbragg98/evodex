function EmptyState({ title, message }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.04] px-5 py-10 text-center">
      <p className="text-lg font-bold text-stone-100">{title}</p>
      <p className="mt-2 text-sm leading-6 text-stone-400">{message}</p>
    </div>
  );
}

export default EmptyState;
