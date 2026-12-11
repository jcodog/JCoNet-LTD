"use client";

import { useState } from "react";
import { createRealtimeClient, type SealedLiveQuery } from "@neon/realtime/client";
import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Crosshair, MessagesSquare } from "lucide-react";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { Highlight } from "@/lib/highlights";
import { loadHighlights, subscribeHighlights } from "@/server/products";

const products = [
  {
    id: "codstats", name: "CodStats", url: "https://codstats.tech", icon: Crosshair,
    description: "Keep track of your Call of Duty camo progress and see what you have left to unlock.",
    image: "/codstats.jpg", alt: "CodStats Camos challenge catalogue",
  },
  {
    id: "cleo", name: "Cleo", url: "https://cleoai.cloud", icon: MessagesSquare,
    description: "Welcome new members, manage support tickets and moderate your Discord server with Cleo.",
    image: "/cleo.png", alt: "Cleo server configuration dashboard",
  },
] as const;

function Cards({ rows = [] }: { rows?: readonly Highlight[] }) {
  return (
    <div className="products" aria-live="polite">
      {products.map(({ id, name, icon: Icon, description, image, alt, url }) => (
        <a key={id} href={url} aria-label={name}>
          <Card className="product h-full" data-product={id}>
            <CardHeader>
              <CardTitle>
                <h3><Icon aria-hidden />{name}<ArrowUpRight aria-hidden /></h3>
              </CardTitle>
              <CardDescription>{rows.find(row => row.product === id)?.message ?? description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="preview">
                <Image src={image} fill unoptimized sizes="(max-width: 750px) 90vw, 540px" alt={alt} />
              </div>
            </CardContent>
          </Card>
        </a>
      ))}
    </div>
  );
}

function LiveCards({ query, initial }: { query: SealedLiveQuery<Highlight>, initial?: Highlight[] }) {
  const { data } = useLiveQuery(query, { refreshQuery: subscribeHighlights, initialData: initial });
  return <Cards rows={data ?? initial} />;
}

function ConnectedCards({ url }: { url: string }) {
  const [client] = useState(() => createRealtimeClient({ url }));
  const snapshot = useQuery({ queryKey: ["highlights"], queryFn: loadHighlights, staleTime: 60_000 });
  const live = useQuery({
    queryKey: ["highlights", "subscription"], queryFn: subscribeHighlights,
    staleTime: Infinity, gcTime: 0,
  });
  if (!live.data) return <Cards rows={snapshot.data} />;
  return (
    <RealtimeProvider client={client}>
      <LiveCards query={live.data} initial={snapshot.data} />
    </RealtimeProvider>
  );
}

export function Products({ url }: { url?: string }) {
  const [queries] = useState(() => new QueryClient());
  if (!url) return <Cards />;
  return <QueryClientProvider client={queries}><ConnectedCards url={url} /></QueryClientProvider>;
}
