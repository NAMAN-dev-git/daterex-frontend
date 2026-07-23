import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowRight, Mail } from 'lucide-react';

import { Logo } from '@/components/layout/Logo';
import { Input, PasswordInput } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { AuthIllustration } from './AuthIllustration';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { GoogleButton } from './GoogleButton';
import {
  loginSchema,
  signupSchema,
  type LoginValues,
  type SignupValues,
} from './schemas';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';

type Mode = 'login' | 'signup';

export function AuthPage() {
  const [mode, setMode] = useState<Mode>('login');
  const [forgotOpen, setForgotOpen] = useState(false);
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);

  return (
    <div className="relative min-h-screen">
      {/* Top-left logo (mobile shows here; on desktop we still show it as a marker) */}
      <div className="absolute left-6 top-6 z-20 sm:left-10 sm:top-8">
        <Logo />
      </div>

      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* LEFT — form panel */}
        <div className="relative flex items-center justify-center px-6 py-24 sm:px-10 lg:py-12">
          <div className="relative w-full max-w-md">
            {/* Sliding cross-fade between forms */}
            <div className="relative min-h-[560px]">
              <AnimatePresence mode="wait" initial={false}>
                {mode === 'login' ? (
                  <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    data-testid="login-panel"
                  >
                    <LoginForm
                      onSuccess={(user, token) => {
                        setSession(user, token);
                        toast.success(`Welcome back, ${user.fullName.split(' ')[0]}.`);
                        navigate(ROUTES.dashboard);
                      }}
                      onSwitch={() => setMode('signup')}
                      onForgot={() => setForgotOpen(true)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="signup"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    data-testid="signup-panel"
                  >
                    <SignupForm
                      onSuccess={(user, token) => {
                        setSession(user, token);
                        toast.success('Account created. Welcome to Daterex.');
                        navigate(ROUTES.dashboard);
                      }}
                      onSwitch={() => setMode('login')}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between text-caption text-ink-muted">
              <span>© {new Date().getFullYear()} Daterex, Inc.</span>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-ink">
                  Privacy
                </a>
                <a href="#" className="hover:text-ink">
                  Terms
                </a>
                <a href="#" className="hover:text-ink">
                  Security
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — illustration (persistent across modes) */}
        <div className="relative hidden lg:block">
          <AuthIllustration />
        </div>
      </div>

      <ForgotPasswordModal open={forgotOpen} onClose={() => setForgotOpen(false)} />
    </div>
  );
}

interface LoginFormProps {
  onSuccess: (user: import('@/types').User, token: string) => void;
  onSwitch: () => void;
  onForgot: () => void;
}

function LoginForm({ onSuccess, onSwitch, onForgot }: LoginFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: true },
  });

  const onSubmit = async (values: LoginValues) => {
    setSubmitting(true);
    try {
      const { user, token } = await authService.login(values);
      onSuccess(user, token);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unable to sign you in.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <span className="eyebrow">Sign in</span>
      <h1 className="mt-2 text-page-title font-semibold tracking-tight text-ink">
        Welcome back.
      </h1>
      <p className="mt-2 text-body text-ink-muted">
        Transform data into decisions. Continue where you left off.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-4"
        noValidate
        data-testid="login-form"
      >
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
          data-testid="login-email-input"
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          placeholder="At least 8 characters"
          error={errors.password?.message}
          {...register('password')}
          data-testid="login-password-input"
        />

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember me for 30 days"
            defaultChecked
            {...register('remember')}
            data-testid="remember-me-checkbox"
          />
          <button
            type="button"
            onClick={onForgot}
            className="text-caption font-medium text-ink underline-offset-4 hover:underline"
            data-testid="forgot-password-link"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={submitting}
          rightIcon={<ArrowRight className="h-4 w-4" />}
          data-testid="login-submit-btn"
        >
          Sign in
        </Button>

        <Divider />
        <GoogleButton />

        <p className="mt-4 text-center text-small text-ink-muted">
          Don&rsquo;t have an account?{' '}
          <button
            type="button"
            onClick={onSwitch}
            className="font-semibold text-ink underline-offset-4 hover:underline"
            data-testid="switch-to-signup"
          >
            Create account
          </button>
        </p>
      </form>
    </div>
  );
}

interface SignupFormProps {
  onSuccess: (user: import('@/types').User, token: string) => void;
  onSwitch: () => void;
}

function SignupForm({ onSuccess, onSwitch }: SignupFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: '', email: '', password: '', confirm: '' },
  });

  const password = watch('password') || '';

  const onSubmit = async (values: SignupValues) => {
    setSubmitting(true);
    try {
      const { user, token } = await authService.signup({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });
      onSuccess(user, token);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unable to create your account.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <span className="eyebrow">Create account</span>
      <h1 className="mt-2 text-page-title font-semibold tracking-tight text-ink">
        Start your workspace.
      </h1>
      <p className="mt-2 text-body text-ink-muted">
        Free during preview. No credit card. Cancel any time.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-4"
        noValidate
        data-testid="signup-form"
      >
        <Input
          label="Full name"
          autoComplete="name"
          placeholder="Naman Sharma"
          error={errors.fullName?.message}
          {...register('fullName')}
          data-testid="signup-name-input"
        />
        <Input
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
          data-testid="signup-email-input"
        />
        <div className="flex flex-col gap-2">
          <PasswordInput
            label="Password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            {...register('password')}
            data-testid="signup-password-input"
          />
          <PasswordStrengthMeter value={password} />
        </div>
        <PasswordInput
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Repeat password"
          error={errors.confirm?.message}
          {...register('confirm')}
          data-testid="signup-confirm-input"
        />

        <p className="text-caption text-ink-muted">
          By creating an account you agree to Daterex&rsquo;s{' '}
          <a href="#" className="text-ink underline underline-offset-4">
            Terms
          </a>{' '}
          and{' '}
          <a href="#" className="text-ink underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>

        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={submitting}
          rightIcon={<ArrowRight className="h-4 w-4" />}
          data-testid="signup-submit-btn"
        >
          Create account
        </Button>

        <Divider />
        <GoogleButton label="Continue with Google" />

        <p className="mt-4 text-center text-small text-ink-muted">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitch}
            className="font-semibold text-ink underline-offset-4 hover:underline"
            data-testid="switch-to-login"
          >
            Sign in
          </button>
        </p>
      </form>
    </div>
  );
}

function Divider() {
  return (
    <div className="my-2 flex items-center gap-3 text-caption uppercase tracking-[0.14em] text-ink-faint">
      <span className="h-px flex-1 bg-border" />
      <span>or</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
