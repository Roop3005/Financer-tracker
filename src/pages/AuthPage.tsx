import { Link } from 'react-router-dom'

const AuthPage = () => {
  return (
    <div className="h-full flex items-center justify-center p-lg md:p-2xl bg-surface min-h-screen">
      <main className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-xl shadow-soft p-lg md:p-xl">
        <div className="text-center mb-xl">
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-sm hidden md:block">Sign in to your account</h1>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-sm md:hidden">Sign in to your account</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Welcome back! Please enter your details.</p>
        </div>
        <form className="space-y-lg">
          <div className="space-y-sm">
            <label className="block font-label-md text-label-md text-on-surface" htmlFor="email">Email</label>
            <input className="block w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:ring-opacity-50 transition-colors px-md py-sm" id="email" name="email" placeholder="Enter your email" type="email" />
          </div>
          <div className="space-y-sm">
            <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">Password</label>
            <input className="block w-full rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:ring-opacity-50 transition-colors px-md py-sm" id="password" name="password" placeholder="••••••••" type="password" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input className="h-4 w-4 rounded border-outline-variant text-primary-container focus:ring-primary-container/20" id="remember-me" name="remember-me" type="checkbox" />
              <label className="ml-sm block font-body-sm text-body-sm text-on-surface-variant" htmlFor="remember-me">Remember me</label>
            </div>
            <div className="text-sm">
              <a className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Forgot password?</a>
            </div>
          </div>
          <div>
            <Link to="/dashboard" className="w-full flex justify-center py-md px-lg border border-transparent rounded-lg shadow-sm font-label-md text-label-md text-on-primary bg-primary-container hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-container transition-colors duration-200 text-center">
              Sign in
            </Link>
          </div>
        </form>
        <div className="mt-xl">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-sm bg-surface-container-lowest font-body-sm text-body-sm text-on-surface-variant">Or continue with</span>
            </div>
          </div>
          <div className="mt-lg grid grid-cols-2 gap-md">
            <div>
              <a className="w-full inline-flex justify-center py-sm px-md border border-outline-variant rounded-lg shadow-sm bg-surface-container-lowest font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors" href="#">
                <span className="sr-only">Sign in with Google</span>
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                  <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335"></path>
                  <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4"></path>
                  <path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05"></path>
                  <path d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26537 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z" fill="#34A853"></path>
                </svg>
              </a>
            </div>
            <div>
              <a className="w-full inline-flex justify-center py-sm px-md border border-outline-variant rounded-lg shadow-sm bg-surface-container-lowest font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors" href="#">
                <span className="sr-only">Sign in with GitHub</span>
                <svg aria-hidden="true" className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fillRule="evenodd"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <p className="mt-xl text-center font-body-sm text-body-sm text-on-surface-variant">
          Don't have an account?
          <a className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors" href="#">Register now</a>
        </p>
      </main>
    </div>
  )
}

export default AuthPage
