import styles from './burgerMenu.module.scss'

const BurgerMenu = () => {
  return (
    <div className={styles.burgerMenu_container}>
        <div className={styles.burgerSlice}></div>
        <div className={styles.burgerSlice}></div>
        <div className={styles.burgerSlice}></div>
    </div>
  )
}

export default BurgerMenu