import { createFileRoute } from "@tanstack/react-router";
import { TheMatchApp } from "@/components/qimono/app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <TheMatchApp />;
}