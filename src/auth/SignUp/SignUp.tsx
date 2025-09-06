import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/constants/routes';
import { GoogleIcon } from '../../common/icons/GoogleIcon';
import {
  validateEmail,
  validateName,
  validateCity,
  validatePassword as validatePwd,
  passwordStrength,
} from '../../utils/validation';
import { useForm } from 'react-hook-form';
import { useSignUpMutation, useGoogleMutation } from '../mutations';
import '../auth.scss';

type FormValues = {
  name: string;
  city: string;
  email: string;
  pass: string;
};

export const SignUp: React.FC = () => {
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, isSubmitting },
    setError,
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: { name: '', city: '', email: '', pass: '' },
  });

  const pass = watch('pass', '');
  const strength = passwordStrength(pass);

  const signUp = useSignUpMutation();
  const google = useGoogleMutation();

  const onSubmit = async (values: FormValues) => {
    const res = await signUp
      .mutateAsync({
        email: values.email.trim(),
        password: values.pass,
        displayName: values.name.trim() || undefined,
      })
      .catch((err: unknown) => {
        const code = (err as { code?: string })?.code;

        if (code === 'auth/email-already-in-use') {
          setError(
            'email',
            { type: 'custom', message: 'Email already in use' },
            { shouldFocus: true }
          );
        } else {
          setError('email', { type: 'custom', message: 'Sign up failed' });
        }

        return null;
      });

    if (!res) return;

    if (values.city.trim())
      localStorage.setItem('user_city', values.city.trim());
    nav(ROUTES.POKEMONS, { replace: true });
  };

  const onGoogle = async () => {
    try {
      await google.mutateAsync();
      nav(ROUTES.POKEMONS, { replace: true });
    } catch {
      //  no-empty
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
          <h1 className="auth__title">Sign up</h1>

          <div className="auth__oauth">
            <button
              type="button"
              className="btn-google"
              onClick={onGoogle}
              disabled={isSubmitting || signUp.isPending || google.isPending}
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
              <span className="auth__label">name</span>
              <input
                type="text"
                placeholder="Ash Ketchum"
                autoComplete="name"
                aria-invalid={!!errors.name}
                {...register('name', {
                  validate: (v: string) => validateName(v) || true,
                })}
              />
              {touchedFields.name && errors.name && (
                <div className="auth__error">{String(errors.name.message)}</div>
              )}
            </label>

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
              <span className="auth__label">city (optional)</span>
              <input
                type="text"
                placeholder="Pallet Town"
                autoComplete="address-level2"
                aria-invalid={!!errors.city}
                {...register('city', {
                  validate: (v: string) => validateCity(v) || true,
                })}
              />
              {touchedFields.city && errors.city && (
                <div className="auth__error">{String(errors.city.message)}</div>
              )}
            </label>

            <label className="auth__field">
              <span className="auth__label">password</span>
              <input
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                aria-invalid={!!errors.pass}
                {...register('pass', {
                  required: 'Password is required',
                  validate: (v: string) => validatePwd(v) || true,
                })}
              />
              <div className={`pwd-meter s-${strength}`}>
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="pwd-hint">
                Min 8 chars, 1 uppercase, 1 digit, 1 special
              </div>
              {touchedFields.pass && errors.pass && (
                <div className="auth__error">{String(errors.pass.message)}</div>
              )}
            </label>

            {(signUp.isError || google.isError) && (
              <div className="auth__error auth__error--form">
                Auth error. Try again.
              </div>
            )}

            <button
              className="auth__btn"
              type="submit"
              disabled={isSubmitting || signUp.isPending || google.isPending}
            >
              {isSubmitting || signUp.isPending ? 'Creating…' : 'Sign up'}
            </button>
          </form>

          <div className="auth__hint">
            already have an account?&nbsp;
            <Link to={ROUTES.SIGN_IN}>sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
