import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyMessageList } from './utils.jsx';

type CopyResult = {
  profile: string;
  copied: boolean;
};

function App() {
  const [search, setSearch] = useState('');
  const [copyResult, setCopyResult] = useState<CopyResult | null>(null);
  const query = search.trim().toLowerCase();
  const visibleMessages = copyMessageList.filter(({ profile }) =>
    profile.toLowerCase().includes(query),
  );

  async function copyMessage(profile: string, message: string) {
    try {
      await navigator.clipboard.writeText(message);
      setCopyResult({ profile, copied: true });
    } catch {
      setCopyResult({ profile, copied: false });
    }
  }

  return (
    <main className="min-h-screen bg-pearl px-3 py-2 font-[system-ui] sm:px-6 sm:py-4">
      <div className="mx-auto mb-2 max-w-3xl">
        <input
          type="search"
          aria-label="Search profiles"
          placeholder="Search profiles"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-11 w-full rounded border border-[#e6cdd1] bg-white px-3 text-base text-slate-800 focus-visible:outline-2 focus-visible:outline-[#814654]"
        />
      </div>
      {visibleMessages.length === 0 && (
        <p role="status" className="mx-auto max-w-3xl py-2 text-base text-slate-800">
          No matching profiles.
        </p>
      )}
      <ul aria-label="Profiles" className="mx-auto max-w-3xl divide-y divide-[#e6cdd1]">
        {visibleMessages.map(({ profile, message }) => {
          const result = copyResult?.profile === profile ? copyResult : null;
          const copied = result?.copied === true;

          return (
            <li key={profile} className="py-px sm:py-1">
              <div className="flex items-center gap-2">
                <h2 className="[font-family:inherit] text-lg leading-snug font-semibold text-[#814654] sm:text-xl">{profile}</h2>
                <button
                  type="button"
                  aria-label={`Copy message for ${profile}`}
                  title={copied ? 'Copied' : 'Copy message'}
                  onClick={() => void copyMessage(profile, message)}
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded text-[#713341] hover:bg-[#faeef0] focus-visible:outline-2 focus-visible:outline-[#814654]"
                >
                  {copied ? <Check aria-hidden="true" size={20} /> : <Copy aria-hidden="true" size={20} />}
                </button>
              </div>
              <p role="status" className={result && !copied ? 'pb-1 text-sm text-[#814654]' : 'sr-only'}>
                {copied && 'Message copied.'}
                {result && !copied && 'Copy failed. Please try again.'}
              </p>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default App;
