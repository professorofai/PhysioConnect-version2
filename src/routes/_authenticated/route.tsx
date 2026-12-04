import { createFileRoute, isRedirect, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    // During server-side execution, do NOT redirect to avoid ejecting authenticated clients
    if (typeof window === "undefined") {
      return { user: null as unknown as User };
    }

    const searchStr = typeof location.searchStr === "string" ? location.searchStr : "";
    const nextPath = `${location.pathname}${searchStr}`;

    try {
      // 1. Check local session first (instant, synchronous from localStorage)
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        throw redirect({
          to: "/auth",
          search: { next: nextPath },
        });
      }
      if (sessionData.session.user) {
        return { user: sessionData.session.user };
      }

      // 2. Only call getUser() when a session token is present
      const { data: userData, error } = await supabase.auth.getUser();
      if (error || !userData.user) {
        throw redirect({
          to: "/auth",
          search: { next: nextPath },
        });
      }

      return { user: userData.user };
    } catch (err: any) {
      // If it's already a TanStack redirect, re-throw it
      if (isRedirect(err) || err?.isRedirect || err?.to || err?.options?.to) throw err;
      throw redirect({
        to: "/auth",
        search: { next: nextPath },
      });
    }
  },
  component: () => <Outlet />,
});
