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
    <main className="min-h-screen bg-pearl px-2 py-1 font-[system-ui]">
      <div className="mx-auto mb-0.5 max-w-3xl">
        <input
          type="search"
          aria-label="Search profiles"
          placeholder="Search profiles"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-7 w-full rounded border border-[#e6cdd1] bg-white px-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-[#814654]"
        />
      </div>
      {visibleMessages.length === 0 && (
        <p role="status" className="mx-auto max-w-3xl py-1 text-xs text-slate-800">
          No matching profiles.
        </p>
      )}
      <ul aria-label="Messages" className="mx-auto max-w-3xl divide-y divide-[#e6cdd1]">
        {visibleMessages.map(({ profile, message }) => {
          const result = copyResult?.profile === profile ? copyResult : null;
          const copied = result?.copied === true;

          return (
            <li key={profile}>
              <div className="flex items-center gap-1">
                <h2 className="[font-family:inherit] text-xs leading-3.5 font-semibold text-[#814654]">{profile}</h2>
                <button
                  type="button"
                  aria-label={`Copy message for ${profile}`}
                  title={copied ? 'Copied' : 'Copy message'}
                  onClick={() => void copyMessage(profile, message)}
                  className="grid size-6 shrink-0 cursor-pointer place-items-center rounded text-[#713341] hover:bg-[#faeef0] focus-visible:outline-2 focus-visible:outline-[#814654]"
                >
                  {copied ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
                </button>
              </div>
              <p className="text-xs leading-3.5 text-slate-800">{message}</p>
              <p role="status" className={result && !copied ? 'text-xs text-[#814654]' : 'sr-only'}>
                {copied && 'Message copied.'}
                {result && !copied && 'Copy failed. Select the message to copy it manually.'}
              </p>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

export default App;
