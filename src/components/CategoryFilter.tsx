interface Props {
  categories: string[]
  selected: string | null
  onSelect: (category: string | null) => void
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <div role="group" aria-label="Filter photographs" className="-mx-2.5 flex flex-wrap">
      {[null, ...categories].map((category) => (
        <button
          key={category ?? 'all'}
          type="button"
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
          className="min-h-11 cursor-pointer px-2.5 text-mute underline-offset-8 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline"
        >
          {category ?? 'All'}
        </button>
      ))}
    </div>
  )
}
