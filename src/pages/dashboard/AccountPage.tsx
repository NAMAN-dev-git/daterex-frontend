import { useState } from 'react';
import { toast } from 'sonner';
import {
  User,
  Building2,
  Users2,
  CreditCard,
  KeyRound,
  Palette,
  Bell,
  Shield,
  AlertTriangle,
  Camera,
  Plus,
  Copy,
  RotateCw,
  Trash2,
  Eye,
  EyeOff,
  Monitor,
  Smartphone,
  LogOut,
  Check,
  Sun,
  Moon,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Modal } from '@/components/ui/Modal';
import { Checkbox } from '@/components/ui/Checkbox';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import {
  teamMembers,
  apiKeys,
  notificationPrefs,
  sessions,
  billingPlan,
  invoices,
} from '@/data/mock2';

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
  { id: 'team', label: 'Team members', icon: Users2 },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'keys', label: 'API keys', icon: KeyRound },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'danger', label: 'Danger zone', icon: AlertTriangle },
] as const;

type SectionId = (typeof sections)[number]['id'];

export function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const [active, setActive] = useState<SectionId>('profile');
  const [dangerOpen, setDangerOpen] = useState(false);
  const [dangerConfirm, setDangerConfirm] = useState('');

  return (
    <div className="mx-auto flex max-w-content flex-col gap-8" data-testid="account-page">
      <div>
        <Breadcrumb
          items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'Account Center' }]}
        />
        <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
          Account Center
        </h1>
        <p className="mt-2 max-w-xl text-body text-ink-muted">
          Manage your profile, workspace, team, billing and security in one place.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:h-max">
          <div className="rounded-2xl border border-border bg-white p-2">
            <ul className="flex flex-col gap-0.5" role="tablist">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    role="tab"
                    aria-selected={active === s.id}
                    onClick={() => setActive(s.id)}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-small font-medium transition-colors',
                      active === s.id
                        ? 'bg-ink text-white'
                        : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                      s.id === 'danger' && active !== s.id && 'text-state-danger',
                    )}
                    data-testid={`account-tab-${s.id}`}
                  >
                    <s.icon className="h-4 w-4" />
                    <span>{s.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Content */}
        <div className="flex flex-col gap-6">
          {active === 'profile' && <ProfileSection userName={user?.fullName ?? ''} email={user?.email ?? ''} />}
          {active === 'workspace' && <WorkspaceSection />}
          {active === 'team' && <TeamSection />}
          {active === 'billing' && <BillingSection />}
          {active === 'keys' && <ApiKeysSection />}
          {active === 'appearance' && <AppearanceSection />}
          {active === 'notifications' && <NotificationsSection />}
          {active === 'security' && <SecuritySection />}
          {active === 'danger' && <DangerSection onOpen={() => setDangerOpen(true)} />}
        </div>
      </div>

      <Modal
        open={dangerOpen}
        onClose={() => {
          setDangerOpen(false);
          setDangerConfirm('');
        }}
        title="Delete workspace"
        description="This will permanently delete the workspace, datasets, reports and API keys. There is no way to recover this."
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDangerOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              disabled={dangerConfirm !== 'DELETE'}
              onClick={() => {
                toast.success('Workspace deletion requested. This is a demo — no data was removed.');
                setDangerOpen(false);
                setDangerConfirm('');
              }}
              data-testid="confirm-delete-btn"
            >
              Delete forever
            </Button>
          </>
        }
      >
        <Input
          label="Type DELETE to confirm"
          value={dangerConfirm}
          onChange={(e) => setDangerConfirm(e.target.value)}
          placeholder="DELETE"
        />
      </Modal>
    </div>
  );
}

// --------------------------- SECTIONS ---------------------------

function SectionCard({
  title,
  description,
  children,
  action,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function ProfileSection({ userName, email }: { userName: string; email: string }) {
  const [name, setName] = useState(userName || 'Naman Sharma');
  const [role, setRole] = useState('Workspace Owner');
  const [bio, setBio] = useState('Founder & CEO. Turning data into decisions with Daterex.');
  return (
    <SectionCard
      title="Profile"
      description="This is how you appear across the workspace."
      action={<Button size="sm" onClick={() => toast.success('Profile saved.')}>Save changes</Button>}
    >
      <div className="grid gap-6 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <Avatar name={name || 'You'} size="xl" />
            <button
              className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border border-border bg-white text-ink shadow-card hover:bg-surface-muted"
              aria-label="Change avatar"
            >
              <Camera className="h-3.5 w-3.5" />
            </button>
          </div>
          <button className="text-caption font-medium text-ink hover:underline">
            Upload photo
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Role / title" value={role} onChange={(e) => setRole(e.target.value)} />
          <Input label="Work email" value={email || 'naman@daterex.io'} disabled hint="Contact support to change your primary email." />
          <Input label="Timezone" defaultValue="Asia/Kolkata" />
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <label className="text-small font-medium text-ink">About</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-border bg-white px-4 py-3 text-body text-ink focus:border-ink/40 focus:outline-none focus:shadow-focus"
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function WorkspaceSection() {
  return (
    <SectionCard
      title="Workspace"
      description="Details visible to everyone in this workspace."
      action={<Button size="sm" onClick={() => toast.success('Workspace updated.')}>Save changes</Button>}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Workspace name" defaultValue="Acme Corp HQ" />
        <Input label="Slug" defaultValue="acme-hq" leftIcon={<span className="text-caption">daterex.io/</span>} />
        <Input label="Legal entity" defaultValue="Acme Corporation, Inc." />
        <Input label="Country" defaultValue="United States" />
        <Input label="Primary contact" defaultValue="Naman Sharma" />
        <Input label="Contact email" defaultValue="ops@acme.co" />
      </div>
      <div className="mt-6 rounded-xl border border-border bg-surface-muted p-4 text-small text-ink">
        <span className="font-semibold">SSO domain</span> · Auto-join is enabled for @acme.co. Users
        signing up with an Acme email will be added as Viewers automatically.
      </div>
    </SectionCard>
  );
}

function TeamSection() {
  return (
    <SectionCard
      title="Team members"
      description={`${teamMembers.length} people in this workspace`}
      action={<Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Invite people</Button>}
    >
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-small">
          <thead className="bg-surface-muted text-caption uppercase tracking-[0.08em] text-ink-muted">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Member</th>
              <th className="px-4 py-3 text-left font-semibold">Role</th>
              <th className="px-4 py-3 text-left font-semibold">Last active</th>
              <th className="px-4 py-3 text-right font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {teamMembers.map((m) => (
              <tr key={m.id} className="hover:bg-surface-muted">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={m.name} size="sm" />
                    <div>
                      <div className="font-semibold text-ink">{m.name}</div>
                      <div className="text-caption text-ink-muted">{m.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <Badge tone={m.role === 'Owner' ? 'brand' : m.role === 'Admin' ? 'info' : 'outline'}>
                    {m.role}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-ink-muted">{m.lastActive}</td>
                <td className="px-4 py-3 text-right">
                  {m.status === 'invited' ? (
                    <Badge tone="warning">Invited</Badge>
                  ) : (
                    <Badge tone="success" dot>
                      Active
                    </Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

function BillingSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="grid gap-6 p-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <div className="text-caption font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Current plan
            </div>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-page-title font-semibold text-ink">{billingPlan.name}</span>
              <Badge tone="success" dot>
                {billingPlan.status}
              </Badge>
            </div>
            <div className="mt-1 text-small text-ink-muted">{billingPlan.renews}</div>
            <div className="mt-4 flex flex-wrap gap-6 text-small text-ink">
              <div>
                <div className="text-caption text-ink-muted">Seats</div>
                <div className="font-semibold">
                  {billingPlan.seats} / {billingPlan.seatLimit}
                </div>
              </div>
              <div>
                <div className="text-caption text-ink-muted">Storage</div>
                <div className="font-semibold">{billingPlan.storage}</div>
              </div>
              <div>
                <div className="text-caption text-ink-muted">Price</div>
                <div className="font-semibold">{billingPlan.price}</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 md:items-end md:justify-center">
            <Button variant="secondary">Change plan</Button>
            <Button>Add seats</Button>
          </div>
        </CardContent>
      </Card>
      <SectionCard title="Payment method" description="Charged monthly on the 12th">
        <div className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
          <div className="grid h-10 w-14 place-items-center rounded-lg bg-ink text-caption font-bold text-white">
            VISA
          </div>
          <div className="flex-1">
            <div className="text-small font-semibold text-ink">Visa ending in 4242</div>
            <div className="text-caption text-ink-muted">Expires 12 / 2029 · Billing address on file</div>
          </div>
          <Button variant="secondary" size="sm">
            Update
          </Button>
        </div>
      </SectionCard>
      <SectionCard title="Invoices" description="Downloadable PDF invoices">
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-small">
            <thead className="bg-surface-muted text-caption uppercase tracking-[0.08em] text-ink-muted">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Number</th>
                <th className="px-4 py-3 text-left font-semibold">Date</th>
                <th className="px-4 py-3 text-left font-semibold">Amount</th>
                <th className="px-4 py-3 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-surface-muted">
                  <td className="px-4 py-3 font-mono text-ink">{inv.number}</td>
                  <td className="px-4 py-3 text-ink-muted">{inv.date}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{inv.amount}</td>
                  <td className="px-4 py-3 text-right">
                    <Badge tone="success">{inv.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}

function ApiKeysSection() {
  return (
    <SectionCard
      title="API keys"
      description="Programmatic access to your Daterex workspace."
      action={<Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />}>Create key</Button>}
    >
      <div className="flex flex-col gap-3">
        {apiKeys.map((k) => (
          <div key={k.id} className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-muted text-ink">
              <KeyRound className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-small font-semibold text-ink">{k.label}</span>
                {k.scopes.map((s) => (
                  <Badge key={s} tone="outline">{s}</Badge>
                ))}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-caption text-ink-muted">
                <span className="font-mono">{k.prefix}••••••••••••</span>
                <span>·</span>
                <span>Created {k.created}</span>
                <span>·</span>
                <span>Used {k.lastUsed}</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  navigator.clipboard?.writeText(k.prefix).catch(() => {});
                  toast.success('Key prefix copied.');
                }}
                aria-label="Copy prefix"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Rotate">
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Delete">
                <Trash2 className="h-4 w-4 text-state-danger" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function AppearanceSection() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const [accent, setAccent] = useState('brand');
  const accents = [
    { key: 'brand', color: '#2563EB', label: 'Signal Blue' },
    { key: 'accent', color: '#E11D2E', label: 'Daterex Red' },
    { key: 'emerald', color: '#059669', label: 'Emerald' },
    { key: 'violet', color: '#7C3AED', label: 'Violet' },
    { key: 'amber', color: '#D97706', label: 'Amber' },
    { key: 'ink', color: '#0F172A', label: 'Ink' },
  ];
  const themeOptions = [
    { key: 'light', label: 'Light', icon: Sun },
    { key: 'dark', label: 'Dark', icon: Moon },
    { key: 'system', label: 'System', icon: Monitor },
  ] as const;
  return (
    <SectionCard title="Appearance" description="Customise how Daterex looks for you.">
      <div className="flex flex-col gap-8">
        <div>
          <div className="mb-3 text-small font-semibold text-ink">Theme</div>
          <div className="grid gap-3 sm:grid-cols-3">
            {themeOptions.map((t) => (
              <button
                key={t.key}
                onClick={() => setTheme(t.key)}
                className={cn(
                  'flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all',
                  theme === t.key
                    ? 'border-ink bg-surface-muted shadow-card'
                    : 'border-border bg-white hover:bg-surface-muted',
                )}
              >
                <t.icon className="h-4 w-4 text-ink" />
                <div className="text-small font-semibold text-ink">{t.label}</div>
                <div className="text-caption text-ink-muted">
                  {t.key === 'light'
                    ? 'Classic Daterex canvas'
                    : t.key === 'dark'
                      ? 'Reduced glare for focus'
                      : 'Match your OS setting'}
                </div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 text-small font-semibold text-ink">Accent colour</div>
          <div className="flex flex-wrap gap-2">
            {accents.map((a) => (
              <button
                key={a.key}
                onClick={() => setAccent(a.key)}
                aria-label={a.label}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full border-2 transition-all',
                  accent === a.key ? 'border-ink' : 'border-transparent hover:border-border',
                )}
                style={{ background: a.color }}
              >
                {accent === a.key && <Check className="h-4 w-4 text-white" />}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 text-small font-semibold text-ink">Density</div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['Comfortable', 'Compact', 'Spacious'].map((d, i) => (
              <button
                key={d}
                className={cn(
                  'rounded-xl border p-4 text-left transition-all',
                  i === 0 ? 'border-ink bg-surface-muted' : 'border-border bg-white hover:bg-surface-muted',
                )}
              >
                <div className="text-small font-semibold text-ink">{d}</div>
                <div className="text-caption text-ink-muted">Default spacing</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function NotificationsSection() {
  const [prefs, setPrefs] = useState(notificationPrefs);
  const toggle = (key: string, channel: 'email' | 'push' | 'digest') => {
    setPrefs((cur) =>
      cur.map((p) => (p.key === key ? { ...p, [channel]: !p[channel] } : p)),
    );
  };
  return (
    <SectionCard
      title="Notifications"
      description="Choose how you want to hear from Daterex."
      action={<Button size="sm" onClick={() => toast.success('Preferences saved.')}>Save preferences</Button>}
    >
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="grid grid-cols-[minmax(0,1fr)_repeat(3,80px)] gap-x-3 border-b border-border bg-surface-muted px-4 py-3 text-caption font-semibold uppercase tracking-[0.08em] text-ink-muted">
          <span>Event</span>
          <span className="text-center">Email</span>
          <span className="text-center">Push</span>
          <span className="text-center">Digest</span>
        </div>
        <div className="divide-y divide-border">
          {prefs.map((p) => (
            <div
              key={p.key}
              className="grid grid-cols-[minmax(0,1fr)_repeat(3,80px)] items-center gap-x-3 px-4 py-3"
            >
              <div>
                <div className="text-small font-semibold text-ink">{p.label}</div>
                <div className="text-caption text-ink-muted">{p.description}</div>
              </div>
              <div className="text-center">
                <Checkbox checked={p.email} onChange={() => toggle(p.key, 'email')} />
              </div>
              <div className="text-center">
                <Checkbox checked={p.push} onChange={() => toggle(p.key, 'push')} />
              </div>
              <div className="text-center">
                <Checkbox checked={p.digest} onChange={() => toggle(p.key, 'digest')} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function SecuritySection() {
  const [showPw, setShowPw] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <SectionCard title="Change password" description="Use a strong, unique password.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Current password"
            type={showPw ? 'text' : 'password'}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="grid h-8 w-8 place-items-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink"
                aria-label="Toggle password"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <Input label="New password" type="password" />
          <Input label="Confirm new password" type="password" />
        </div>
        <div className="mt-4 flex items-center justify-end">
          <Button onClick={() => toast.success('Password updated.')}>Update password</Button>
        </div>
      </SectionCard>

      <SectionCard
        title="Two-factor authentication"
        description="Add a second layer of protection with an authenticator app."
        action={<Badge tone="success" dot>Enabled</Badge>}
      >
        <div className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface-muted">
            <Shield className="h-4 w-4 text-ink" />
          </div>
          <div className="flex-1">
            <div className="text-small font-semibold text-ink">Authenticator app</div>
            <div className="text-caption text-ink-muted">
              1Password · Set up on your MacBook Pro on Aug 12, 2025
            </div>
          </div>
          <Button variant="secondary" size="sm">
            Reset
          </Button>
        </div>
      </SectionCard>

      <SectionCard title="Active sessions" description="Devices currently signed in.">
        <div className="flex flex-col gap-3">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center gap-4 rounded-xl border border-border bg-white p-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface-muted text-ink">
                {s.device.startsWith('iPhone') ? (
                  <Smartphone className="h-4 w-4" />
                ) : (
                  <Monitor className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-small font-semibold text-ink">{s.device}</span>
                  {s.current && (
                    <Badge tone="success" dot>
                      This device
                    </Badge>
                  )}
                </div>
                <div className="text-caption text-ink-muted">
                  {s.location} · {s.ip} · {s.when}
                </div>
              </div>
              {!s.current && (
                <Button variant="ghost" size="sm" leftIcon={<LogOut className="h-3.5 w-3.5" />}>
                  Sign out
                </Button>
              )}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function DangerSection({ onOpen }: { onOpen: () => void }) {
  return (
    <Card className="border-state-danger/30">
      <CardHeader>
        <CardTitle className="text-state-danger">Danger zone</CardTitle>
        <CardDescription>These actions are irreversible. Please be certain.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between rounded-xl border border-border bg-white p-4">
          <div>
            <div className="text-small font-semibold text-ink">Transfer ownership</div>
            <div className="text-caption text-ink-muted">
              Assign a different Owner to this workspace.
            </div>
          </div>
          <Button variant="secondary" size="sm">
            Transfer
          </Button>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 p-4">
          <div>
            <div className="text-small font-semibold text-state-danger">Delete workspace</div>
            <div className="text-caption text-ink-muted">
              Permanently delete this workspace and all associated data.
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={onOpen} data-testid="delete-workspace-btn">
            Delete workspace
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
