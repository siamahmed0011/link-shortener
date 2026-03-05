import PageHeader from "@/components/dashboard/PageHeader";
import { Bell, Lock, User2 } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Profile, security, and preferences."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="saas-card p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">
              <User2 className="h-5 w-5 text-white/80" />
            </div>
            <div>
              <div className="text-white font-semibold">Profile</div>
              <div className="text-white/60 text-sm">
                Manage your account details.
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div>
              <label className="text-xs text-white/60">Display name</label>
              <input className="saas-input mt-1 w-full px-4 py-3 outline-none focus:ring-2 focus:ring-white/10" placeholder="Your name" />
            </div>

            <div>
              <label className="text-xs text-white/60">Company</label>
              <input className="saas-input mt-1 w-full px-4 py-3 outline-none focus:ring-2 focus:ring-white/10" placeholder="Company name" />
            </div>

            <button className="saas-btn-primary px-4 py-2 text-sm">
              Save changes
            </button>
          </div>
        </div>

        <div className="saas-card p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">
              <Lock className="h-5 w-5 text-white/80" />
            </div>
            <div>
              <div className="text-white font-semibold">Security</div>
              <div className="text-white/60 text-sm">
                Password + sessions (coming soon).
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="saas-card-strong p-4">
              <div className="text-white font-medium">Password protection</div>
              <div className="text-white/60 text-sm mt-1">
                Require password before redirect.
              </div>
            </div>
            <div className="saas-card-strong p-4">
              <div className="text-white font-medium">Expiring links</div>
              <div className="text-white/60 text-sm mt-1">
                Auto-disable links after time.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="saas-card p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center">
            <Bell className="h-5 w-5 text-white/80" />
          </div>
          <div>
            <div className="text-white font-semibold">Notifications</div>
            <div className="text-white/60 text-sm">
              Alerts for spikes, failures, and weekly summary.
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="saas-chip">Weekly report</span>
          <span className="saas-chip">Click spike alerts</span>
          <span className="saas-chip">Broken link alerts</span>
        </div>
      </div>
    </div>
  );
}