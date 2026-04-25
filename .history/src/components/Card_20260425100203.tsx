"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

import { cn } from "@/lib/utils";

type GlowCardProps = HTMLMotionProps<"div"> & {
  title: string;
  description: React.ReactNode;
  icon?: React.ReactNode;
  imagePlaceholder?: React.ReactNode;
  delay?: number;
};

export function GlowCard({
  title,
  description,
  icon,
  imagePlaceholder,
  delay = 0,
  className,
  ...props
}: GlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{
        scale: 1.02,
        boxShadow:
          "0 0 0 1px rgba(18,145,142,0.10), 0 20px 60px rgba(18,145,142,0.18)",
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-primary/10 bg-white p-6 shadow-[0_18px_60px_rgba(18,145,142,0.15)] backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-primary/10 before:via-primary/5 before:to-primary/5 before:opacity-0 before:transition-opacity group-hover:before:opacity-100",
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute -inset-24 opacity-60 blur-3xl">
        <div className="absolute left-1/3 top-0 h-40 w-40 rounded-full bg-primary/15" />
        <div className="absolute right-0 top-10 h-52 w-52 rounded-full bg-primary/10" />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              {icon ? (
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-cyan-200 shadow-inner">
                  {icon}
                </div>
              ) : null}
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {title}
              </h3>
            </div>
            <div className="mt-3 text-sm leading-6 text-zinc-200/90">
              {description}
            </div>
          </div>
        </div>

        {imagePlaceholder ? (
          <div className="mt-5">{imagePlaceholder}</div>
        ) : null}
      </div>
    </motion.div>
  );
}

export function ImagePlaceholder({
  label = "Image placeholder",
  className,
  src,
}: {
  label?: string;
  className?: string;
  src?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0",
        className
      )}
      style={src ? { backgroundImage: `url('${src}')`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.22)_1px,transparent_0)] [background-size:18px_18px]" />
      <div className="relative flex aspect-[16/10] items-center justify-center p-4">
        {!src ? (
          <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            {label}
          </div>
        ) : null}
      </div>
    </div>
  );
}
