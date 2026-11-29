import { notFound } from "next/navigation";

// Any address that matches no page lands here, so visitors get the
// site's own 404 page (with header and footer) in the right language.
export default function CatchAll() {
  notFound();
}
