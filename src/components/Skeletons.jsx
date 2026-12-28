import React from 'react';

export function ProductsSkeleton() {
  return (
    <div className="w-full py-16 px-6 md:px-12 bg-bg">
      <div className="max-w-[1440px] min-[1600px]:max-w-[98vw] mx-auto flex flex-col gap-12 animate-pulse">
        {/* Header Skeleton */}
        <div className="text-center max-w-[800px] mx-auto flex flex-col items-center gap-4">
          <div className="h-10 md:h-14 w-64 md:w-80 rounded-2xl bg-primary/10 dark:bg-white/10" />
          <div className="h-10 md:h-14 w-72 md:w-96 rounded-2xl bg-accent/20" />
          <div className="h-5 w-full max-w-[600px] rounded-full bg-primary/10 dark:bg-white/10 mt-1" />
        </div>

        {/* Product Cards Skeleton */}
        <div className="flex flex-col gap-12">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="p-5 md:p-6 rounded-3xl bg-surface border border-border shadow-skeuo-out grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 h-[280px] md:h-[340px] rounded-2xl bg-primary/10 dark:bg-white/10" />
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="h-4 w-40 rounded-full bg-accent/25" />
                <div className="h-9 w-64 rounded-xl bg-primary/10 dark:bg-white/10" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10" />
                  <div className="h-4 w-5/6 rounded-full bg-primary/10 dark:bg-white/10" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-border/80 py-4">
                  {[0, 1, 2].map((s) => (
                    <div key={s} className="space-y-2">
                      <div className="h-3 w-20 rounded-full bg-primary/10 dark:bg-white/10" />
                      <div className="h-5 w-28 rounded-lg bg-primary/15 dark:bg-white/15" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[0, 1, 2, 3].map((li) => (
                    <div key={li} className="h-4 w-11/12 rounded-full bg-primary/10 dark:bg-white/10" />
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/40">
                  <div className="h-9 w-36 rounded-xl bg-primary/15 dark:bg-white/15" />
                  <div className="flex gap-3 w-full sm:w-auto">
                    <div className="h-14 w-36 rounded-lg bg-primary/10 dark:bg-white/10" />
                    <div className="h-14 w-36 rounded-lg bg-accent/25" />
                    <div className="h-14 w-44 rounded-lg bg-whatsapp/25" />
                  </div>
                </div>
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
    <div className="w-full py-12 px-6 md:px-12 bg-bg">
      <div className="max-w-[1440px] min-[1600px]:max-w-[98vw] mx-auto flex flex-col gap-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Image Box */}
          <div className="lg:col-span-6 h-[360px] md:h-[460px] rounded-3xl bg-surface border border-border shadow-skeuo-out p-6">
            <div className="w-full h-full rounded-2xl bg-primary/10 dark:bg-white/10" />
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="h-4 w-40 rounded-full bg-accent/25" />
            <div className="h-11 w-3/4 rounded-xl bg-primary/15 dark:bg-white/15" />
            <div className="space-y-2.5">
              <div className="h-4 w-full rounded-full bg-primary/10 dark:bg-white/10" />
              <div className="h-4 w-11/12 rounded-full bg-primary/10 dark:bg-white/10" />
              <div className="h-4 w-4/5 rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-border/80">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3 w-16 rounded-full bg-primary/10 dark:bg-white/10" />
                  <div className="h-6 w-24 rounded-lg bg-primary/15 dark:bg-white/15" />
                </div>
              ))}
            </div>
            <div className="h-24 w-full rounded-2xl bg-surface border border-border" />
            <div className="h-20 w-full rounded-xl bg-accent/10 border border-accent/20" />
          </div>
        </div>

        {/* Tabs Skeleton */}
        <div className="border-t border-border pt-10 flex flex-col gap-4">
          <div className="flex gap-3">
            {[0, 1, 2].map((t) => (
              <div key={t} className="h-12 w-48 rounded-t-xl bg-surface border border-border" />
            ))}
          </div>
          <div className="h-64 w-full rounded-b-2xl bg-surface border border-border" />
        </div>
      </div>
    </div>
  );
}

export function GallerySkeleton() {
  return (
    <div className="animate-pulse mt-8">
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {[90, 120, 110, 130].map((w, i) => (
          <div
            key={i}
            style={{ width: w }}
            className="h-9 rounded-full bg-primary/10 dark:bg-white/10"
          />
        ))}
      </div>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {[240, 320, 260, 300, 220, 280].map((h, i) => (
          <div
            key={i}
            style={{ height: h }}
            className="break-inside-avoid rounded-2xl bg-surface border border-border shadow-soft"
          />
        ))}
      </div>
    </div>
  );
}

export function AwardsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-3xl bg-surface border border-border shadow-soft overflow-hidden flex flex-col"
        >
          <div className="w-full h-52 bg-primary/10 dark:bg-white/10" />
          <div className="p-6 md:p-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="h-6 w-28 rounded-full bg-accent/25" />
              <div className="h-4 w-12 rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
            <div className="h-7 w-4/5 rounded-lg bg-primary/15 dark:bg-white/15" />
            <div className="h-4 w-1/2 rounded-full bg-primary/10 dark:bg-white/10" />
            <div className="space-y-2 mt-1">
              <div className="h-3.5 w-full rounded-full bg-primary/10 dark:bg-white/10" />
              <div className="h-3.5 w-5/6 rounded-full bg-primary/10 dark:bg-white/10" />
            </div>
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
