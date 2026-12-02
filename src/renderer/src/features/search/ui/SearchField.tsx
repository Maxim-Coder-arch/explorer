import { Search, X } from 'lucide-react'
import { useExplorer } from '@renderer/app/providers/explorer/useExplorer'

export function SearchField(): React.JSX.Element {
  const { searchQuery, setSearchQuery } = useExplorer()

  return (
    <label className="search-field">
      <Search className="search-field-icon" size={15} />
      <input
        type="text"
        value={searchQuery}
        placeholder="Поиск в папке"
        aria-label="Поиск в текущей папке"
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      {searchQuery.length > 0 ? (
        <button
          type="button"
          className="search-field-clear"
          aria-label="Очистить поиск"
          onClick={() => setSearchQuery('')}
        >
          <X size={13} />
        </button>
      ) : null}
    </label>
  )
}
