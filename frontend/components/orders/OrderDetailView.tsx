import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OrderStatusBadge } from "@/components/orders/OrderStatusBadge";
import { OrderStatusStepper } from "@/components/orders/OrderStatusStepper";
import type { OrderDetailResponse } from "@/lib/types";
import {
  formatOrderDate,
  formatPrice,
  truncateSessionId,
} from "@/lib/utils";

interface OrderDetailViewProps {
  data: OrderDetailResponse;
  sessionId: string;
}

export function OrderDetailView({ data, sessionId }: OrderDetailViewProps) {
  const { order, items } = data;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <Link
          href="/orders"
          className="mb-8 inline-flex items-center gap-2 font-inter text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="size-4" />
          Back to orders
        </Link>

        <header className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <p className="font-inter text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
              Order details
            </p>
            <h1 className="font-playfair text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
              Order #{order.id}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-inter text-sm text-[var(--text-secondary)]">
              <time dateTime={order.created_at}>
                Placed {formatOrderDate(order.created_at)}
              </time>
              <span className="hidden h-1 w-1 rounded-full bg-[var(--border)] sm:inline-block" />
              <span className="font-mono text-xs text-[var(--text-muted)]">
                Ref. {truncateSessionId(sessionId)}
              </span>
              {order.customer_email && (
                <>
                  <span className="hidden h-1 w-1 rounded-full bg-[var(--border)] sm:inline-block" />
                  <span>{order.customer_email}</span>
                </>
              )}
            </div>
          </div>

          <OrderStatusBadge status={order.status} size="large" />
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:items-start">
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]">
            <div className="border-b border-[var(--border)] px-6 py-5 sm:px-8">
              <h2 className="font-inter text-lg font-semibold text-[var(--text-primary)]">
                Items ordered
              </h2>
              <p className="mt-1 font-inter text-sm text-[var(--text-secondary)]">
                {itemCount} {itemCount === 1 ? "item" : "items"} in this order
              </p>
            </div>

            <ul className="divide-y divide-[var(--border)]">
              {items.map((item, index) => (
                <li
                  key={`${item.product_name}-${index}`}
                  className="flex gap-4 px-6 py-5 sm:gap-5 sm:px-8 sm:py-6"
                >
                  <div className="shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-muted)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product_image_url}
                      alt={item.product_name}
                      width={72}
                      height={72}
                      className="size-[72px] object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-inter text-base font-medium text-[var(--text-primary)]">
                        {item.product_name}
                      </p>
                      <p className="mt-1 font-inter text-sm text-[var(--text-secondary)]">
                        Qty {item.quantity} · {formatPrice(item.unit_price)} each
                      </p>
                    </div>

                    <p className="font-inter text-base font-semibold tabular-nums text-[var(--text-primary)] sm:text-right">
                      {formatPrice(item.line_total)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-6 lg:sticky lg:top-24">
            <OrderStatusStepper status={order.status} />

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-muted)] p-6 sm:p-8">
              <h2 className="mb-6 font-inter text-lg font-semibold text-[var(--text-primary)]">
                Order summary
              </h2>

              <dl className="space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="font-inter text-sm text-[var(--text-secondary)]">
                    Subtotal
                  </dt>
                  <dd className="font-inter text-sm font-medium tabular-nums text-[var(--text-primary)]">
                    {formatPrice(order.total)}
                  </dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="font-inter text-sm text-[var(--text-secondary)]">
                    Shipping
                  </dt>
                  <dd className="font-inter text-sm font-medium text-[var(--success)]">
                    Free
                  </dd>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="font-inter text-base font-semibold text-[var(--text-primary)]">
                      Total
                    </dt>
                    <dd className="font-inter text-2xl font-semibold tabular-nums text-[var(--price)]">
                      {formatPrice(order.total)}
                    </dd>
                  </div>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
