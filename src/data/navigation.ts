import bedIcon from '../assets/images/icon-bed.svg'
import breakfastOutlineIcon from '../assets/images/icon-breakfast-outline.svg'
import houseIcon from '../assets/images/icon-house.svg'
import mailIcon from '../assets/images/icon-mail.svg'
import pinIcon from '../assets/images/icon-pin.svg'

export type NavigationItem = {
  label: string
  icon: string
  badge?: string
  active?: boolean
}

export const navigationItems: NavigationItem[] = [
  { label: 'Your stay', icon: bedIcon, badge: '1', active: true },
  { label: 'The house', icon: houseIcon },
  { label: 'Around town', icon: pinIcon },
  { label: 'Breakfast', icon: breakfastOutlineIcon },
  { label: 'Messages', icon: mailIcon },
]
