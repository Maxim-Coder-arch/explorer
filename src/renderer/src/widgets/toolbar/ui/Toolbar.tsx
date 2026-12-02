import { Breadcrumbs } from '@renderer/features/breadcrumbs/ui/Breadcrumbs'
import { NavigationControls } from '@renderer/features/navigation/ui/NavigationControls'
import { SearchField } from '@renderer/features/search/ui/SearchField'
import { SortMenu } from '@renderer/features/sort/ui/SortMenu'
import { ViewModeSwitch } from '@renderer/features/view-mode/ui/ViewModeSwitch'

export function Toolbar(): React.JSX.Element {
  return (
    <div className="toolbar">
      <NavigationControls />
      <Breadcrumbs />
      <SearchField />
      <ViewModeSwitch />
      <SortMenu />
    </div>
  )
}
