import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { ROUTES } from '../utils/constants/routes';
import { GoogleIcon } from '../common/icons/GoogleIcon';
import {
  validateEmail,
  validatePassword as validatePwd,
} from '../utils/validation';
import { useSignInMutation, useGoogleMutation } from './mutations';

import './auth.scss';

type FormValues = {
  email: string;
  pass: string;
};

export const SignIn: React.FC = () => {
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isSubmitting },
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: { email: '', pass: '' },
  });

  const signIn = useSignInMutation();
  const google = useGoogleMutation();

  const onSubmit = async (values: FormValues) => {
    try {
      await toast.promise(
        signIn.mutateAsync({
          email: values.email.trim(),
          password: values.pass,
        }),
        {
          loading: 'Signing in…',
          success: 'Welcome back!',
          error: (err: unknown) =>
            (err as { message?: string })?.message ??
            'Sign in failed. Check your credentials.',
        }
      );
      nav(ROUTES.POKEMONS, { replace: true });
    } catch {
      // no-empty
    }
  };

  const onGoogle = async () => {
    try {
      await toast.promise(google.mutateAsync(), {
        loading: 'Opening Google…',
        success: 'Signed in with Google!',
        error: (err: unknown) =>
          (err as { message?: string })?.message ??
          'Google sign-in failed. Try again.',
      });
      nav(ROUTES.POKEMONS, { replace: true });
    } catch {
      // no-empty
    }
  };

  return (
    <div className="auth">
      <div className="auth__card">
        <div
          className="auth__art"
          aria-hidden
          style={{
            backgroundImage:
              'url(https://png.pngtree.com/thumb_back/fh260/background/20230527/pngtree-pokemon-artwork-by-the-flint-eclectix-image_2679721.jpg)',
          }}
        />
        <div className="auth__panel">
          <h1 className="auth__title">Sign in</h1>

          <div className="auth__oauth">
            <button
              type="button"
              className="btn-google"
              onClick={onGoogle}
              disabled={isSubmitting || signIn.isPending || google.isPending}
              aria-label="Continue with Google"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </div>

          <div className="auth__divider">or</div>

          <form
            className="auth__form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <label className="auth__field">
              <span className="auth__label">email</span>
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...register('email', {
                  required: 'Email is required',
                  validate: (v: string) => validateEmail(v) || true,
                })}
              />
              {touchedFields.email && errors.email && (
                <div className="auth__error">
                  {String(errors.email.message)}
                </div>
              )}
            </label>

            <label className="auth__field">
              <span className="auth__label">password</span>
              <input
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                aria-invalid={!!errors.pass}
                {...register('pass', {
                  required: 'Password is required',
                  validate: (v: string) => validatePwd(v) || true,
                })}
              />
              {touchedFields.pass && errors.pass && (
                <div className="auth__error">{String(errors.pass.message)}</div>
              )}
            </label>

            <button
              className="auth__btn"
              type="submit"
              disabled={isSubmitting || signIn.isPending || google.isPending}
            >
              {isSubmitting || signIn.isPending ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="auth__hint">
            don’t have an account?&nbsp;
            <Link to={ROUTES.SIGN_UP}>sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
