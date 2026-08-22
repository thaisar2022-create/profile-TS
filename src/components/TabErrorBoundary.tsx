import React, { Component, ErrorInfo, ReactNode } from 'react';

interface TabErrorBoundaryProps {
  children: ReactNode;
  currentLang?: 'my' | 'en';
}

interface TabErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class TabErrorBoundary extends Component<TabErrorBoundaryProps, TabErrorBoundaryState> {
  public override state: TabErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  constructor(props: TabErrorBoundaryProps) {
    super(props);
  }

  public static getDerivedStateFromError(error: Error): TabErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Tab loading error caught by boundary:', error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  private isChunkLoadError = (error: Error | null): boolean => {
    if (!error) return false;
    const msg = error.message || '';
    return (
      error.name === 'ChunkLoadError' ||
      msg.includes('Loading chunk') ||
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('error loading dynamically imported module')
    );
  };

  private handleCacheBustReload = () => {
    sessionStorage.removeItem('chunk_reload_attempts');
    window.location.href = window.location.pathname + '?reload=' + Date.now();
  };

  public render() {
    if (this.state.hasError) {
      const isMy = this.props.currentLang === 'my';
      const isChunkError = this.isChunkLoadError(this.state.error);

      return (
        <div 
          role="alert" 
          aria-live="assertive"
          className="my-8 p-8 bg-white border-2 border-purple-200 rounded-3xl text-center shadow-lg space-y-4 max-w-2xl mx-auto"
        >
          <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto text-3xl font-bold shadow-inner">
            ⚠️
          </div>
          <h3 className="text-xl font-extrabold text-purple-950">
            {isMy ? 'အချက်အလက် ခေါ်ယူရာတွင် အခက်အခဲရှိနေပါသည်။' : 'Failed to load page section'}
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            {isChunkError
              ? (isMy 
                  ? 'ဝဘ်ဆိုက် အဆင့်မြှင့်တင်မှု သို့မဟုတ် ကွန်ရက် အပြောင်းအလဲကြောင့် ဖိုင်အသစ် တင်ယူရာတွင် အဆင်မပြေဖြစ်နေပါသည်။ စာမျက်နှာကို အသစ်ပြန်လည် တင်ကြည့်ပါ (Reload)။' 
                  : 'A network update or new version deployment prevented this section from loading. Please force reload to fetch the latest application components.')
              : (isMy 
                  ? 'အင်တာနက် လိုင်းစနစ် ပြတ်တောက်မှု သို့မဟုတ် ကွန်ရက် အပြောင်းအလဲကြောင့် ဤ အပိုင်းကို တင်ယူ၍မရပါ။ ပြန်လည် ကြိုးစားကြည့်ပါ။'
                  : 'There was a network issue while loading this component. Please check your internet connection and try again.')
            }
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="px-6 py-2.5 bg-gradient-to-r from-purple-900 to-purple-800 hover:from-purple-800 hover:to-purple-700 text-amber-300 font-extrabold rounded-2xl text-sm shadow-md transition-all cursor-pointer border border-amber-400/30 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {isMy ? 'ပြန်လည် စမ်းသပ်မည် (Retry)' : 'Try Again'}
            </button>
            <button
              type="button"
              onClick={this.handleCacheBustReload}
              className="px-5 py-2.5 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-950 font-bold rounded-2xl text-sm transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-900"
            >
              {isMy ? 'အသစ်ပြန်လည် တင်မည် (Force Reload)' : 'Force Reload & Update'}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

