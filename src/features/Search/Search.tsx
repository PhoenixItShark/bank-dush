
import styles from './search.module.scss'

const Search = () => {
  return (
     <div className={styles.search_container}>
        <div className={styles.search_icon}>
            <img src='/svg/search.svg' alt='search icon' width={16} height={16} />
        </div>
        <input type="text" className={styles.input} placeholder='Search for something' />
    </div>
  )
}

export default Search