import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { forgotSchema, type ForgotValues } from './schemas';
import { authService } from '@/services/authService';

export function ForgotPasswordModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotValues) => {
    setSubmitting(true);
    try {
      await authService.requestPasswordReset(values.email);
      setSent(true);
      toast.success('If that account exists, we sent a reset link.');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Something went wrong.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSent(false);
      reset();
    }, 250);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Reset your password"
      description={
        sent
          ? 'Check your inbox for a link to create a new password.'
          : 'Enter the email on your account. We will send you a reset link.'
      }
      size="sm"
      footer={
        !sent && (
          <>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="forgot-form"
              loading={submitting}
              data-testid="forgot-submit-btn"
            >
              Send link
            </Button>
          </>
        )
      }
    >
      {sent ? (
        <div className="rounded-xl border border-border bg-surface-muted p-4 text-small text-ink">
          A reset link is on its way. It may take a few minutes to arrive.
          <Button className="mt-4" fullWidth onClick={handleClose}>
            Back to sign in
          </Button>
        </div>
      ) : (
        <form
          id="forgot-form"
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          data-testid="forgot-form"
        >
          <Input
            label="Email address"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
            data-testid="forgot-email-input"
          />
        </form>
      )}
    </Modal>
  );
}
