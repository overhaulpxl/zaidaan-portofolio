"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { FaStar, FaRegStar, FaCheckCircle, FaTimes, FaUserCheck } from "react-icons/fa";
import { submitPublicVouchAction } from "@/lib/actions/console";
import { ModalDialog } from "@/components/ui/modal-dialog";
import type { VouchItem } from "@/lib/supabase/data";

const FIRST_PAGE = 12;

type Props = {
  initialVouches: VouchItem[];
};

export function MiddlemanVouches({ initialVouches }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [showAll, setShowAll] = useState(false);
  const firstNewRef = useRef<HTMLLIElement>(null);
  const vouches = showAll ? initialVouches : initialVouches.slice(0, FIRST_PAGE);

  useEffect(() => {
    if (showAll) firstNewRef.current?.focus({ preventScroll: true });
  }, [showAll]);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Calculate average rating
  const avgRating =
    initialVouches.length > 0
      ? (initialVouches.reduce((acc, v) => acc + (v.rating || 5), 0) / initialVouches.length).toFixed(1)
      : "5.0";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("rating", rating.toString());

    startTransition(async () => {
      try {
        const res = await submitPublicVouchAction(formData);
        if (res.success === false) {
          setFeedback({ type: "error", message: res.message });
          return;
        }
        setFeedback({ type: "success", message: res.message });
        setTimeout(() => {
          setIsOpen(false);
          setFeedback(null);
        }, 3000);
      } catch (err: unknown) {
        setFeedback({
          type: "error",
          message: err instanceof Error ? err.message : "Failed to submit review.",
        });
      }
    });
  }

  return (
    <div className="mb-20 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
      {/* Header Rail */}
      <div className="flex flex-col gap-8 lg:sticky lg:top-32 lg:self-start">
        <div>
          <span className="font-['Inter'] text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5c5f60] block mb-2">
            COMMUNITY REPUTATION · CLIENT FEEDBACK
          </span>
          <h2 className="font-['Montserrat'] text-[32px] md:text-[clamp(40px,4.2vw,64px)] font-black uppercase leading-[1] tracking-tight">
            VOUCHES & REVIEWS
          </h2>
          <p className="font-['Inter'] text-[16px] text-[#4c4546] mt-4 max-w-md leading-relaxed">
            Direct feedback from buyers, sellers, and traders who utilized Zaidaan&apos;s middleman escrow service.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 border border-black px-4 py-3 bg-[#f8f9fa]">
            <div className="flex text-black">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="size-3.5 fill-black" />
              ))}
            </div>
            <div className="border-l border-black pl-3 text-left">
              <span className="font-['Montserrat'] text-[16px] font-black block leading-none">{avgRating} / 5.0</span>
              <span className="font-['Inter'] text-[12px] font-bold text-[#5c5f60] uppercase tracking-wider block mt-0.5">
                {initialVouches.length} VERIFIED VOUCHES
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="border border-black bg-black text-white px-6 py-3.5 font-['Inter'] text-[12px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            + WRITE A VOUCH
          </button>
        </div>
      </div>

      <div className="min-w-0 border-t border-black">
      {/* Approved vouches */}
      {initialVouches.length === 0 ? (
        <div className="py-16 text-center">
          <FaUserCheck className="size-10 mx-auto text-[#8c8c8c] mb-3" />
          <h3 className="font-['Montserrat'] text-[18px] font-bold uppercase mb-1">NO PUBLIC VOUCHES YET</h3>
          <p className="font-['Inter'] text-[14px] text-[#5c5f60] max-w-md mx-auto mb-6">
            Have you completed a transaction with Zaidaan? Be the first to share your experience.
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="border border-black bg-black text-white px-6 py-2.5 font-['Inter'] text-[12px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            SUBMIT FIRST VOUCH
          </button>
        </div>
      ) : (
        <ul>
          {vouches.map((vouch, index) => (
            <li
              key={vouch.id}
              ref={index === FIRST_PAGE ? firstNewRef : undefined}
              tabIndex={index === FIRST_PAGE ? -1 : undefined}
              className="near-row py-8 lg:py-10 focus:outline-none"
            >
              <blockquote className={`font-['Montserrat'] font-bold leading-[1.25] tracking-[-0.015em] text-black [overflow-wrap:anywhere] ${vouch.comment.length > 90 ? "text-[20px] lg:text-[24px]" : "text-[24px] lg:text-[clamp(28px,2.9vw,44px)]"}`}>
                &ldquo;{vouch.comment}&rdquo;
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-['Inter'] text-[14px] text-[#5c5f60]">
                <span className="font-semibold text-black">{vouch.name}</span>
                {vouch.handle ? <span>{vouch.handle}</span> : null}
                <span>{vouch.role || "Client"}</span>
                {vouch.transactionNominal ? <span className="text-black">{vouch.transactionNominal}</span> : null}
                <span>{new Date(vouch.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Jakarta" })}</span>
                <span role="img" aria-label={`${vouch.rating} out of 5 stars`} className="flex text-black">
                  {[1, 2, 3, 4, 5].map((star) => star <= vouch.rating ? <FaStar key={star} className="size-3.5" /> : <FaRegStar key={star} className="size-3.5" />)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {!showAll && initialVouches.length > FIRST_PAGE ? (
        <div className="view-rise pt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="border border-black px-8 py-4 font-['Inter'] text-[13px] font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            Show all {initialVouches.length} reviews
          </button>
        </div>
      ) : null}

      </div>

      {/* Submission Modal */}
      {isOpen && (
        <ModalDialog
          label="Write a review"
          onClose={() => {
            setIsOpen(false);
            setFeedback(null);
          }}
          className="flex items-center justify-center bg-black/75 p-4 text-black sm:p-6"
        >
          <div className="w-full max-w-xl border border-black bg-white p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto font-['Inter']">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-black pb-4 mb-6">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-widest text-[#5c5f60] block">
                  TRANSACTION TESTIMONIAL
                </span>
                <h3 className="font-['Montserrat'] text-[22px] font-black uppercase">SUBMIT VOUCH</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setFeedback(null);
                }}
                className="size-9 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <FaTimes className="size-4" />
              </button>
            </div>

            {/* Feedback Alert */}
            {feedback && (
              <div
                role={feedback.type === "error" ? "alert" : "status"}
                className={`p-4 border mb-6 text-[13px] font-bold flex items-center gap-3 ${
                  feedback.type === "success"
                    ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                    : "bg-rose-50 border-rose-500 text-rose-900"
                }`}
              >
                {feedback.type === "success" ? (
                  <FaCheckCircle className="size-5 shrink-0 text-emerald-600" />
                ) : null}
                <span>{feedback.message}</span>
              </div>
            )}

            {feedback?.type === "success" ? (
              <div className="py-8 text-center">
                <p className="text-[14px] text-[#5c5f60] mb-4">
                  Zaidaan will review your vouch in the console dashboard. Once approved, it will appear here publicly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setFeedback(null);
                  }}
                  className="border border-black bg-black text-white px-8 py-3 text-[12px] font-bold uppercase tracking-wider hover:bg-neutral-800 cursor-pointer"
                >
                  DONE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field for bot suppression */}
                <input
                  type="text"
                  name="website_url_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Rating Stars Selection */}
                <div>
                  <span id="vouch-rating" className="block text-[12px] font-bold uppercase tracking-wider mb-2">
                    Rating *
                  </span>
                  <div role="group" aria-labelledby="vouch-rating" className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-110 transition-transform cursor-pointer"
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                        aria-pressed={star === rating}
                      >
                        <FaStar
                          className={`size-6 ${
                            star <= rating ? "fill-black text-black" : "text-neutral-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 font-mono text-[13px] font-bold">{rating} / 5</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="vouch-name" className="block text-[12px] font-bold uppercase tracking-wider mb-1">
                      Your Name / Display Name *
                    </label>
                    <input
                      id="vouch-name"
                      name="name"
                      required
                      placeholder="e.g. Alex M."
                      className="w-full border border-black p-2.5 text-[14px] bg-neutral-50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                    />
                  </div>
                  <div>
                    <label htmlFor="vouch-handle" className="block text-[12px] font-bold uppercase tracking-wider mb-1">
                      Your Contact (Discord / Facebook)
                    </label>
                    <input
                      id="vouch-handle"
                      name="handle"
                      placeholder="e.g. @alex#1234 or fb.me/alex"
                      className="w-full border border-black p-2.5 text-[14px] bg-neutral-50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="vouch-role" className="block text-[12px] font-bold uppercase tracking-wider mb-1">
                      Transaction Role
                    </label>
                    <select
                      id="vouch-role"
                      name="role"
                      defaultValue="Buyer"
                      className="w-full border border-black p-2.5 text-[14px] bg-neutral-50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black cursor-pointer"
                    >
                      <option value="Buyer">Buyer</option>
                      <option value="Seller">Seller</option>
                      <option value="Trader">Trader</option>
                      <option value="Client">Client / Partner</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="vouch-transaction_nominal" className="block text-[12px] font-bold uppercase tracking-wider mb-1">
                      Transaction Nominal (Optional)
                    </label>
                    <input
                      id="vouch-transaction_nominal"
                      name="transaction_nominal"
                      placeholder="e.g. Rp 350.000 or $50"
                      className="w-full border border-black p-2.5 text-[14px] bg-neutral-50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="vouch-comment" className="block text-[12px] font-bold uppercase tracking-wider mb-1">
                    Your Review / Testimonial *
                  </label>
                  <textarea
                    id="vouch-comment"
                      name="comment"
                    required
                    rows={4}
                    placeholder="Share how the middleman transaction went (speed, security, communication)..."
                    className="w-full border border-black p-2.5 text-[14px] bg-neutral-50 focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  />
                </div>

                {/* Moderation Notice */}
                <div className="border border-black bg-neutral-100 p-3 text-[12px] text-[#5c5f60]">
                  <strong>Moderation Policy:</strong> All reviews are held in a queue and approved manually in the console to prevent impersonation and spam.
                </div>

                <div className="flex gap-3 pt-4 border-t border-black">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="flex-1 bg-black text-white py-3 text-[12px] font-bold uppercase tracking-widest hover:bg-neutral-800 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {isPending ? "SUBMITTING..." : "SUBMIT FOR APPROVAL"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="border border-black px-6 py-3 text-[12px] font-bold uppercase tracking-wider hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    CANCEL
                  </button>
                </div>
              </form>
            )}
          </div>
        </ModalDialog>
      )}
    </div>
  );
}
