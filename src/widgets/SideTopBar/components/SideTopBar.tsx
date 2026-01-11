import { UserAvatar } from '../../../entities/User'
import { BurgerMenu } from '../../BurgerMenu'

import styles from './sideTopBar.mobile.module.scss'
const SideTopBar = () => {
  return (
    <>
    <div className={styles.sideTopBar_container}>
        <BurgerMenu />
        <h1>Dashboard</h1>
        <UserAvatar/>
    </div>
    </>
  )
}

export default SideTopBar