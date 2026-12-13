import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Layers3,
  LockKeyhole,
  MessageCircle,
  Monitor,
  Radio,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "./brand";
import { STATUSES, type Accent } from "@/lib/desk-rules";
export function BookingPreview({
  name = "Apex Digital Hub",
  status = "Pending",
}: {
  name?: string;
  status?: string;
}) {
  return (
    <div className="booking-preview">
      <div className="booking-brand">
        <div className="brand-square">
          <Layers3 size={17} />
        </div>
        <div>
          <strong>{name || "Your Business"}</strong>
          <small>Your service. Your turn.</small>
        </div>
      </div>
      <div className="booking-body">
        <p className="mini-eyebrow">YOUR LIVE QUEUE TICKET</p>
        <div className="ticket-number">#LRD-204</div>
        <div className="queue-badge">
          <strong>{status === "Done" ? "All done!" : "#2 in live queue"}</strong>
          <span>{status === "Done" ? "Ready to collect" : "Est. wait: 12 min"}</span>
        </div>
        <p className="mini-eyebrow">YOUR SERVICE</p>
        <div className="mini-service flex justify-between">
          Document Printing <ChevronDown size={10} />
        </div>
        <div className="ticket-track">
          {STATUSES.map((s) => (
            <div key={s} className={s === status ? "current" : ""}>
              <i />
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="booking-footer">Powered by LurdDesk · Updates in real time</div>
    </div>
  );
}
export function ProductStage({
  name = "Apex Digital Hub",
  accent = "flame",
}: {
  name?: string;
  accent?: Accent;
}) {
  const [status, setStatus] = useState<string>("Pending");
  const [message, setMessage] = useState(false);
  return (
    <div className={`product-stage brand-${accent}`}>
      <div className="stage-screens">
        <div>
          <div className="stage-label">
            <Smartphone size={12} /> CUSTOMER STOREFRONT <ArrowUpRight size={10} />
          </div>
          <BookingPreview name={name} status={status} />
        </div>
        <div>
          <div className="stage-label">
            <Monitor size={12} /> OPERATOR COMMAND DESK <ArrowUpRight size={10} />
          </div>
          <div className="command-preview">
            <div className="command-topbar">
              <strong>
                <LogoMark />
                LurdDesk
                <span className="text-muted-foreground font-normal">
                  {" "}
                  / {name || "Your Business"}
                </span>
              </strong>
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="command-body">
              <div className="command-heading">
                <div>
                  <h3>Your desk. Under control.</h3>
                  <p>Monday, 12 October · 24 tickets today</p>
                </div>
                <span className="small-status">
                  <i />
                  Desk is live
                </span>
              </div>
              <div className="command-tabs" role="tablist" aria-label="Demo ticket status">
                {STATUSES.map((s, i) => (
                  <Button
                    variant="ghost"
                    role="tab"
                    aria-selected={status === s}
                    key={s}
                    data-active={status === s}
                    onClick={() => {
                      setStatus(s);
                      setMessage(false);
                    }}
                  >
                    {s}
                    <span className="tab-count">{[8, 3, 2, 11][i]}</span>
                  </Button>
                ))}
              </div>
              <div className="preview-ticket">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="ticket-code">#LRD-204</span>
                    <span className="ticket-time">· 2 min ago</span>
                  </div>
                  <strong>Miracle Ezeh</strong>
                  <p>Document Printing · 20 pages, B&W</p>
                  <div className="preview-note">
                    <Radio /> Public note:{" "}
                    {status === "Done"
                      ? "Your documents are ready."
                      : status === "Working"
                        ? "We’re working on your documents."
                        : "We’ll let you know when it’s your turn."}
                  </div>
                  <div className="preview-note">
                    <LockKeyhole /> Internal: Confirm double-sided printing.
                  </div>
                </div>
                <span className="ticket-code">{status}</span>
              </div>
              <Button
                className="preview-whatsapp"
                variant="ghost"
                onClick={() => setMessage(!message)}
              >
                <MessageCircle />
                {message ? "“Hi Miracle, your documents are ready.”" : "Message on WhatsApp"}
                <ArrowUpRight />
              </Button>
            </div>
            <div className="command-footer">
              <span>50 free credits to get you started</span>
              <span>All changes saved ✓</span>
            </div>
          </div>
        </div>
      </div>
      <div className="sync-tag">
        <Radio size={10} className="text-success" />
        One queue. Always in sync.
      </div>
    </div>
  );
}
