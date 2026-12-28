import React from 'react';

export function ProductsSkeleton() {
  return (
    <div className="w-full py-8 px-4 bg-bg min-h-screen">
      <div className="flex flex-col gap-8 w-full max-w-sm mx-auto animate-pulse">
        {/* Header Skeleton */}
        <div className="text-center flex flex-col items-center gap-3 pb-2">
          <div className="h-8 w-44 rounded-xl bg-primary/10 dark:bg-white/10" />
          <div className="h-8 w-56 rounded-xl bg-accent/25" />
          <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10 mt-1" />
          <div className="h-4 w-4/5 rounded-full bg-primary/10 dark:bg-white/10" />
        </div>

        {/* Product Cards Skeleton */}
        <div className="flex flex-col gap-6">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-surface border border-border shadow-soft flex flex-col gap-5"
            >
              <div className="h-[200px] rounded-2xl bg-primary/10 dark:bg-white/10" />
              <div className="flex flex-col gap-3">
                <div className="h-3 w-32 rounded-full bg-accent/25" />
                <div className="h-7 w-48 rounded-lg bg-primary/15 dark:bg-white/15" />
                <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10" />
                <div className="h-4 w-5/6 rounded-full bg-primary/10 dark:bg-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-3 border-y border-border/80 py-3">
                <div className="space-y-1.5">
                  <div className="h-2.5 w-14 rounded-full bg-primary/10 dark:bg-white/10" />
                  <div className="h-4 w-24 rounded bg-primary/15 dark:bg-white/15" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 w-14 rounded-full bg-primary/10 dark:bg-white/10" />
                  <div className="h-4 w-24 rounded bg-primary/15 dark:bg-white/15" />
                </div>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <div className="h-11 w-full rounded-xl bg-primary/10 dark:bg-white/10" />
                <div className="h-11 w-full rounded-xl bg-accent/25" />
                <div className="h-11 w-full rounded-xl bg-whatsapp/25" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="w-full py-10 px-4 bg-bg min-h-screen">
      <div className="max-w-lg mx-auto flex flex-col gap-8 animate-pulse">
        <div className="h-[260px] rounded-3xl bg-surface border border-border p-4">
          <div className="w-full h-full rounded-2xl bg-primary/10 dark:bg-white/10" />
        </div>
        <div className="flex flex-col gap-4">
          <div className="h-3.5 w-36 rounded-full bg-accent/25" />
          <div className="h-9 w-3/4 rounded-xl bg-primary/15 dark:bg-white/15" />
          <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10" />
          <div className="h-4 w-5/6 rounded-full bg-primary/10 dark:bg-white/10" />
          <div className="h-24 w-full rounded-2xl bg-surface border border-border mt-2" />
          <div className="h-48 w-full rounded-2xl bg-surface border border-border mt-2" />
        </div>
      </div>
    </div>
  );
}

export function GallerySkeleton() {
  return (
    <div className="animate-pulse mt-6">
      <div className="my-6 flex gap-2 overflow-hidden">
        {[72, 96, 88, 92].map((w, i) => (
          <div
            key={i}
            style={{ width: w }}
            className="h-8 shrink-0 rounded-full bg-primary/10 dark:bg-white/10"
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="aspect-square rounded-2xl bg-surface border border-border shadow-soft"
          />
        ))}
      </div>
    </div>
  );
}

export function AwardsSkeleton() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-3xl bg-surface border border-border shadow-soft overflow-hidden flex flex-col"
        >
          <div className="w-full h-44 bg-primary/10 dark:bg-white/10" />
          <div className="p-5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-5 w-24 rounded-full bg-accent/25" />
              <div className="h-3.5 w-10 rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
            <div className="h-6 w-3/4 rounded-lg bg-primary/15 dark:bg-white/15" />
            <div className="h-3.5 w-1/2 rounded-full bg-primary/10 dark:bg-white/10" />
            <div className="h-3.5 w-full rounded-full bg-primary/10 dark:bg-white/10 mt-1" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LegalTextSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {[0, 1, 2, 3].map((p) => (
        <div key={p} className="space-y-2.5">
          <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10" />
          <div className="h-4 w-11/12 rounded-full bg-primary/10 dark:bg-white/10" />
          <div className="h-4 w-4/5 rounded-full bg-primary/10 dark:bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export function RouteSkeleton() {
  return (
    <div className="min-h-screen bg-bg px-4 py-24 animate-pulse">
      <div className="max-w-md mx-auto flex flex-col items-center gap-3 mb-8">
        <div className="h-3.5 w-28 rounded-full bg-accent/25" />
        <div className="h-8 w-56 rounded-xl bg-primary/15 dark:bg-white/15" />
        <div className="h-4 w-4/5 rounded-full bg-primary/10 dark:bg-white/10" />
      </div>
      <div className="max-w-md mx-auto flex flex-col gap-5">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-52 rounded-3xl bg-surface border border-border shadow-soft p-5 flex flex-col justify-between"
          >
            <div className="h-28 rounded-2xl bg-primary/10 dark:bg-white/10" />
            <div className="space-y-2">
              <div className="h-4 w-2/3 rounded-lg bg-primary/15 dark:bg-white/15" />
              <div className="h-3.5 w-full rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
