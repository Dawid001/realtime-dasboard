/**
 * Edit this URL to point to your GitHub profile.
 */
const GITHUB_URL = 'https://github.com/Dawid001'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-700/50 bg-white/50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-sm text-slate-600 dark:text-slate-400 text-center sm:text-left">
          © {currentYear} Made by{' '}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors underline underline-offset-2"
          >
            Dawid
          </a>
          . All rights reserved.
        </p>
      </div>
    </footer>
  )
}
