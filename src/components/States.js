export function LoadingSpinner({ message = 'Loading intelligence data...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-3">
      <div className="h-8 w-8 rounded-full border-3 border-emerald-600 border-t-transparent animate-spin"></div>
      <p className="text-sm font-medium text-slate-500 animate-pulse">{message}</p>
    </div>
  );
}

export function ErrorMessage({ title = 'Unable to Load Data', message, onRetry }) {
  return (
    <div className="bg-rose-50 border border-rose-200 rounded-xl p-6 my-4 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600 mb-3">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h3 className="text-sm font-bold text-rose-900">{title}</h3>
      <p className="mt-1 text-xs text-rose-700 max-w-md mx-auto">{message || 'An error occurred while fetching information from the PACIS API server.'}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg shadow-xs transition"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
