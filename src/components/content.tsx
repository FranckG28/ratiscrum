"use client";

import { MDXRemote } from "next-mdx-remote";

export default function Content({ mdx }: { mdx: any }): JSX.Element {
  return (
    <div className="text-slate-300 flex flex-col gap-2 [&_ul]:list-disc [&_ul]:pl-5">
      <MDXRemote {...mdx} />
    </div>
  );
}
