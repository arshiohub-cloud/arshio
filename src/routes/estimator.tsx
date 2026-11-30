import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/estimator")({
  beforeLoad: () => {
    throw redirect({ to: "/contact" });
  },
  component: () => null,
});
