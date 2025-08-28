import { useEffect, useState } from 'react'

type Props = {
  placeholder?: string
  onSearch: (query: string) => void
  initialValue?: string
}

export function SearchBar({ placeholder = 'Search…', onSearch, initialValue = '' }: Props) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  const clear = () => { setValue(''); onSearch('') }

  return (
    <div className="flex gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <input
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') onSearch(value.trim()) }}
        placeholder={placeholder}
        className="w-full rounded-lg px-3 py-2 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={clear}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-700 hover:bg-slate-50"
        >
          Clear
        </button>
      )}
      <button
        onClick={() => onSearch(value.trim())}
        className="rounded-lg bg-primary-700 px-4 py-2 font-medium text-white transition hover:bg-primary-800"
      >
        Search
      </button>
    </div>
  )
}
