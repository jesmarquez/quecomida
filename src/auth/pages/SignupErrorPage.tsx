import { Link, useSearchParams } from "react-router";

type SignupError = {
  title: string;
  message: string;
  action: 'login' | 'register';
};

// Keys match the ?reason= values sent by the backend confirmVendor endpoint.
const SIGNUP_ERRORS: Record<string, SignupError> = {
  expired: {
    title: 'This link has expired',
    message: 'Please sign up again and we will email you a new confirmation link.',
    action: 'register'
  },
  invalid_token: {
    title: 'This link is no longer valid',
    message: 'It may have been used already or replaced by a newer one. If you already confirmed your account, log in. If not, sign up again.',
    action: 'login'
  },
  already_confirmed: {
    title: 'Your account is already confirmed',
    message: 'You can log in with your email and password.',
    action: 'login'
  }
};

const DEFAULT_ERROR: SignupError = {
  title: 'We could not confirm your account',
  message: 'Something went wrong on our side. Please open the link in your email again in a few minutes.',
  action: 'login'
};

const ACTIONS = {
  login: { label: 'Go to login', to: '/auth/login' },
  register: { label: 'Sign up again', to: '/auth/register' }
};

export const SignupErrorPage = () => {
  const [searchParams] = useSearchParams();
  const { title, message, action } = SIGNUP_ERRORS[searchParams.get('reason') ?? ''] ?? DEFAULT_ERROR;
  const primary = ACTIONS[action];
  const secondary = action === 'login' ? ACTIONS.register : ACTIONS.login;

  return (
    <div className="flex flex-col w-full h-full items-center justify-center min-h-screen py-lg bg-background">
      <div className="w-full max-w-[24rem] flex flex-col items-center">
        <div className="mb-lg flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-5xl mb-sm" style={{fontVariationSettings: "'FILL' 1"}}>skillet</span>
          <h1 className="font-headline-lg text-headline-lg text-on-background text-center">HomeChef</h1>
          <p className="font-body-md text-body-md text-on-surface-variant text-center mt-xs">A neighborhood of flavor.</p>
        </div>

        <div className="w-full flex flex-col bg-surface-container rounded-xl shadow-md p-md gap-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">{ title }</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">{ message }</p>
          <Link
            to={ primary.to }
            className="mt-md w-full flex items-center justify-center bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest py-sm rounded-lg hover:bg-on-primary-fixed-variant transition-colors shadow-sm min-h-[48px]"
          >
            { primary.label }
          </Link>
          <Link
            to={ secondary.to }
            className="w-full flex items-center justify-center text-secondary font-label-md text-label-md min-h-[48px] rounded-lg hover:bg-secondary/10 transition-colors"
          >
            { secondary.label }
          </Link>
        </div>
      </div>
    </div>
  )
}
