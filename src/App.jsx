import React from "react";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-slate-950 dark:text-white transition-colors duration-300">
      <header className="border-b border-gray-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">NovaUI</h1>

          <Navbar />
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">
            Modern UI Experience
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-6">
            Build Beautiful Products Faster
          </h2>

          <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
            Create stunning websites and dashboards with a clean design system,
            fast performance, and scalable components.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">
              Start Free
            </button>

            <button className="px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 dark:border-slate-700 dark:hover:bg-slate-800">
              Live Demo
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 shadow-xl">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-4/5"></div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="h-24 rounded-xl bg-blue-100 dark:bg-blue-900"></div>
              <div className="h-24 rounded-xl bg-indigo-100 dark:bg-indigo-900"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-14">
            Why Choose NovaUI?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm">
              <h4 className="text-xl font-semibold mb-3">Fast Performance</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Optimized structure and smooth experience across devices.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm">
              <h4 className="text-xl font-semibold mb-3">Clean Design</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Minimal, elegant and modern components ready to use.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm">
              <h4 className="text-xl font-semibold mb-3">Scalable System</h4>
              <p className="text-gray-600 dark:text-gray-300">
                Perfect foundation for startups and growing teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Ready to launch your next project?
          </h3>

          <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
            Join thousands of creators building faster with NovaUI.
          </p>

          <button className="px-8 py-4 rounded-2xl bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Get Started Now
          </button>
        </div>
      </section>

      <footer className="border-t border-gray-200 dark:border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-6 text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between gap-3">
          <p>© 2026 NovaUI. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
