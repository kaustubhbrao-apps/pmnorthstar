// Every outbound link on a directory page goes through /go/, which counts the
// click and then redirects. Targets are looked up server-side from the
// directory data, so /go/ can never be used to redirect to an arbitrary site.
export type OutboundKind = "visit" | "source" | `source-${number}`;

export function goHref(dir: string, slug: string, to: OutboundKind): string {
  return `/go/${dir}/${slug}?to=${to}`;
}
