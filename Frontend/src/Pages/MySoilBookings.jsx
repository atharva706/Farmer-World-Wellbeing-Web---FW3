import React from "react";
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
  ExclamationCircleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";

const STATUS_STYLES = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Confirmed: "bg-[#EEF6F0] text-[#1B5E3A] border-[#C3DEC9]",
  Completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

function formatDate(value) {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const MySoilBookings = ({
  appointments = [],
  loading = false,
  error = "",
  onBookClick,
}) => {
  if (loading) {
    return (
      <div className="gov-card p-8 text-center animate-fadeInUp">
        <p className="font-display text-sm font-semibold text-[#4D5E53]">
          Loading your past soil test bookings...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gov-card p-6 border-t-4 border-t-rose-600 animate-fadeInUp">
        <div className="flex items-start gap-2.5 text-sm text-[#991B1B]">
          <ExclamationCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="gov-card p-10 text-center animate-fadeInUp">
        <div className="w-12 h-12 rounded-full bg-[#EEF6F0] border border-[#C3DEC9] flex items-center justify-center mx-auto mb-3">
          <ClipboardDocumentListIcon className="w-6 h-6 text-[#1B5E3A]" />
        </div>
        <h2 className="font-display text-xl font-bold text-[#143627]">
          No Past Bookings Found
        </h2>
        <p className="text-sm text-[#4D5E53] mt-1 max-w-md mx-auto">
          You have not booked any soil testing appointments yet. Schedule one to inspect soil nutrients and pH balance.
        </p>
        {onBookClick && (
          <button
            type="button"
            onClick={onBookClick}
            className="mt-5 px-5 py-2.5 gov-btn-primary text-sm cursor-pointer"
          >
            Book Soil Test Now
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fadeInUp">
      <div className="flex items-center justify-between">
        <div>
          <p className="gov-eyebrow text-[#1B5E3A]">Appointment History</p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#143627]">
            My Soil Test Bookings ({appointments.length})
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {appointments.map((item) => {
          const badgeClass =
            STATUS_STYLES[item.status] ||
            "bg-slate-100 text-slate-700 border-slate-200";

          return (
            <div
              key={item._id}
              className="gov-card p-6 border-t-4 border-t-[#1B5E3A] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-[#E3DED3]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4D5E53]">
                      Reference ID
                    </p>
                    <p className="font-mono text-xs font-bold text-[#143627] break-all mt-0.5">
                      {item._id}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${badgeClass}`}
                  >
                    {item.status || "Pending"}
                  </span>
                </div>

                <div className="space-y-2.5 text-sm text-[#18241D]">
                  <div className="flex items-center gap-2.5">
                    <CalendarDaysIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
                    <span>
                      <strong className="text-[#143627]">Scheduled:</strong>{" "}
                      {formatDate(item.scheduledAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ClockIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0" />
                    <span>
                      <strong className="text-[#143627]">Time Slot:</strong>{" "}
                      {item.timeSlot}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPinIcon className="w-4 h-4 text-[#1B5E3A] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#143627]">Farm Location:</strong>{" "}
                      {item.farmLocation} — {item.pincode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E3DED3] flex items-center justify-between text-xs text-[#4D5E53]">
                <span>Farmer: {item.farmerName}</span>
                <span>Booked: {formatDate(item.createdAt)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MySoilBookings;
