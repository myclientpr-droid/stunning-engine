export default function Loading() {
  return (
    <div className="flex items-center justify-center p-8 min-h-screen">
      <div className="flex space-x-2">
        <div className="h-3 w-3 animate-pulse rounded-full bg-zinc-800"></div>
        <div className="h-3 w-3 animate-pulse rounded-full bg-zinc-800 animation-delay-200"></div>
        <div className="h-3 w-3 animate-pulse rounded-full bg-zinc-800 animation-delay-400"></div>
      </div>
    </div>
  );
}
